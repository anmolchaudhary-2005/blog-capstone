import express from "express";
const app=express();
const port=3000;
app.use(express.urlencoded({extended : true}));
app.use(express.static("public"));
let posts = [
  { id: 1, title: "Hello", content: "My first post" },
];
app.get("/",(req,res)=>{
    res.render("index.ejs",{abc:posts});
});
app.post("/create",(req,res)=>{
  const newPost = {
    id:Date.now(),
    title: req.body.title,
    content: req.body.content
  };
  posts.push(newPost);
  res.redirect("/");
});
app.post("/delete/:id", (req, res) => {
  let idToDelete = parseInt(req.params.id);
  let newArray = [];
  for (let i = 0; i < posts.length; i++) {
    if (posts[i].id !== idToDelete) {
      newArray.push(posts[i]);
    }
  }
  posts = newArray;
  res.redirect("/");
});
app.listen(port,(req,res)=>{
  console.log(`Your Port is running on ${port}`);
});