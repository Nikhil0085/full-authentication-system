dotenv = require("dotenv").config();
const express = require("express");
const app = express();
const connectDb = require("./src/db/db");
const cookieParser = require("cookie-parser");
connectDb();

app.use(express.json());
app.use(cookieParser());
app.listen(3000, () => {
  console.log("server is running on port 3000");
});

