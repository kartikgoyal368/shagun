// API Configuration
const API_BASE_URL = 'https://your-api-endpoint.com/api'; // Replace with your actual API endpoint

// Dummy data for development
const dummyData = {
  teamName: "CodeCrushers",
  questionsSolved: 15,
  rank: 3,
  availablePoints: 2450
};

// Fetch profile data from API
export const fetchProfileData = async () => {
  try {
    // Uncomment this when you have a real API endpoint
    // const response = await fetch(`${API_BASE_URL}/profile`);
    // if (!response.ok) {
    //   throw new Error('Failed to fetch profile data');
    // }
    // const data = await response.json();
    // return data;

    // For now, return dummy data after simulating network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return dummyData;
  } catch (error) {
    console.error('Error fetching profile data:', error);
    throw error;
  }
};

// Update profile data (if needed)
export const updateProfileData = async (data) => {
  try {
    // Uncomment when you have a real API endpoint
    // const response = await fetch(`${API_BASE_URL}/profile`, {
    //   method: 'PUT',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify(data),
    // });
    // if (!response.ok) {
    //   throw new Error('Failed to update profile data');
    // }
    // return await response.json();

    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, data };
  } catch (error) {
    console.error('Error updating profile data:', error);
    throw error;
  }
};
