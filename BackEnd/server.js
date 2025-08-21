const express = require('express');
const morgan = require('morgan');
const dotenv = require('dotenv');
const cors = require('cors');
const { pool } = require('./config/db');
const {
  routerCompounds,
 routerBioactivity,
  routerInVitro,
  routerInVivo,
  routerPhysChem,
  routerSQL
} = require('./routes/tableroute');

// Configure dotenv early
dotenv.config();

// Create Express app
const app = express();
// ✅ CORS middleware before routes
app.use(cors({
  origin: 'http://localhost:3000', // Replace with your frontend port
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

// Middleware
app.use(express.json());
app.use(morgan('dev'));

// Test DB connection
async function getConnection() {
    try {
        console.log('Attempting to connect to DB...');
        const client = await pool.connect();
        console.log('DB connection successful');
        client.release(); // Release the connection back to the pool
    } catch (err) {
        console.log(`Error occurred while connecting to DB: ${err}`);
    }
}
getConnection();

// Routes
app.use("/api", routerCompounds);
app.use("/api", routerBioactivity);
app.use("/api", routerInVitro);
app.use("/api", routerInVivo);
app.use("/api", routerPhysChem);
app.use('/api', routerSQL);

// Server Port
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});




