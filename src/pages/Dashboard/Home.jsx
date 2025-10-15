import React, { useState } from "react";
import { useAuthContext } from "../../contexts/AuthContext";
import { firestore } from "../../config/firebase";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const Home = () => {
  const { user } = useAuthContext();
  const [state, setState] = useState({
    title: "",
    location: "",
    date: "",
    description: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { title, location, date, description } = state;

    // Basic validation
    if (!title || !location || !date || !description) {
      toast.error("Please fill out all fields.");
      return;
    }

    const todo = {
      title,
      location,
      date,
      description,
      id: Math.random().toString(36).slice(2),
      status: "active",
      dateCreated: serverTimestamp(),
      createdBy: {
        uid: user?.uid || "unknown",
      },
    };

    setIsProcessing(true);

    try {
      await setDoc(doc(firestore, "todos", todo.id), todo);
      toast.success("Todo added successfully!");
      setState({
        title: "",
        location: "",
        date: "",
        description: "",
      }); // Reset form
    } catch (e) {
      console.error("Error adding document:", e);
      toast.error("Failed to add todo. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <main className="min-vh-100 py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-4">Dashboard Home | New Todo</h2>

        <div className="text-center mb-4">
          <Link to="/" className="btn btn-success">
            Go to Frontend
          </Link>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="row">
            {/* Title */}
            <div className="col-12 col-md-4 mb-3">
              <label htmlFor="titleInput" className="form-label">Title</label>
              <input
                type="text"
                id="titleInput"
                name="title"
                className="form-control"
                value={state.title}
                onChange={handleChange}
                placeholder="Enter todo title"
              />
            </div>

            {/* Location */}
            <div className="col-12 col-md-4 mb-3">
              <label htmlFor="locationInput" className="form-label">Location</label>
              <input
                type="text"
                id="locationInput"
                name="location"
                className="form-control"
                value={state.location}
                onChange={handleChange}
                placeholder="Enter location"
              />
            </div>

            {/* Date */}
            <div className="col-12 col-md-4 mb-3">
              <label htmlFor="dateInput" className="form-label">Date</label>
              <input
                type="date"
                id="dateInput"
                name="date"
                className="form-control"
                value={state.date}
                onChange={handleChange}
              />
            </div>

            {/* Description */}
            <div className="col-12 mb-3">
              <label htmlFor="descriptionInput" className="form-label">Description</label>
              <textarea
                id="descriptionInput"
                name="description"
                rows="5"
                className="form-control"
                placeholder="Enter description"
                value={state.description}
                onChange={handleChange}
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="col-12 col-md-4 offset-md-4">
              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                    ></span>
                    Adding...
                  </>
                ) : (
                  "Add Todo"
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Home;
