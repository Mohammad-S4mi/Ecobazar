import React, { useEffect } from 'react';
import './assets/css/Tailwind.css';
import './assets/css/index.css';
import { BrowserRouter, Route, Routes } from 'react-router';
import FrontendLayouts from './layouts/FrontendLayouts';
import Homepage from './pages/Homepage';
import Contact from './pages/Contact';
import Shop from './pages/Shop';
import Categories from './pages/Categories';
import SingleProduct from './pages/SingleProduct';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase/firebase';
import { useDispatch } from 'react-redux';
import { setAuthUser } from './features/userSlice';


const App = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
  if (user) {
     const authUser = {
          email: user.email,
          name: user.displayName,
          phone: user.phoneNumber,
          id: user.uid,
          photo: user.photoURL
        }
        dispatch(setAuthUser(authUser));
  } else {
    // User is signed out
    // ...
  }
});
  }, []);
  return (
    <BrowserRouter>
    <Routes>
      <Route element={<FrontendLayouts/>}>
      <Route path='/' element={<Homepage/>} />
      <Route path='/shop' element={<Shop/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/register' element={<Register/>} />
      <Route path='/profile' element={<Profile/>} />
      <Route path='/contact' element={<Contact/>} />
      <Route path = '/category/:name' element = {<Categories/>} />
      <Route path = '/product/:id' element = {<SingleProduct/>} />
      
      
      
      
      
      
      
      
      </Route>
    </Routes>
    </BrowserRouter>
  );
};

export default App;