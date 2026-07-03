const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const otpRoutes = require('./routes/otpRoutes');
const llrRoutes = require('./routes/llrRoutes');
const vehicleRoutes = require('./routes/vehicleRoutes');
const dlRoutes = require('./routes/dlRoutes');
const drivingtestRoutes = require('./routes/drivingtestRoutes');
const path = require('path');
const cors = require('cors');


dotenv.config();
const app = express();
app.use(cors());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(bodyParser.json());
app.use('/api/auth', authRoutes);
app.use('/api/otp', otpRoutes);
app.use('/api', llrRoutes);
app.use('/api', vehicleRoutes);
app.use('/api', dlRoutes);
app.use('/api', drivingtestRoutes);
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
