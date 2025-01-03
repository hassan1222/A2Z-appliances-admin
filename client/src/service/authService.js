const BASE_URL = process.env.REACT_APP_BackendURL;

const signInUser = async (email, password) => {
    try {
      const backendURL = process.env.REACT_APP_BackendURL;
      const response = await fetch(`${backendURL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
  
      const result = await response.json();
  
      if (!response.ok) {
        return { success: false, message: result.message || 'Login failed' };
      }
  
      return { success: true, token: result.token };
    } catch (error) {
      console.error('Error during sign-in request:', error);
      return { success: false, message: 'An error occurred while signing in' };
    }
  };

  const updateProfile = async (updatedDetails) => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`${BASE_URL}/api/auth/update`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedDetails),
      });
  
      const result = await response.json();
  
      if (!response.ok) {
        return { success: false, message: result.message || 'Profile update failed' };
      }
  
      return { success: true };
    } catch (error) {
      console.error('Error during profile update request:', error);
      return { success: false, message: 'Error updating profile. Please check your connection.' };
    }
  };
  

  module.exports = { signInUser,updateProfile };