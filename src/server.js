// Do evrething from creating our app: lisenting to our port to connecting to our databases.
const express = require("express");

// Import routes
const movieRoutes = require("./routes/movieRoutes");

const app = express();

/* app.get('/hello', (req, res) =>{
    res.json({message: 'Hello World'})
}); */

// API Routes
app.use('/movies', movieRoutes);

const PORT = 5001;
app.listen(PORT, () => {
    console.log('Server is running on port ' + PORT);
});


// GET, POST, PUT, DELETE
// http://localhost:5001/

// Categories of routes
// AUTH - signup, signin
// MOVIE - GETTING ALL MOVIES
// USER - Profile
// WATCHLIST -