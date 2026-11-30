# Firebase Integration Setup Guide

## 📍 Where to Place Configuration

Your Firebase configuration is now set up in the following files:

```
src/services/firebaseService.js  ← Main Firebase initialization (PLACE IN HERE ✓)
.env.example                     ← Environment variable template
.env (create this from .env.example with your credentials)
```

---

## 🚀 Quick Start Steps

### 1. Get Your Firebase Credentials

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project "book-a-dr"
3. Click **Project Settings** (gear icon)
4. Go to **Your apps** section
5. Select your web app or create new one
6. Copy all credentials from the SDK setup

### 2. Create `.env` File

Copy `.env.example` to `.env` and fill in your credentials:

```bash
# .env (local file, never commit this)
cp .env.example .env
```

Then edit `.env` with your actual values from Firebase Console:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
VITE_FIREBASE_DATABASE_URL=your_database_url

### 3. Set Up Firebase Database

#### Option A: Firestore (RECOMMENDED) ✓

In Firebase Console:
1. Go to **Firestore Database**
2. Click **Create Database**
3. Choose **Start in test mode** (for development)
4. Select region closest to you
5. Create collection named `patients`

#### Option B: Realtime Database

In Firebase Console:
1. Go to **Realtime Database**
2. Click **Create Database**
3. Choose region
4. Start in test mode

---

## 📝 Usage Examples

### In Your Components

#### Using Firestore (Recommended)

```jsx
import {
  listenToFirestoreCollection,
  addFirestoreDocument,
  updateFirestoreDocument,
  deleteFirestoreDocument
} from "@/services/firebaseService";

const MyComponent = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Real-time listener
    const unsubscribe = listenToFirestoreCollection("patients", (patients) => {
      setData(patients);
    });

    return () => unsubscribe(); // Cleanup
  }, []);

  // Add
  const handleAdd = async (newPatient) => {
    await addFirestoreDocument("patients", newPatient);
  };

  // Update
  const handleUpdate = async (patientId, updates) => {
    await updateFirestoreDocument("patients", patientId, updates);
  };

  // Delete
  const handleDelete = async (patientId) => {
    await deleteFirestoreDocument("patients", patientId);
  };

  return <div>{/* Your JSX */}</div>;
};
```

#### Using Realtime Database

```jsx
import {
  listenToData,
  addData,
  updateData,
  deleteData
} from "@/services/firebaseService";

const MyComponent = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Real-time listener
    const unsubscribe = listenToData("patients", (patientsData) => {
      setData(Object.values(patientsData || {}));
    });

    return () => unsubscribe();
  }, []);

  const handleAdd = async (newPatient) => {
    await addData("patients", newPatient);
  };

  const handleDelete = async (patientId) => {
    await deleteData(`patients/${patientId}`);
  };

  return <div>{/* Your JSX */}</div>;
};
```

---

## 🔐 Security Rules

### Firestore Rules (Start with this for development)

Go to **Firestore Database** → **Rules** tab:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow all reads/writes in development
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

**For Production**, use proper authentication:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /patients/{document=**} {
      // Only authenticated users can read/write
      allow read, write: if request.auth != null;
    }
  }
}
```

### Realtime Database Rules

Go to **Realtime Database** → **Rules** tab:

```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

**For Production**:

```json
{
  "rules": {
    ".read": "auth != null",
    ".write": "auth != null"
  }
}
```

---

## 🔗 Integration Points

### Update PatientsPage.jsx

Replace your current `src/pages/PatientsPage.jsx` with the Firestore approach from `firebaseExamples.jsx`.

See [firebaseExamples.jsx](./firebaseExamples.jsx) for two complete implementations.

### Other Pages

Apply the same pattern to:
- `DoctorsPage.jsx` → `"doctors"` collection
- `AppointmentsPage.jsx` → `"appointments"` collection
- `DepartmentsPage.jsx` → `"departments"` collection

---

## 🛠️ Setup Checklist

- [ ] Copy `.env.example` to `.env`
- [ ] Fill in Firebase credentials in `.env`
- [ ] Choose Firestore or Realtime Database in Firebase Console
- [ ] Create collections/data structure in Firebase
- [ ] Update security rules
- [ ] Test with `npm run dev`
- [ ] Replace PatientsPage.jsx with Firebase version
- [ ] Update other pages similarly

---

## ⚠️ Common Issues

### Issue: "Cannot find module 'firebase'"

**Solution**: Firebase is already installed. If error persists:

```bash
npm install firebase
```

### Issue: Environment variables not loading

**Solution**:
1. Make sure variable names start with `VITE_`
2. Restart dev server: `npm run dev`
3. Check `.env` file exists and is not in `.gitignore`

### Issue: Real-time updates not working

**Solution**:
1. Check Firebase rules allow read/write
2. Ensure collection/path exists in Firebase
3. Check browser console for errors
4. Verify unsubscribe cleanup in useEffect

### Issue: CORS errors

**Solution**: Firebase handles CORS automatically. If still getting errors:
1. Check Network tab in DevTools
2. Verify Firebase config is correct
3. Check Firebase security rules

---

## 📚 File Locations

```
d:\work\selfProjects\react-dashboard\
├── src/
│   └── services/
│       ├── firebaseService.js      ← Main Firebase setup (USE THIS)
│       ├── firebaseExamples.jsx    ← Example implementations
│       ├── api.js                  ← Existing API service
│       └── authService.js          ← Existing auth service
├── .env.example                    ← Template (copy to .env)
├── .env                            ← Create this with your credentials
└── package.json                    ← Firebase already installed
```

---

## 🔗 Useful Resources

- [Firebase Web Setup](https://firebase.google.com/docs/web/setup)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Realtime Database Docs](https://firebase.google.com/docs/database)
- [Firebase Security Rules](https://firebase.google.com/docs/rules)

---

## ✅ Testing Firebase Connection

Add this temporary component to test the connection:

```jsx
import { useEffect } from "react";
import { app } from "@/services/firebaseService";

export const FirebaseTest = () => {
  useEffect(() => {
    console.log("Firebase initialized:", app.name);
  }, []);

  return <div>✅ Firebase is connected (check console)</div>;
};
```

---

**Next Step**: Update `PatientsPage.jsx` with the Firestore integration example! 🚀
