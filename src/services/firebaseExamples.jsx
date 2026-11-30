/**
 * =============================================================================
 * PatientsPage with Firebase Integration — EXAMPLE
 * =============================================================================
 *
 * This shows two approaches:
 * 1. FIRESTORE (recommended) - Modern, scalable, easier security rules
 * 2. REALTIME DATABASE - If you prefer real-time updates with a JSON tree
 *
 * USAGE: Replace your current PatientsPage.jsx with ONE of these approaches
 * =============================================================================
 */

// ============================================================================
// APPROACH 1: Using FIRESTORE (RECOMMENDED)
// ============================================================================

import { PatientForm } from "@/components/forms/PatientForm";
import RowData from "@/components/RowData";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  addFirestoreDocument,
  deleteFirestoreDocument,
  listenToFirestoreCollection,
  updateFirestoreDocument,
} from "@/services/firebaseService";
import { useEffect, useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";

const PatientsPageFirestore = () => {
  const { searchTerm, sortOption } = useOutletContext();
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ========================================================================
  // Setup real-time listener on component mount
  // ========================================================================
  useEffect(() => {
    setLoading(true);
    try {
      // Subscribe to "patients" collection in real-time
      const unsubscribe = listenToFirestoreCollection("patients", (data) => {
        setPatients(data);
        setLoading(false);
      });

      // Cleanup listener when component unmounts
      return () => unsubscribe();
    } catch (err) {
      console.error("Failed to fetch patients:", err);
      setError(err.message);
      setLoading(false);
    }
  }, []);

  // ========================================================================
  // Filter by search term
  // ========================================================================
  const filteredPatients = useMemo(() => {
    let patientsList = patients;

    if (searchTerm) {
      patientsList = patientsList.filter((patient) =>
        patient.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return patientsList;
  }, [searchTerm, patients]);

  // ========================================================================
  // Sort patients
  // ========================================================================
  const sortedPatients = useMemo(() => {
    const patientsList = [...filteredPatients];

    switch (sortOption) {
      case "name-asc":
        return patientsList.sort((a, b) => a.name.localeCompare(b.name));

      case "name-desc":
        return patientsList.sort((a, b) => b.name.localeCompare(a.name));

      default:
        return patientsList;
    }
  }, [filteredPatients, sortOption]);

  // ========================================================================
  // Handle add new patient
  // ========================================================================
  const handleAddPatient = async (patientData) => {
    try {
      await addFirestoreDocument("patients", patientData);
      // Firestore listener will automatically update the UI
    } catch (err) {
      console.error("Failed to add patient:", err);
      setError(err.message);
    }
  };

  // ========================================================================
  // Handle delete patient
  // ========================================================================
  const handleDelete = async (patientId) => {
    try {
      await deleteFirestoreDocument("patients", patientId);
      // Firestore listener will automatically update the UI
    } catch (err) {
      console.error("Failed to delete patient:", err);
      setError(err.message);
    }
  };

  // ========================================================================
  // Handle update patient
  // ========================================================================
  const handleUpdatePatient = async (patientId, patientData) => {
    try {
      await updateFirestoreDocument("patients", patientId, patientData);
      // Firestore listener will automatically update the UI
    } catch (err) {
      console.error("Failed to update patient:", err);
      setError(err.message);
    }
  };

  if (loading) return <div>Loading patients...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="w-full">
      <div className="flex justify-end mb-4">
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Patient</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Patient</DialogTitle>
            </DialogHeader>
            <PatientForm onSubmit={handleAddPatient} />
          </DialogContent>
        </Dialog>
      </div>

      <RowData
        data={patients}
        handleDelete={handleDelete}
        onUpdate={handleUpdatePatient}
        searchTerm={searchTerm}
        sortedData={sortedPatients}
        filteredData={filteredPatients}
      />
    </div>
  );
};

export default PatientsPageFirestore;

// ============================================================================
// APPROACH 2: Using REALTIME DATABASE (Alternative)
// ============================================================================
/*
import { PatientForm } from "@/components/forms/PatientForm";
import RowData from "@/components/RowData";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useMemo, useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import {
  listenToData,
  addData,
  updateData,
  deleteData,
} from "@/services/firebaseService";

const PatientsPageRealtimeDB = () => {
  const { searchTerm, sortOption } = useOutletContext();
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Subscribe to "patients" path in real-time
    const unsubscribe = listenToData("patients", (data) => {
      if (Array.isArray(data)) {
        setPatients(data);
      } else if (data && typeof data === "object") {
        // Convert object to array
        setPatients(Object.entries(data).map(([key, value]) => ({
          id: key,
          ...value,
        })));
      } else {
        setPatients([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredPatients = useMemo(() => {
    let patientsList = patients;

    if (searchTerm) {
      patientsList = patientsList.filter((patient) =>
        patient.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return patientsList;
  }, [searchTerm, patients]);

  const sortedPatients = useMemo(() => {
    const patientsList = [...filteredPatients];

    switch (sortOption) {
      case "name-asc":
        return patientsList.sort((a, b) => a.name.localeCompare(b.name));
      case "name-desc":
        return patientsList.sort((a, b) => b.name.localeCompare(a.name));
      default:
        return patientsList;
    }
  }, [filteredPatients, sortOption]);

  const handleAddPatient = async (patientData) => {
    try {
      await addData("patients", patientData);
    } catch (err) {
      console.error("Failed to add patient:", err);
    }
  };

  const handleDelete = async (patientId) => {
    try {
      await deleteData(`patients/${patientId}`);
    } catch (err) {
      console.error("Failed to delete patient:", err);
    }
  };

  const handleUpdatePatient = async (patientId, patientData) => {
    try {
      await updateData(`patients/${patientId}`, patientData);
    } catch (err) {
      console.error("Failed to update patient:", err);
    }
  };

  if (loading) return <div>Loading patients...</div>;

  return (
    <div className="w-full">
      <div className="flex justify-end mb-4">
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Patient</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Patient</DialogTitle>
            </DialogHeader>
            <PatientForm onSubmit={handleAddPatient} />
          </DialogContent>
        </Dialog>
      </div>

      <RowData
        data={patients}
        handleDelete={handleDelete}
        onUpdate={handleUpdatePatient}
        searchTerm={searchTerm}
        sortedData={sortedPatients}
        filteredData={filteredPatients}
      />
    </div>
  );
};

export default PatientsPageRealtimeDB;
*/
