import { useState, useEffect } from "react";
import "./App.css";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,

} from "firebase/auth";

import { GithubAuthProvider} from "firebase/auth";

const githubProvider = new GithubAuthProvider();

const firebaseConfig = {
  apiKey: "AIzaSyBRN9d2sUw5ZmfzWfVt-qsDRRJzJr3cn5U",
  authDomain: "authenticator-43478.firebaseapp.com",
  projectId: "authenticator-43478",
  storageBucket: "authenticator-43478.appspot.com",
  messagingSenderId: "101194156694",
  appId: "1:101194156694:web:5ba737e8219e60150710b7",
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const App = () => {
  const [user, setUser] = useState(null);

  // Track login/logout state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        console.log("User signed in:", currentUser);
      } else {
        console.log("No user signed in");
      }
    });

    return () => unsubscribe();
  }, []);

  // Sign in with Google
  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Error during sign in:", error);
    }
  };

  const signInWithGitHub = async () => {
  try {
    const result = await signInWithPopup(auth, githubProvider);
    const user = result.user;
    console.log("GitHub user:", user);
  } catch (error) {
    console.error("GitHub sign-in error:", error);
  }
};

  // Sign out
  const signOutGoogle = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error during sign out:", error);
    }
  };

  return (
    <div className="card">
      <h1>Google Authenticator</h1>

      {user ? (
        <>
          <p>Welcome, {user.displayName}</p>
          <p>Email: {user.email}</p>
          <img src={user.photoURL} alt="Profile"/>
          {/* <p>User ID: {user.uid}</p> */}
          <button onClick={signOutGoogle}>Sign out</button>
        </>
      ) : (
        <div className="button-container">
          <button onClick={signInWithGoogle}>Sign in with Google</button>
          <button onClick={signInWithGitHub}>Sign in with GitHub</button>
        </div>
      )}
    </div>
  );
};

export default App;







// import {useState,useEffect} from 'react'
// import './App.css'
// import firebase from "firebase/compat/app";
// import "firebase/compat/auth";
// import { signInWithPopup,signOut } from 'firebase/auth';


// // const auth = firebase.auth();

// const firebaseConfig = {
//   apiKey: "AIzaSyBRN9d2sUw5ZmfzWfVt-qsDRRJzJr3cn5U",
//   authDomain: "authenticator-43478.firebaseapp.com",
//   projectId: "authenticator-43478",
//   storageBucket: "authenticator-43478.firebasestorage.app",
//   messagingSenderId: "101194156694",
//   appId: "1:101194156694:web:5ba737e8219e60150710b7"
// };
// firebase.initializeApp(firebaseConfig);

// const App = () => {
//   const [user, setUser] = useState(null);
  
//   useEffect(() => {
//     const unsubscribe = firebase.auth().onAuthStateChanged((user) => {
//       if (user) {
//         setUser(user);
//         console.log("User signed in:", user);
//       } else {
//         setUser(null);
//         console.log("No user signed in");
//       }
//     });

//     return () => unsubscribe();
//   }, []);

//   const signInWithGoogle = async () => {
//     try{
//       await signInWithPopup(firebase.auth(), new firebase.auth.GoogleAuthProvider());
//     }
//     catch(error){
//       console.error("Error during sign in:", error);
//     }
//   }
//   const signOutGoogle= async () => {
//     try{
//       await signOut(firebase.auth());
//       console.log("User signed out successfully");
//     }

//     catch(error){
//       console.error("Error during sign out:", error);
//     }



//   return (

//     <div className="card">
//   <h1>Google Authenticator</h1>

//   {user ? (
//     <>
//       <p>Welcome, {user.displayName}</p>
//       <button onClick={signOutGoogle}>Sign out</button>
//     </>
//   ) : (
//     <button onClick={signInWithGoogle}>Sign in with Google</button>
//   )}
// </div>

//   )
// }
// }


// export default App