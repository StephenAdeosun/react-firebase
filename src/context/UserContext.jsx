/* eslint-disable no-unused-vars */
import { useState, createContext } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth"


const UserContext = createContext();

export default function UserProvider({ children }) {

  return <UserContext.Provider>{children}</UserContext.Provider>;
}
