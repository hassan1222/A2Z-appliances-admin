const cron = require('node-cron');
require('dotenv').config();

const serverUrl = process.env.SERVER_URL || 'http://localhost:5000';

// Initialize scheduled tasks
const initScheduledJobs = () => {
  cron.schedule('0 * * * *', async () => {
    console.log('Running scheduled job to publish posts...');
    try {
      const response = await fetch(`${serverUrl}/api/blogs/publish-scheduled`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('Scheduled job completed:', data);
    } catch (error) {
      console.error('Error in scheduled job:', error.message);
    }
  });

  console.log('Scheduled jobs initialized');
};

module.exports = { initScheduledJobs };