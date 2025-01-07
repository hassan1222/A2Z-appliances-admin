const BASE_URL = process.env.REACT_APP_BackendURL;

const getLeads = async () => {
  try {
    const response = await fetch(`${BASE_URL}/api/messages`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch leads");
    }

    return { success: true, leads: data };
  } catch (error) {
    console.error("Error in getLeads function:", error.message);
    return { success: false, message: error.message };
  }
};

module.exports = { getLeads }; 