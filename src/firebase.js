// //srcfirebase.js
// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";

// // ✅ Replace these with your actual Firebase config values from the Firebase Console
// const firebaseConfig = {
//   apiKey: "AIzaSyDpUud72M4wvnjaq5cxgGB23B7dztapHBo",
//   authDomain: "tatt-id.firebaseapp.com",
//   projectId: "tatt-id",
//   storageBucket: "tatt-id.firebasestorage.app",
//   messagingSenderId: "996252264773",
//   appId: "1:996252264773:web:a77f08dd860176c670b62c"
// };


// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// // Export the Firebase Auth service
// export const auth = getAuth(app);

// Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth"

// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyDpUud72M4wvnjaq5cxgGB23B7dztapHBo",
//   authDomain: "tatt-id.firebaseapp.com",
//   projectId: "tatt-id",
//   storageBucket: "tatt-id.firebasestorage.app",
//   messagingSenderId: "996252264773",
//   appId: "1:996252264773:web:a77f08dd860176c670b62c"
// };

// // Initialize Firebase
//  export const app = initializeApp(firebaseConfig);
//   export const auth = getAuth(app);


import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDpUud72M4wvnjaq5cxgGB23B7dztapHBo",
  authDomain: "tatt-id.firebaseapp.com",
  projectId: "tatt-id",
  storageBucket: "tatt-id.appspot.com", // ✅ FIXED
  messagingSenderId: "996252264773",
  appId: "1:996252264773:web:a77f08dd860176c670b62c"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
