import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleSignIn = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const backendURL = process.env.REACT_APP_BackendURL; 
      const response = await fetch(`${backendURL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
    
      const result = await response.json();
      setLoading(false);
      console.log('Login result:', result);
    
      if (response.ok) {
        localStorage.setItem('token', result.token);
        debugger
        // alert('Login successful!');
        navigate('/dashboard');
      } else {
        alert(result.message || 'Login failed. Please try again.');
      }
    } catch (error) {
      console.error('Error during login:', error);
      alert('An error occurred. Please try again later.');
      setLoading(false);
    }
  };


  const handleSignUpClick = () => {
    navigate('/signup');
  };

  return (

<div className="h-screen w-full bg-offwhite-500 flex items-center justify-center">
<div className="w-full max-w-sm p-4 bg-white border border-gray-200 rounded-lg shadow sm:p-6 md:p-8 dark:bg-gray-800 dark:border-gray-700">
    <form className="space-y-6" onSubmit={handleSignIn}>
        <h5 className="text-xl font-medium text-gray-900 dark:text-white">Sign in to our platform</h5>
        <div>
            <label for="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Email</label>
            <input type="email" name="email" id="email"  value={email}
                   onChange={(e) => setEmail(e.target.value)} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white" placeholder="name@email.com" required />
        </div>
        <div>
            <label for="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password</label>
            <input type="password" name="password" id="password"  placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white" required />
        </div>
        
        <button type="submit" className="w-full text-white bg-[#1f7359] hover:bg-[#1f7359] focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Login</button>
        {/* <div className="text-sm font-medium text-gray-500 dark:text-gray-300">
            Not registered? <a href="#" className="text-blue-700 hover:underline dark:text-blue-500">Create account</a>
        </div> */}
    </form>
</div>
</div>

/* <div classNameName='login-page'>
    <div className="login-container" >
    <div className="login-form-container login-sign-in-container">
        <form className='login-form' onSubmit={handleSignIn}>
            <h1 className='login-heading'>Sign in</h1>
            <div className="login-social-container">
            </div>
            <div className='login-infield'>
                <input type="email" placeholder="Email"  value={email}
              onChange={(e) => setEmail(e.target.value)}/>
            </div>
            <div className='login-infield'>
                <input  type="password" placeholder="Password" value={password}
              onChange={(e) => setPassword(e.target.value)} />
            </div>
            {/* <a href="#" class="forgot">Forgot your password?</a> *
            <button  className='login-button'>Sign In</button>
        </form>
    </div>
    <div className="login-overlay-container" >
        <div className="login-overlay">
            <div className="login-overlay-panel login-overlay-left">
                <h1>Welcome Back!</h1>
                <p>To keep connected with us please login with your personal info</p>
                <button>Sign In</button>
            </div>
            <div className="login-overlay-panel login-overlay-right">
                <h1>Medivo Admin!</h1>
                <p>Medivo: Your Trusted Partner in Medical Billing </p>
            </div>
        </div>
    </div>
</div>
</div> */

  );
};

export default Login;

