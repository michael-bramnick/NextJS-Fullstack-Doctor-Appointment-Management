import { Client, Databases } from "appwrite";
import React, { useEffect, useState } from "react";

interface PatientModalProps {
  patientId: string | null;
  closeModal: () => void;
}

interface PatientDetails {
  userId: string;
  allergies?: string;
  currentMedication?: string;
  familyMedicalHistory?: string;
  pastMedicalHistory?: string;
  privacyConsent: boolean;
}

const client = new Client();
client
  .setEndpoint(process.env.NEXT_PUBLIC_ENDPOINT!)
  .setProject(process.env.NEXT_PUBLIC_PROJECT_ID!);

const databases = new Databases(client);

export const PatientModal: React.FC<PatientModalProps> = ({
  patientId,
  closeModal,
}) => {
  const [patientDetails, setPatientDetails] = useState<PatientDetails | null>(
    null
  );
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchPatientDetails = async () => {
      if (patientId) {
        try {
          const response = await databases.getDocument(
            process.env.NEXT_PUBLIC_DATABASE_ID!,
            process.env.NEXT_PUBLIC_PATIENT_COLLECTION_ID!,
            patientId
          );
          setPatientDetails(response as unknown as PatientDetails);
        } catch (error) {
          console.error("Failed to fetch patient details:", error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchPatientDetails();
  }, [patientId]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!patientDetails) {
    return <div>No patient details found.</div>;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 text-dark-700">
      <div className="max-h-full w-full max-w-lg overflow-y-auto rounded-lg bg-gray-900 p-6 shadow-lg">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-mono text-xl font-semibold underline">
            Patient Details
          </h2>
          <button
            className="text-gray-200 hover:text-gray-700"
            onClick={closeModal}
          >
            &times;
          </button>
        </div>
        <div className="space-y-4 font-mono">
          <p>
            <strong>Allergies:</strong> {patientDetails.allergies || "None"}
          </p>
          <p>
            <strong>Current Medication:</strong>{" "}
            {patientDetails.currentMedication || "None"}
          </p>
          <p>
            <strong>Family Medical History:</strong>{" "}
            {patientDetails.familyMedicalHistory || "None"}
          </p>
          <p>
            <strong>Past Medical History:</strong>{" "}
            {patientDetails.pastMedicalHistory || "None"}
          </p>
          <p>
            <strong>Privacy Consent:</strong>{" "}
            {patientDetails.privacyConsent ? "Yes" : "No"}
          </p>
        </div>
      </div>
    </div>
  );
};
