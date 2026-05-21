// Define movie routes
const express = require("express");
const {register, login} = require("../controllers/authController.js");

const router = express.Router();

router.post('/register', register);// thats a register controller funtion wich have all the logic

router.post('/login', login);// thats a login controller funtion wich have all the logic

module.exports = router;
// Create controllers for all our routes
// A controller is a funtion that is gonna have the actual handling in what happens in our API route when the route is hit.
//