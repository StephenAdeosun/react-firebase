import React from 'react'
import {
  signInWithEmailAndPassword
} from 'firebase/auth'
import { auth } from '../../config/firebase'
import { useNavigate } from 'react-router-dom'
import { Toaster, toast } from 'sonner';

function Login() {
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const response = await signInWithEmailAndPassword(auth, email, password);
      console.log("User logged in successfully:", response);
      // navigate('/dashboard'); 
      toast.success("Login successful!", {
        style: {
          background: '#10B981',
          color: '#fff',
        }
      });
      navigate('/dashboard');

    } catch (error) {

      toast.error("Login failed. Please check your credentials.", {
        style: {
          background: '#EF4444',
          color: '#fff',
        }
      });
      console.error("Error logging in:", error);
    }
  }


  return (
    <div>
       <Toaster 
         position='top-right' 
         toastOptions={{
           style: {
             background: '#333',
             color: '#fff',
           },
           className: 'my-toast',
           success: {
             style: {
               background: '#10B981', // Green
               color: '#fff',
             },
           },
           error: {
             style: {
               background: '#EF4444', // Red
               color: '#fff',
             },
           },
         }}
       />
      <form onSubmit={handleSubmit} action="/login" method="POST">
        <div>
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" name="password" required />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default Login
