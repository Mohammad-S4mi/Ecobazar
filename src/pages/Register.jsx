import React, { useState } from 'react';
import { browserSessionPersistence, createUserWithEmailAndPassword, GoogleAuthProvider, setPersistence, signInWithPopup } from "firebase/auth";
import { Link, useNavigate } from 'react-router';
import {auth, googleProvider} from '../firebase/firebase';
import { useDispatch } from 'react-redux';
import { setAuthUser } from '../features/userSlice';

const Register = () => {
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleRegister = (e)=>{
      e.preventDefault();
      createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed up 
    const res = userCredential.user;
    const user = {
      email: res.email,
      name: res.displayName,
      phone: res.phoneNumber,
      id: res.uid,
      photo: res.photoURL
    }
    dispatch(setAuthUser(user));
    navigate("/profile");
    
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log(errorMessage);
    
    // ..
  });
    }

    const loginWithGoogle = () => {

      setPersistence(auth, browserSessionPersistence)
  .then(() => {
  return signInWithPopup(auth, googleProvider)
  .then((result) => {
    // This gives you a Google Access Token. You can use it to access the Google API.
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const token = credential.accessToken;
    // The signed-in user info.
    const res = result.user;
    const user = {
      email: res.email,
      name: res.displayName,
      phone: res.phoneNumber,
      id: res.uid,
      photo: res.photoURL
    }
    dispatch(setAuthUser(user));
    navigate("/profile");
    // IdP data available using getAdditionalUserInfo(result)
    // ...
  }).catch((error) => {
    // Handle Errors here.
    const errorCode = error.code;
    const errorMessage = error.message;
    // The email of the user's account used.
    const email = error.customData.email;
    // The AuthCredential type that was used.
    const credential = GoogleAuthProvider.credentialFromError(error);
    // ...
  });
  })
  .catch((error) => {
    // Handle Errors here.
    const errorCode = error.code;
    const errorMessage = error.message;
  });

      
    }



    return (
        <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900">
            Register
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form onSubmit={handleRegister} method="POST" className="space-y-6">
            <div>
              <div className="mt-2">
                <input
                  id="email"
                  onChange={(e) =>setEmail(e.target.value)}
                  name="email"
                  type="email"
                  placeholder='Email'
                  required
                  autoComplete="email"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                
                
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  onChange={(e) =>setPassword(e.target.value)}
                  name="password"
                  placeholder='Password'
                  type="password"
                  required
                  autoComplete="current-password"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
              <div className="text-sm">
                  <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500">
                    Forgot password?
                  </a>
                </div>
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Sign in
              </button>
              <button
                onClick={loginWithGoogle}
                type="submit"
                className="flex mt-4 w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Sign in with Google
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-500">
            Already signed up? {' '}
            <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-500">
              Login
            </Link>
            
          </p>
        </div>
      </div>
    );
};

export default Register;