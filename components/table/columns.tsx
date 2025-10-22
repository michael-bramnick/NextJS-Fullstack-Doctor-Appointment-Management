/* eslint-disable @next/next/no-img-element */
"use client";

import { ColumnDef } from "@tanstack/react-table";
import React from "react";

import { Doctors } from "@/constants";
import { formatDateTime } from "@/lib/utils";
import { Appointment } from "@/types/appwrite.types";

import { AppointmentModal } from "../AppointmentModal";
import { PatientModal } from "../PatientModal";
import { StatusBadge } from "../StatusBadge";

interface ColumnsProps {
  openModal: (patientId: string) => void;
  isModalOpen: boolean;
  selectedPatientId: string | null;
  closeModal: () => void;
  reloadAppointments?: () => void;
}

export const Columns = ({
  openModal,
  isModalOpen,
  selectedPatientId,
  closeModal,
  reloadAppointments,
}: ColumnsProps): ColumnDef<Appointment>[] => [
  {
    header: "#",
    cell: ({ row }) => {
      return <p className="text-14-medium ">{row.index + 1}</p>;
    },
  },
  {
    accessorKey: "patient",
    header: "Patient",
    cell: ({ row }) => {
      const appointment = row.original;

      return (
        <div className="text-14-medium cursor-pointer">
          <div
            onClick={() => openModal(appointment.patient.$id)}
            className="inline-block rounded-md p-3 text-white transition-colors duration-200 hover:bg-gray-800 hover:text-gray-300"
          >
            <p>Patient #{appointment.patient.$id.slice(-6)}</p>
          </div>
          {isModalOpen && selectedPatientId === appointment.patient.$id && (
            <PatientModal
              patientId={selectedPatientId}
              closeModal={closeModal}
            />
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const appointment = row.original;
      return (
        <div className="min-w-[115px]">
          <StatusBadge status={appointment.status} />
        </div>
      );
    },
  },
  {
    accessorKey: "schedule",
    header: "Appointment",
    cell: ({ row }) => {
      const appointment = row.original;
      return (
        <p className="text-14-regular min-w-[100px]">
          {formatDateTime(appointment.schedule).dateTime}
        </p>
      );
    },
  },
  {
    accessorKey: "reason",
    header: "Reason",
    cell: ({ row }) => {
      const appointment = row.original;
      return (
        <p className="text-14-regular min-w-[100px]">
          {appointment.reason || "No reason provided"}
        </p>
      );
    },
  },
  {
    id: "actions",
    header: () => <div className="pl-4">Actions</div>,
    cell: ({ row }) => {
      const appointment = row.original;

      return (
        <div className="flex gap-1">
          <AppointmentModal
            patientId={appointment.patient.$id}
            userId={appointment.userId}
            appointment={appointment}
            type="schedule"
            title="Schedule Appointment"
            description="Please confirm the following details to schedule."
            reloadAppointments={reloadAppointments}
          />
          <AppointmentModal
            patientId={appointment.patient.$id}
            userId={appointment.userId}
            appointment={appointment}
            type="cancel"
            title="Cancel Appointment"
            description="Are you sure you want to cancel your appointment?"
            reloadAppointments={reloadAppointments}
          />
        </div>
      );
    },
  },
];
