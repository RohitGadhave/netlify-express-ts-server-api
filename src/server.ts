import express, { Request, Response } from "express";
import path from "path";

import { getPath } from "./utils/utils";
import { apiRouter } from "./routes/index.route";
import { serverlessBodyParse } from "./middlewares/index.middlewares";
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(serverlessBodyParse);

// 1. Set view engine to EJS
app.set("view engine", "ejs");
// 2. Set the directory where your .ejs files will live
app.set("views", getPath("src/views"));

app.use(express.static(getPath('src/public/')));

app.get('static', (req, res) => {
  res.sendFile(path.join(getPath('src/public/www'), 'index.html'));
});
app.get(["/", "/login", "/signin"], (req, res) => {
  res.render("index", {
    title: "Netlify Nodejs express Typescript",
    message: "Welcome to Netlify Nodejs express Typescript!",
    error: null
  });
});
app.post("/login", (req, res) => {
const { username, password } = req.body;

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

