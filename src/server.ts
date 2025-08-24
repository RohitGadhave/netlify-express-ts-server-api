import express, { Request, Response } from "express";
import path from "path";

import { getPath } from "./utils/utils";
import { apiRouter } from "./routes/index.route";

const app = express();
// Log to confirm middleware is being hit
app.use((req, res, next) => {
  console.log("Middleware: Processing request for", req.url);
  console.log("Request headers:", req.headers);
  next();
});
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Log parsed body to debug
app.use((req, res, next) => {
  console.log("Parsed body:", req.body);
  next();
});

// 1. Set view engine to EJS
app.set("view engine", "ejs");
// 2. Set the directory where your .ejs files will live
app.set("views", getPath("src/views"));

app.use(express.static(getPath('src/public/')));

app.get('static', (req, res) => {
  res.sendFile(path.join(getPath('src/public/www'), 'index.html'));
});
app.use((req, res, next) => {
  console.log("Request headers:", req.headers);
  next();
});
app.get(["/", "/login", "/signin"], (req, res) => {
  res.render("index", {
    title: "Netlify Nodejs express Typescript",
    message: "Welcome to Netlify Nodejs express Typescript!",
    error: null
  });
});
// Handle form submit
app.post("/login", (req, res) => {
    console.log("raw body:", req.body); // 👀 debug log
    console.log("raw body toString:", req.body.toString());
const { username, password } = req.body;
console.log('login',username, password);

  // Dummy auth check
  if (username === "admin" && password === "1234") {
    res.json({ message: "Login successful!",username, password,body:req.body });
  } else {
    res.render("index", {
    title: "Netlify Nodejs express Typescript",
    message: "Welcome to Netlify Nodejs express Typescript!", 
    error: "Invalid username or password" });
  }
});
app.use('/api', apiRouter);


export default app;

