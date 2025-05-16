// import { useAuthContext } from "../../contexts/AuthContext";
// import { auth, firestore } from "../../config/firebase";
// import {
//   collection,
//   deleteDoc,
//   doc,
//   getDocs,
//   query,
//   setDoc,
//   where,
// } from "firebase/firestore";
// import React, { useCallback, useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { signOut } from "firebase/auth";




// const Home = () => {
//   const { isAuth, dispatch, user } = useAuthContext();
//   const [todos, setTodos] = useState([]);

//   const getTodos = useCallback(
//     // we get this code from (Cloud firestore  >> Read data >> Get data >> Get multiple documents from a collection)
//     // We can used it for reading the document that are store in firestore.

//     // const querySnapshot = await getDocs(collection(firestore, "todos"));
//     //  const array = [];    // define own
//     // querySnapshot.forEach((doc) => {
//     // const data = doc.data();
//     // // doc.data() is never undefined for query doc snapshots
//     // console.log(doc.id, " => ", data);
//     //   array.push(data)    // define own
//     // })
//     // setTodos(array)    // define own

//     async () => {
//       if (user.uid) {
//         // The below lines comes from (Coud Firestore >> Read data >> Perform simple and compound quories >> Execute a query )
//         // With the help of below code, we can get only those todos that are created by specific user.
//         const querySnapshot = await getDocs(
//           query(
//             collection(firestore, "todos"),
//             where("createdBy.uid", "==", user.uid)
//           )
//         );
//         const array = []; // define own
//         querySnapshot.forEach((doc) => {
//           const data = doc.data();
//           // doc.data() is never undefined for query doc snapshots
//           console.log(doc.id, " => ", data);
//           array.push(data); // define own
//         });
//         setTodos(array); // define own
//       }
//     },
//     [user.uid]
//   );

//   useEffect(() => {
//     getTodos();
//   }, [user]);

//   const handleEdit = async (todo) => {
//     const updatedTodo = { ...todo, title: "Task # 1" };

//     // This code is copied from (cloud firestore >> Add and manage a data >> Add data >> Set a document).
//     try {
//       await setDoc(doc(firestore, "todos", todo.id), updatedTodo);

//       // The below code is for real time updation with refreshing the code.
//       const updatedTodos = todos.map((todo) => {
//         if (todo.id === updatedTodo.id) return updatedTodo;
//         return todo;
//       });
//       setTodos(updatedTodos);

//       console.log("Document updated");
//     } catch (e) {
//       console.error("Error adding document: ", e);
//     }

//     // console.log('todo', todo)
//   };

//   const handleDelete = async (todo) => {
//     try {
//       // This code is copied from (cloud firestore >> Add and manage a data >> Delete data >> Delete document).
//       await deleteDoc(doc(firestore, "todos", todo.id));

//       // The below code is for real time delete with refreshing the code.
//       const todoAfterDelete = todos.filter((t) => t.id !== todo.id);
//       setTodos(todoAfterDelete);
//     } catch (e) {
//       console.error("Error adding document: ", e);
//     }
//   };

//   const handleLogout = () => {
//     // This code comes from (Authentication >> Password Authentication >> SignOut)
//     signOut(auth)
//       .then(() => {
//         dispatch({ type: "SET_LOGGED_OUT" });
//       })
//       .catch((error) => {
//         console.log("Something went wrong during logout");
//       });
//   };

//   return (
//     <main>
//       <div className="container">
//         <div className="row">
//           <div className="col">
//             <h1 className="text-center py-4">All Todos in a Table</h1>

//             <hr />
//             {isAuth ? (
//               <>
//                 <Link to="/dashboard" className="btn btn-primary me-2">
//                   Dashboard
//                 </Link>
//                 <button className="btn btn-danger" onClick={handleLogout}>
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <>
//                 <Link to="/auth/login" className="btn btn-success">
//                   Login
//                 </Link>
//                 <Link to="/auth/register" className="btn btn-info">
//                   Register
//                 </Link>
//               </>
//             )}
//             <hr />
//           </div>
//         </div>
//         <div className="row">
//           <div className="col">
//             <table class="table">
//               <thead>
//                 <tr>
//                   <th>#</th>
//                   <th>ID</th>
//                   <th>Title</th>
//                   <th>Location</th>
//                   <th>Date</th>
//                   <th>Description</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {todos.map((todo, i) => {
//                   return (
//                     <tr key={i}>
//                       <th> {i + 1} </th>
//                       <td> {todo.id} </td>
//                       <td> {todo.title} </td>
//                       <td> {todo.location} </td>
//                       <td> {todo.date} </td>
//                       <td> {todo.description} </td>
//                       <td>
//                         <button
//                           className="btn btn-info"
//                           onClick={() => handleEdit(todo)}
//                         >
//                           Edit
//                         </button>{" "}
//                         |{" "}
//                         <button
//                           className="btn btn-danger"
//                           onClick={() => handleDelete(todo)}
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// };

// export default Home;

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
import { Link } from "react-router-dom";
import { signOut } from "firebase/auth";

const Home = () => {
  const { isAuth, dispatch, user } = useAuthContext();
  const [todos, setTodos] = useState([]);
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [editedFields, setEditedFields] = useState({
    title: "",
    location: "",
    date: "",
    description: "",
  });

  const getTodos = useCallback(async () => {
    if (user.uid) {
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
    }
  }, [user.uid]);

  useEffect(() => {
    getTodos();
  }, [user]);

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
      const updatedTodos = todos.map((t) =>
        t.id === updatedTodo.id ? updatedTodo : t
      );
      setTodos(updatedTodos);
      setSelectedTodo(null);
    } catch (e) {
      console.error("Error updating document: ", e);
    }
  };

  const handleDelete = async (todo) => {
    try {
      await deleteDoc(doc(firestore, "todos", todo.id));
      const filtered = todos.filter((t) => t.id !== todo.id);
      setTodos(filtered);
    } catch (e) {
      console.error("Error deleting document: ", e);
    }
  };

  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        dispatch({ type: "SET_LOGGED_OUT" });
      })
      .catch(() => {
        console.log("Something went wrong during logout");
      });
  };

  return (
    <main>
      <div className="container">
        <div className="row">
          <div className="col">
            <h1 className="text-center py-4">All Todos in a Table</h1>
            <hr />
            {isAuth ? (
              <>
                <Link to="/dashboard" className="btn btn-primary me-2">
                  Dashboard
                </Link>
                <button className="btn btn-danger" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/auth/login" className="btn btn-success me-2">
                  Login
                </Link>
                <Link to="/auth/register" className="btn btn-info">
                  Register
                </Link>
              </>
            )}
            <hr />
          </div>
        </div>
        <div className="row">
          <div className="col">
            <table className="table">
              <thead>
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
                  <tr key={i}>
                    <th>{i + 1}</th>
                    <td>{todo.id}</td>
                    <td>{todo.title}</td>
                    <td>{todo.location}</td>
                    <td>{todo.date}</td>
                    <td>{todo.description}</td>
                    <td>
                      <button
                        className="btn btn-info me-2"
                        data-bs-toggle="modal"
                        data-bs-target="#editModal"
                        onClick={() => handleEditClick(todo)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleDelete(todo)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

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
            {/* End Modal */}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
