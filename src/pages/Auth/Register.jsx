import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { useAuthContext } from "../../contexts/AuthContext";
import { auth, firestore } from "../../config/firebase";
import { toast, ToastContainer } from "react-toastify";
import { Link } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";

const Register = () => {
  const { dispatch } = useAuthContext();
  const [state, setState] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);

  const handleChange = (e) =>
    setState((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();

    let { fullName, email, password, confirmPassword } = state;

    if (!fullName || !email || !password || !confirmPassword) {
      toast.warning("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setIsProcessing(true);

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log("User created", user);
        createProfile(user);
      })
      .catch((error) => {
        console.error("Register error", error.message);
        toast.error(error.message);
        setIsProcessing(false);
      });
  };

  const createProfile = async (user) => {
    const userData = {
      uid: user.uid,
      fullName: state.fullName,
      firstName: "",
      lastName: "",
      status: "active",
      dateCreated: serverTimestamp(),
    };

    try {
      await setDoc(doc(firestore, "users", user.uid), userData);
      dispatch({ type: "SET_LOGGED_IN", payload: { user: userData } });
      toast.success("Registration successful!");
    } catch (e) {
      console.error("Error creating profile", e);
      toast.error("Something went wrong creating profile");
    }

    setIsProcessing(false);
  };

  return (
    <main className="bg-info min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-lg">
              <div className="card-body p-4">
                <h2 className="text-center mb-4">Register</h2>

                <form onSubmit={handleSubmit}>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      name="fullName"
                      className="form-control"
                      placeholder="Full Name"
                      onChange={handleChange}
                    />
                    <label htmlFor="fullName">Full Name</label>
                  </div>

                  <div className="form-floating mb-3">
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Email"
                      onChange={handleChange}
                    />
                    <label htmlFor="email">Email Address</label>
                  </div>

                  <div className="form-floating mb-3">
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Password"
                      onChange={handleChange}
                    />
                    <label htmlFor="password">Password</label>
                  </div>

                  <div className="form-floating mb-3">
                    <input
                      type="password"
                      name="confirmPassword"
                      className="form-control"
                      placeholder="Confirm Password"
                      onChange={handleChange}
                    />
                    <label htmlFor="confirmPassword">Confirm Password</label>
                  </div>

                  <div className="d-grid">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={isProcessing}
                    >
                      {isProcessing ? (
                        <span className="spinner-border spinner-border-sm" />
                      ) : (
                        "Register"
                      )}
                    </button>
                  </div>
                </form>

                <div className="text-center mt-3">
                  Already have an account?{" "}
                  <Link to="/auth/login" className="text-decoration-underline">
                    Login here
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <ToastContainer position="top-center" autoClose={3000} />
      </div>
    </main>
  );
};

export default Register;
