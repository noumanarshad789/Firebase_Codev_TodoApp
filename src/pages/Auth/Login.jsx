import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../config/firebase";
import { useAuthContext } from "../../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const { dispatch } = useAuthContext();
  const navigate = useNavigate();

  const [state, setState] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);

  const handleChange = (e) =>
    setState((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const { email, password } = state;

    if (!email || !password) {
      toast.warning("Please fill in all fields");
      return;
    }

    setIsProcessing(true);

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log("Login success", user);

        dispatch({ type: "SET_LOGGED_IN", payload: { user } });
        toast.success("Logged in successfully!");
        navigate("/dashboard");
      })
      .catch((error) => {
        console.error("Login error", error.message);
        toast.error("Invalid email or password");
      })
      .finally(() => {
        setIsProcessing(false);
      });
  };

  return (
    <main className="bg-info min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-lg">
              <div className="card-body p-4">
                <h2 className="text-center mb-4">Login</h2>

                <form onSubmit={handleSubmit}>
                  <div className="form-floating mb-3">
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Email"
                      onChange={handleChange}
                    />
                    <label htmlFor="email">Email address</label>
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

                  <div className="d-grid">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={isProcessing}
                    >
                      {isProcessing ? (
                        <span className="spinner-border spinner-border-sm" />
                      ) : (
                        "Login"
                      )}
                    </button>
                  </div>
                </form>

                <div className="text-center mt-3">
                  Don’t have an account?{" "}
                  <Link to="/auth/register" className="text-decoration-underline">
                    Register here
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

export default Login;
