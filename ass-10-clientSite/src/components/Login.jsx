import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../firebase/firebase.init";

const googleProvider = new GoogleAuthProvider();
const Login = () => {
  const [user, setUser] = useState(null);
  const handleGoogleSignIn = () => {
    // console.log("google button clicked");
    signInWithPopup(auth, googleProvider)
      .then((result) => {
        console.log(result.user);
        setUser(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        console.log("signout");
        setUser(null);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className=" justify-center items-center  ">
      <h2>plz login</h2>
      {/* <button
        onClick={handleGoogleSignIn}
        className="text-3xl font-bold text-center mb-4"
      >
        Sign In with Google
      </button>
      <button onClick={handleSignOut}>Sign Out</button> */}
      {user ? (
        <button onClick={handleSignOut}>Sign Out</button>
      ) : (
        <button
          onClick={handleGoogleSignIn}
          className="text-3xl font-bold text-center mb-4"
        >
          Sign In with Google
        </button>
      )}
      {user && (
        <div>
          <h3>{user?.displayName}</h3>
          <h5>Email:{user?.email}</h5>
          <img src={user?.photoURL} alt="img" className="w-16 h-16 rounded-full"  />
        </div>
      )}
    </div>
  );
};

export default Login;
