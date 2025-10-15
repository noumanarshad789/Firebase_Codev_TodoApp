import React, { useCallback, useEffect, useState } from "react";
import { useAuthContext } from "../../contexts/AuthContext";
import { auth, firestore } from "../../config/firebase";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Home = () => {
  const { isAuth, dispatch, user } = useAuthContext();
  const navigate = useNavigate();

  const [todos, setTodos] = useState([]);
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [editedFields, setEditedFields] = useState({
    title: "",
    location: "",
    date: "",
    description: "",
  });

  // Get todos for current user
  const getTodos = useCallback(async () => {
    if (!user?.uid) {
      setTodos([]); // Clear if user is not logged in
      return;
    }

    try {
      const querySnapshot = await getDocs(
        query(
          collection(firestore, "todos"),
          where("createdBy.uid", "==", user.uid)
        )
      );

      const array = [];
      querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        array.push({ ...data, id: docSnap.id });
      });
      setTodos(array);
    } catch (error) {
      console.error("Error fetching todos:", error);
      toast.error("Failed to fetch todos");
    }
  }, [user]);

  useEffect(() => {
    getTodos();
  }, [getTodos]);

  const handleEditClick = (todo) => {
    setSelectedTodo(todo);
    setEditedFields({
      title: todo.title,
      location: todo.location,
      date: todo.date,
      description: todo.description,
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditedFields((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditSave = async () => {
    if (!selectedTodo) return;
    const updatedTodo = { ...selectedTodo, ...editedFields };

    try {
      await setDoc(doc(firestore, "todos", selectedTodo.id), updatedTodo);
      setTodos((prev) =>
        prev.map((t) => (t.id === updatedTodo.id ? updatedTodo : t))
      );
      toast.success("Todo updated!");
      setSelectedTodo(null);
    } catch (e) {
      console.error("Error updating todo:", e);
      toast.error("Failed to update todo");
    }
  };

  const handleDelete = async (todo) => {
    try {
      await deleteDoc(doc(firestore, "todos", todo.id));
      setTodos((prev) => prev.filter((t) => t.id !== todo.id));
      toast.success("Todo deleted");
    } catch (e) {
      console.error("Error deleting todo:", e);
      toast.error("Failed to delete todo");
    }
  };

  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        dispatch({ type: "SET_LOGGED_OUT" });
        setTodos([]);

        toast.success("Logged out successfully");
        navigate("/auth/register"); // ← Redirect to Register Page
      })
      .catch(() => {
        toast.error("Something went wrong during logout");
      });
  };

  return (
    <main className="py-5 bg-light min-vh-100">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="text-center">All Todos in a Table</h1>
          {isAuth ? (
            <div>
              <Link to="/dashboard" className="btn btn-primary me-2">
                Dashboard
              </Link>
              <button className="btn btn-danger" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <div>
              <Link to="/auth/login" className="btn btn-success me-2">
                Login
              </Link>
              <Link to="/auth/register" className="btn btn-info">
                Register
              </Link>
            </div>
          )}
        </div>

        {isAuth ? (
          <>
            {todos.length === 0 ? (
              <div className="alert alert-warning text-center">
                No todos found.
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-striped table-hover table-bordered">
                  <thead className="table-dark">
                    <tr>
                      <th>#</th>
                      <th>ID</th>
                      <th>Title</th>
                      <th>Location</th>
                      <th>Date</th>
                      <th>Description</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {todos.map((todo, i) => (
                      <tr key={todo.id}>
                        <td>{i + 1}</td>
                        <td>{todo.id}</td>
                        <td>{todo.title}</td>
                        <td>{todo.location}</td>
                        <td>{todo.date}</td>
                        <td>{todo.description}</td>
                        <td>
                          <button
                            className="btn btn-sm btn-outline-primary me-2"
                            data-bs-toggle="modal"
                            data-bs-target="#editModal"
                            onClick={() => handleEditClick(todo)}
                            title="Edit"
                          >
                            <i className="bi bi-pencil-square"></i>
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(todo)}
                            title="Delete"
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        ) : (
          <div className="alert alert-info text-center">
            Please log in to view your todos.
          </div>
        )}

        {/* Edit Modal */}
        <div
          className="modal fade"
          id="editModal"
          tabIndex="-1"
          aria-labelledby="editModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="editModalLabel">
                  Edit Todo
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  onClick={() => setSelectedTodo(null)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Title</label>
                  <input
                    type="text"
                    className="form-control"
                    name="title"
                    value={editedFields.title}
                    onChange={handleEditChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Location</label>
                  <input
                    type="text"
                    className="form-control"
                    name="location"
                    value={editedFields.location}
                    onChange={handleEditChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Date</label>
                  <input
                    type="date"
                    className="form-control"
                    name="date"
                    value={editedFields.date}
                    onChange={handleEditChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    name="description"
                    rows={4}
                    value={editedFields.description}
                    onChange={handleEditChange}
                  ></textarea>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                  onClick={() => setSelectedTodo(null)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  data-bs-dismiss="modal"
                  onClick={handleEditSave}
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Toasts */}
        {/* <ToastContainer /> */}
      </div>
    </main>
  );
};

export default Home;
