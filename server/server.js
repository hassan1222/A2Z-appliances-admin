const app = require('./app');
const connectDB = require('./config/db'); 
require('dotenv').config(); 
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');



const PORT = process.env.PORT || 5000;

connectDB();
app.use(cors());

app.use('/api/auth', authRoutes);



app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
