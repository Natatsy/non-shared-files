// app.js (Environment variables)
require('dotenv').config();

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("Missing API_KEY secret!");
  process.exit(1);
}

console.log("The API key is loaded successfully.");
