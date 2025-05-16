import { useAuthContext } from '../../contexts/AuthContext';
import { firestore } from '../../config/firebase';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const Home = () => {

  const {user} = useAuthContext()
  const [state, setState] = useState();
  const [isProcessing, setIsProcessing] = useState(false)


  const handleChange = e => setState(s => ({ ...s, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {  // We can add async word to write await in lower side.

    e.preventDefault()

    let { title, location, date, description } = state

    let todo = {
      title, location, date, description,
      id: Math.random().toString(36).slice(2),
      status: "active",
      dateCreated: serverTimestamp(),  // Its get from Server.
      createdBy : {uid:user.uid}    // This is for adding user id with todo who created it.
    }
    setIsProcessing(true)

    // This code is copied from (cloud firestore >> get started >> Add data).
    try {
      // const docRef = await addDoc(collection(firestore, "todos"), 
      // //{
      // //   first: "Ada",
      // //   last: "Lovelace",
      // //   born: 1815
      // // }
      // todo);

      // We can comment the object dummy data that is provided by firestore and add our own object name "todo" that is defined above.



      // This code is copied from (cloud firestore >> Add and manage a data >> Add data >> Set a document).
      // We can used this instead of above because (setDoc) can update the document if already created otherwise create a docuument.We can passed a     custom id through (setDoc) that help to identify that is they already created or not. 
    
      await setDoc(doc(firestore, "todos", todo.id), todo);

      console.log("Document written with ID: ", todo.id);
    } catch (e) {
      console.error("Error adding document: ", e);
    }
    setIsProcessing(false)
  }

  return (
    <main>
      <div className="container">
        <div className="row">
          <div className="col ">
            <h1 className='text-center py-4'>Dashboard Home | New Todo</h1>


            <Link to="/" className='btn btn-success my-3'>Frontend</Link>
          </div>
        </div>

        <div className="row">
          <div className="col-12 col-md-4 mb-3">
            <input type="text" placeholder='Title' name="title" className='form-control' onChange={handleChange} />
          </div>
          <div className="col-12 col-md-4 mb-3">
            <input type="text" placeholder='Location' name="location" className='form-control' onChange={handleChange} />
          </div>
          <div className="col-12 col-md-4 mb-3">
            <input type="date" name="date" className='form-control' onChange={handleChange} />
          </div>
          <div className="col-12 mb-3">
            <textarea rows={5} placeholder="Description" name="description" className='form-control' onChange={handleChange} />
          </div>
          <div className="col-12 col-md-4 offset-lg-5">
            <button className='btn  btn-primary w-100' disabled={isProcessing} onClick={handleSubmit}>
              {!isProcessing
                ? "Add Todo"
                : <span className='spinner-border spinner-border-sm'></span>
              }
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Home