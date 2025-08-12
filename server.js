const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
const menuRoutes = require('./routes/menu');
app.use('/menu', menuRoutes);

app.get('/', (req, res) => {
  res.send('MAK Cakes Backend is running!');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
