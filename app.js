const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db')
const clientRoutes = require('./routes/clientRoutes')
const app = express();

dotenv.config();
connectDB();

//Middlelware
app.use(express.json());

//Routes
app.use('/api/clients', clientRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Serveur démarré');
})