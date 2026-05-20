// Do evrething from creating our app: lisenting to our port to connecting to our databases.
const express = require("express");
const { config } = require("dotenv");
const { connectDB, disconnectDB } = require("./config/db.js");

// Import routes
const movieRoutes = require("./routes/movieRoutes");
const authRoutes = require("./routes/authRoutes.js");

config();
connectDB();

const app = express();

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // this is not fully required but it is used to parse url encoded data from forms


// API Routes
app.use('/movies', movieRoutes);
app.use('/auth', authRoutes);

const PORT = 5001;
app.listen(PORT, () => {
    console.log('Server is running on port ' + PORT);
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (error) => {
    console.error(`Unhandled Rejection: ${error.message}`);
    server.close(async () => {
        await disconnectDB();
        process.exit(1);
    });
});

// Handel uncaught exceptions
process.on("uncaughtException", async (error) => {
    console.error(`Uncaught Exception: ${error.message}`);
    await disconnectDB();
    process.exit(1);
});

// Graceful shutdown (SIGTERM is a signal that is when the app stops in production)
process.on("SIGTERM", async () => {
    console.log("SIGTERM received, shutting down gracefully...");
    server.close(async () => {
        await disconnectDB();       
        process.exit(0);
    });
});

// GET, POST, PUT, DELETE
// http://localhost:5001/

// Categories of routes
// AUTH - signup, signin
// MOVIE - GETTING ALL MOVIES
// USER - Profile
// WATCHLIST -