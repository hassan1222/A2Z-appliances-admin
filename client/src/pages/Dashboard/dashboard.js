import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      
      navigate('/');
    } else {
      
      const userData = localStorage.getItem('user');

     
      if (userData) {
        try {
          setUser(JSON.parse(userData));
        } catch (error) {
          console.error('Error parsing user data:', error);
          setUser(null);
        }
      } else {
        setUser(null);
      }
    }
  }, [navigate]);

  const handleSignOut = () => {
    
    localStorage.removeItem('token');
    
    
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      <h1>Welcome {user ? user.name : 'User'}!</h1>
      <p>You are logged in to your Dashboard.</p>
      <div className="dashboard-content">
      </div>

      {/* Sign-Out Button */}
      <button className="sign-out-button" onClick={handleSignOut}>
        Sign Out
      </button>
    </div>
  );
};

export default Dashboard;
