import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { auth } from '../firebase/firebase';
import { useNavigate } from 'react-router';
import { removeAuthUser } from '../features/userSlice';
import { signOut } from 'firebase/auth';

const Profile = () => {

        const authUser = useSelector((state)=> state.user);

        const logOut = ()=>{
            signOut(auth).then(() => {
             // Sign-out successful.
             navigate("/login");
             dispatch(removeAuthUser);
            }).catch((error) => {
             // An error happened.
            });
        }

        useEffect(()=>{
            if(!authUser){
                navigate("/login");
            }
        },[]);

        const navigate = useNavigate();
        const dispatch = useDispatch();
    
    return (
        <div className='container'>
            {authUser?.photo && <img src={authUser?.photo} alt="Profile" />}
            <h2 className='text-xl block text-center'>


                Welcome to ecobazar {authUser?.name ??authUser?.email}



            </h2>

            <button onClick={logOut} className='btn btn-primary flex justify-center items-center'>Sign Out</button>
        </div>
    );
};

export default Profile;