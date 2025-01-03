import React, { useState } from 'react';

const Setting = () => {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const backendURL = process.env.REACT_APP_BackendURL;

  const handleSubmit = (e) => {
    e.preventDefault();
    handleUpdate({ firstName, email, password });
  };

  const handleUpdate = async (updatedDetails) => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`${backendURL}/api/auth/update`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedDetails),
      });

      if (response.ok) {
        const result = await response.json();
        setMessage('Profile updated successfully!');
        // Clear form
        setPassword('');
      } else {
        setMessage('Failed to update profile. Please try again.');
      }
    } catch (error) {
      setMessage('Error updating profile. Please check your connection.');
    }
  };

  return (
    <>
    <div className="w-full p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
      {/* <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8"> */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Settings</h2>
        
        {message && (
          <div className="p-4 mb-6 text-sm rounded-lg bg-blue-50 text-blue-800">
            {message}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label 
              htmlFor="firstName" 
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              Name
            </label>
            <input
              type="text"
              id="firstName"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              placeholder="John Doe"
            />
          </div>
          
          <div>
            <label 
              htmlFor="email" 
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              placeholder="name@company.com"
            />
          </div>
          
          <div>
            <label 
              htmlFor="password" 
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              New Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              placeholder="••••••••"
            />
          </div>
          
          <button
            type="submit"
            className="w-full text-white bg-green-600 hover:bg-green-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
          >
            Save Changes
          </button>
        </form>
      {/* </div> */}
    </div>
    </>
  );
};

export default Setting;