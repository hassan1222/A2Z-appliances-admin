const BASE_URL = process.env.REACT_APP_BackendURL;

const getLeads = async (page = 1, limit = 4, searchTerm = '') => {
  try {
    // Construct query parameters
    const params = new URLSearchParams();
    if (page) params.append('page', page);
    if (limit) params.append('limit', limit);
    if (searchTerm) params.append('search', searchTerm);

    const response = await fetch(`${BASE_URL}/api/messages?${params}`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch leads");
    }

    return { 
      success: true, 
      leads: data.messages,
      totalPages: data.totalPages,
      totalLeads: data.totalMessages
    };
  } catch (error) {
    console.error("Error in getLeads function:", error.message);
    return { success: false, message: error.message };
  }
};

export { getLeads }; 