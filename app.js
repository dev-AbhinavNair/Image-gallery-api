
//POST image http://localhost:3000/api/upload
//GET image http://localhost:3000/uploads/1763371923181-479460147.png

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const uploadRoutes = require('./routes/upload');

const app = express();

app.use(cors());
app.use(express.json());


app.use('/uploads', express.static(path.join(__dirname, process.env.UPLOAD_DIR)));

app.use('/api', uploadRoutes);

app.listen(3000, () => {
  console.log('Server started on port 3000');
});
