
import { useState } from 'react';
import axios from 'axios'
import '../css/signup.css'
import usePageTitle from '../hooks/UsePageTitle';
import LoadingSpinner from './LoadingSpinner';

function SignUp() {
    usePageTitle("Sign Up");
    const [loading, setLoading] = useState(false);
    const [formValue, setFormValue] = useState({
    username: "",
    email: "",
    mobile: "",
    password: "",
  });

  const handleInputChange=(e)=>{
    setFormValue({...formValue,[e.target.name]:e.target.value})
  }

  const handleSubmit=async(e)=>{
    e.preventDefault()
    setLoading(true)
    console.log(formValue)
    try {
      const response = await axios.post('http://localhost:5000/api/auth/register_user',formValue)
      console.log(response)
      setLoading(false)
      alert('Registration successful!')
    } catch (error) {
      setLoading(false)
      console.error('Registration failed:', error.response?.data?.message || error.message)
      alert('Registration failed: ' + (error.response?.data?.message || error.message))
    }
  }


  if (loading) return <LoadingSpinner />;

  return (
    <>
    <div className="signup-container" style={{color:'#2b3e34'}}>
      <div className="signup-card" >
        <h2 className='fw-bold' >Sign Up</h2>

        <form className='fw-bold' onSubmit={handleSubmit}>
          <label>Username</label>
          <input
            type="text"
            name="username"
            autoComplete="username"
            value={formValue.username}
            onChange={handleInputChange}
            placeholder="Enter your username"
            
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            autoComplete="email"
            value={formValue.email}
            onChange={handleInputChange}
            placeholder="Enter your email"
            
          />

          <label>Mobile No</label>
          <input
            type="tel"
            name="mobile"
            autoComplete="tel"
            value={formValue.mobile}
            onChange={handleInputChange}
            placeholder="Enter your mobile number"
            
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            autoComplete="new-password"
            value={formValue.password}
            onChange={handleInputChange}
            placeholder="Enter your password"
           
          />

          <button type="submit">Sign Up</button>
        </form>

        <p>
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>

    </>
  )
}

export default SignUp