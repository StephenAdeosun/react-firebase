/* eslint-disable no-unused-vars */
import React,{useState} from 'react'
import {
  createUserWithEmailAndPassword,
} from 'firebase/auth';
import { auth } from '../../config/firebase';
import { useNavigate } from 'react-router-dom';

export default function SignupForm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleEmailChange = (e) => {
    setEmail(e.target.value); 
  }
  const handlePasswordChange = (e) => {
    setPassword(e.target.value); 
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      const response = await createUserWithEmailAndPassword(auth, email, password);
      console.log(response,"User signed up successfully");
      navigate('/login');
    } catch (error) {
      console.error("Error signing up:", error);
    }

  }





  return (
    <div>
        <form onSubmit={handleSubmit} action="/signup" method="POST">
          <input type="email" name="email" placeholder="Email"  onChange={handleEmailChange} />

          <input type="password" name="password" placeholder="Password" onChange={handlePasswordChange} />

          <button type="submit">Sign Up</button>

        </form>

    </div>
  )
}
