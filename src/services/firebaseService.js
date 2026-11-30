import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { addDoc, collection, getDocs, getFirestore, query, where } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const firestore = getFirestore(app);

export const addPatient = async (data) => {
  try {
    console.log("firestore", data);
    const docRef = await addDoc(collection(firestore, "patients"), {
      ...data,
      createdAt: new Date(),
    });

    console.log("Patient added with ID:", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error("Error adding patient:", error);
    throw error;
  }
};

export const getPatients = async () => {
  try {
    const querySnapshot = await getDocs(collection(firestore, "patients"));

    const patients = querySnapshot.docs.map((doc) => {
      const data = doc.data();

      const formatDate = (timestamp) => {
        if (!timestamp) return "";

        const dateObj = timestamp.toDate ? timestamp.toDate() : new Date(timestamp.seconds * 1000);

        return dateObj.toLocaleDateString("en-GB"); // أو "ar-EG" لو عايزة عربي
      };

      return {
        id: doc.id,
        ...data,
        date: formatDate(data.date),
        createdAt: formatDate(data.createdAt),
      };
    });

    console.log("firebase-patients", patients);

    return patients;
  } catch (error) {
    console.error("Error getting patients:", error);
    throw error;
  }
};


// ---------- doctors ----------

export const addDoctor = async (data) => {
  try {
    const docRef = await addDoc(collection(firestore, 'doctors'), {
      ...data,
      createdAt: new Date(),
    })
    console.log("Doctor added with ID:", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('Error adding doctor', error)
    throw error
  }
};

export const getDoctors = async () => {
  try {
    const querySnapshot = await getDocs(collection(firestore, 'doctors'))

    const doctors = querySnapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
      };
    });

    console.log("firebase-doctors", doctors);

    return doctors;

  } catch (error) {
    console.error('Error getting doctors', error)
    throw error
  }
}

// --------------- appointment -----------------

export const getAppointments = async () => {
  try {

    const querySnapshot = await getDocs(collection(firestore, 'appointments'));

    const appointments = querySnapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
      }
    })

    console.log('firebase-appointments', appointments)

    return appointments

  } catch (error) {
    console.error('Error getting appointments', error)
    throw error
  }
}

export const getBlockingAppointments = async (doctorId, date) => {
  const blockingAppointmentsQuery = query(
    collection(firestore, 'appointments'),
    where("status", "in", ["pending", "accepted"]),
    where("doctorId", "==", doctorId),
    where("date", "==", date)
  );
  const snapshot = await getDocs(blockingAppointmentsQuery);
  console.log("Snapshot:", snapshot);
  console.log("Documents:", snapshot.docs);
  console.log("Count:", snapshot.size);
  console.log(snapshot.docs[0]?.id);
  console.log(snapshot.docs[0]?.data());
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const addAppointment = async (data) => {
  try {
    const docRef = await addDoc(collection(firestore, 'appointments'), {
      ...data,
      createdAt: new Date(),
    })
    console.log("Appointment added with ID:", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('Error adding appointment', error)
    throw error
  }
};