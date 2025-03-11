const app = require('./app');
const connectDB = require('./config/db'); 
require('dotenv').config(); 
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const blogRoutes = require('./routes/blogRoutes')
const emailRoutes = require('./routes/emailRoutes');
const contactRoutes = require('./routes/contactRoutes');
const { initScheduledJobs } = require('./scheduledTasks');



const PORT = process.env.PORT || 5000;

connectDB();
app.use(cors());

app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api', emailRoutes);
app.use('/api/', contactRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  initScheduledJobs();
});
