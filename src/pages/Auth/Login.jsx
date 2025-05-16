import { useAuthContext } from '../../contexts/AuthContext';
import { auth } from '../../config/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Login = () => {

  const {dispatch} = useAuthContext();  // Import from useAuth Context

  const [state, setState] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();


  const handleChange = e => setState(s => ({ ...s, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault()

    let {email, password} = state
    console.log('state', state)

    setIsProcessing(true)

    //This code is copied from (Authentication >> Get Started >> Sign in existing users )
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed in 
        const user = userCredential.user;
        console.log('user', user)
        console.log("User login.")

        dispatch({type: "SET_LOGGED_IN", payload: {user : user}})
        navigate("/dashboard")
        // ...
      })
      .catch((error) => {
        console.error('error', error)
        // ..
      })
      .finally(() => {
        setIsProcessing(false)

      });


    setIsProcessing(false)
  }


  return (
    <main className='bg-info '>
      <div className="container ">
        <div className="row ">
          <div className="col d-flex flex-column align-items-center justify-content-center ">
            <h1 className='mt-5'>Login</h1>

            <div className='w-50 my-4 bg-success p-4'>

              <div class="form-floating mb-3">
                <input type="email" name='email' class="form-control" id="floatingInput" placeholder="name@example.com" onChange={handleChange} />
                <label for="floatingInput">Email address</label>
              </div>
              <div class="form-floating mb-3">
                <input type="password" name='password' class="form-control" id="floatingPassword" placeholder="Password" onChange={handleChange} />
                <label for="floatingPassword">Password</label>
              </div>

              <button className='btn btn-info mt-3 px-3 ' onClick={handleSubmit}>Login</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Login