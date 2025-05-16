import { useAuthContext } from "../../contexts/AuthContext";
import { auth, firestore } from "../../config/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import React, { useState } from "react";

const Register = () => {
  const { dispatch } = useAuthContext();
  const [state, setState] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleChange = (e) =>
    setState((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();

    let { fullName, email, password, confirmPassword } = state;
    console.log("state", state);

    setIsProcessing(true);

    //  This code is copied from (Authentication >> Get Started >> Sign up new users )
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed up
        const user = userCredential.user;
        console.log("user", user);
        console.log("A new user has been successfully created.");
        createProfile(user);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        // ..
        setIsProcessing(false);
      });
  };

  const createProfile = async (user) => {
    let userData = {
      firstName: "",
      lastName: "",
      fullName: "",
      uid: user.uid,  // This uid is unique and create by firestore.
      status: "active",
      dateCreated: serverTimestamp(),
    };
    // This code is copied from (cloud firestore >> Add and manage a data >> Add data >> Set a document).
    try {
      await setDoc(doc(firestore, "users", user.uid), userData);
      dispatch({ type: "SET_LOGGED_IN", payload: { user: userData } });
    } catch (e) {
      console.error("Error adding document: ", e);
    }
    setIsProcessing(false);
  };

  return (
    <main className="bg-info ">
      <div className="container ">
        <div className="row ">
          <div className="col d-flex flex-column align-items-center justify-content-center ">
            <h1 className="mt-5">Register</h1>

            <div className="w-50 my-4 bg-success p-4">
              <div class="form-floating mb-3">
                <input
                  type="text"
                  name="fullName"
                  class="form-control"
                  id="floatingInput"
                  placeholder="Enter your full name"
                  onChange={handleChange}
                />
                <label for="floatingInput">Full Name</label>
              </div>
              <div class="form-floating mb-3">
                <input
                  type="email"
                  name="email"
                  class="form-control"
                  id="floatingInput"
                  placeholder="name@example.com"
                  onChange={handleChange}
                />
                <label for="floatingInput">Email address</label>
              </div>
              <div class="form-floating mb-3">
                <input
                  type="password"
                  name="password"
                  class="form-control"
                  id="floatingPassword"
                  placeholder="Password"
                  onChange={handleChange}
                />
                <label for="floatingPassword">Password</label>
              </div>
              <div class="form-floating">
                <input
                  type="password"
                  name="confirmPassword"
                  class="form-control"
                  id="floatingPassword"
                  placeholder="Password"
                  onChange={handleChange}
                />
                <label for="floatingPassword">Confirm Password</label>
              </div>

              <button
                className="btn btn-info mt-3 px-3 offset-lg-5"
                onClick={handleSubmit}
              >
                Register
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Register;
