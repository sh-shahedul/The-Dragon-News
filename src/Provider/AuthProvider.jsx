import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import React, {   useEffect, useState } from 'react';
import { auth } from '../Firebase/firebase.init';
import { AuthContext } from './AuthContext';

  // export const AuthContext = createContext();
const AuthProvider = ({children}) => {
    const [user,setuser]=useState(null)
    const[loading,setLoading]=useState(true)
  const createUser = (email,password)=>{
    setLoading(true)
    return createUserWithEmailAndPassword(auth,email,password)
  }
  const signOutUser=()=>{
    setLoading(true)
    return signOut(auth)
  }
  const signinUser =(email,password)=>{
    setLoading(true)
    return signInWithEmailAndPassword(auth,email,password)
  }

  const updateProfileuser = (updateData)=>{
    return updateProfile(auth.currentUser, updateData)
  }



  useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth, (currentUser)=>{
        console.log(currentUser)
        setuser(currentUser)
        setLoading(false)
    })
    return()=>{
        unsubscribe()
    }
  },[])



 const userinfo ={
  updateProfileuser,
     user,
     signOutUser,
     loading,
     setuser,
    signinUser,
     createUser
 }
  
    return <AuthContext  value={userinfo}>{children}</AuthContext>
};

export default AuthProvider;