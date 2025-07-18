import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import { auth } from '../firebase/firebase';

const AuthContext = createContext()
const AuthProvider = ({ children }) => {
    const [user,setUser] = useState(null)
    const [loading,setLoading] = useState(true)

    const createUser = (email,password)=>{
        return createUserWithEmailAndPassword(auth,email,password)
    }

     const updateUser = (updateUserInfo) => {
        return updateProfile(auth.currentUser, updateUserInfo)

    }

    const login = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    }
     const Logout = () => {
        return signOut(auth).then(() => {
            // console.log('logout successfully')
        }).catch((err) => {
            alert(err)
            // console.log('logout failed', err)
        })
    }

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (user)=>{
            setUser(user)
            setLoading(false)
         })
         return () => {
            unsubscribe() 
        }
    },[])

    const contextInfo = {
        user,
        createUser,
        loading,
        updateUser,
        login,
        Logout
    }
    return (
       <AuthContext value={contextInfo}>
        {children}
       </AuthContext>
    );
};
export { AuthContext };

export default AuthProvider;