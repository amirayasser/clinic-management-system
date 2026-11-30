## Firebase Missing or Insufficient Permissions

**Problem**

Calling `getDocs` or `addDoc` on a Firestore collection throws a "Missing or insufficient permissions" error on the client.

**Root Cause**

Firestore Security Rules block read/write access by default. The database requires explicit rules to allow the client to access the data.

**Solution**

* Go to the Firebase Console -> Firestore Database -> Rules.
* For development, change the rules to `allow read, write: if true;`.
* Publish the rules.
* For production, ensure rules check `request.auth != null`.

**Remember**

Always configure Firestore Security Rules when setting up a new Firebase project, as default rules deny all access.

---

## Firestore Invalid Data Empty Field Key

**Problem**

Firestore throws `FirebaseError: Function addDoc() called with invalid data. Document fields must not be empty (found in field  in document...)`

**Root Cause**

The object passed to `addDoc` contains an empty string as a key (e.g., `{"": "some value"}`). In React, this often happens if an input element lacks a `name` attribute and its `onChange` handler uses `[e.target.name]: e.target.value`.

**Solution**

* Ensure all input elements connected to a generic `handleChange` function have a `name` attribute.
* If using Hot Module Replacement (HMR) like Vite, refresh the page. HMR preserves state, meaning the corrupted state object with the empty key will persist even after adding the `name` attribute to the code.

**Remember**

Always include a `name` attribute on form inputs if your change handler relies on `e.target.name`.

---

## Local Image Path C:\fakepath Error

**Problem**

Uploading a file via `<input type="file">` results in a value like `C:\fakepath\image.jpg`. When rendering this string in an `img src`, the browser throws a `Not allowed to load local resource` error.

**Root Cause**

For security reasons, modern browsers hide the real file path of uploaded files and replace it with `C:\fakepath\`. Additionally, browsers block websites from directly accessing files on the user's local file system via `file:///` URLs.

**Solution**

* Do not save `e.target.value` from a file input into the database.
* To display the image temporarily before saving, use `URL.createObjectURL(file)`.
* To save it permanently, upload the actual file (`e.target.files[0]`) to a storage service (like Firebase Storage), get the public download URL, and save *that* URL in the database.

**Remember**

Never trust or use the string value of a file input. Always handle the actual `File` object from `e.target.files`.

---

## Firestore Timestamp Rendering Crash

**Problem**

React throws `Uncaught TypeError: Cannot read properties of undefined (reading 'toDate')` or `.toDate is not a function` when rendering Firestore dates.

**Root Cause**

Firestore timestamps are objects. If the field is undefined (e.g., empty in the DB), calling `.toDate()` crashes the app. Additionally, if the data is fetched and serialized (e.g., via Redux or raw JSON), the `.toDate()` method is stripped, leaving only `{ seconds, nanoseconds }`.

**Solution**

* Never call `.toDate()` directly in JSX without a fallback.
* Create a robust helper function that handles all cases (undefined, native Timestamp, and serialized JSON):

```javascript
const formatFirestoreDate = (dateObj) => {
    if (!dateObj) return "N/A";
    if (typeof dateObj.toDate === 'function') return dateObj.toDate().toLocaleString();
    if (dateObj.seconds) return new Date(dateObj.seconds * 1000).toLocaleString();
    if (typeof dateObj === 'string') return new Date(dateObj).toLocaleString();
    return "Invalid Date";
};
```
