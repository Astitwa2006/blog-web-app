const express = require("express");
const bodyParser = require("body-parser");
const methodOverride = require("method-override");
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// Temporary in-memory store
let posts = [];

// Home route – show all posts
app.get("/", (req, res) => {
  res.render("home", { posts });
});

// New post form
app.get("/posts/new", (req, res) => {
  res.render("new");
});

// Create new post
app.post("/posts", (req, res) => {
  const { title, content } = req.body;
  const id = Date.now().toString();
  posts.push({ id, title, content });
  res.redirect("/");
});

// View single post
app.get("/posts/:id", (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  res.render("post", { post });
});

// Edit form
app.get("/posts/:id/edit", (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  res.render("edit", { post });
});

// Update post
app.put("/posts/:id", (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  post.title = req.body.title;
  post.content = req.body.content;
  res.redirect("/");
});

// Delete post
app.delete("/posts/:id", (req, res) => {
  posts = posts.filter(p => p.id !== req.params.id);
  res.redirect("/");
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
