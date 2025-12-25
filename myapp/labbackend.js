const express = require('express');
const app = express();

app.use(express.json());
const items=[];

app.get("/",(request, response)=>{
    response.send("Hello World");
})
app.post("/items", (req, res)=>{
    const post = {
        id: items.length + 1,
        title: req.body["title"],
        content: req.body["content"],
        comments: []
    }
    items.push(post)
    res.status(201).json(post);
})
app.get("/items", (req, res) => {
    res.json(items);
})

app.get("/items/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const post = items.find(item => item.id === id);

    
    res.json(post);
})


app.post("/items/:id/comments", (req, res) => {
    const id = parseInt(req.params.id);
    const post = items.find(item => item.id === id);
    
    const comment = {
        id: post.comments.length + 1,
        text: req.body["text"],
        author: req.body["author"]
    }
    
    post.comments.push(comment);
    res.status(201).json(comment);
})

app.get("/items/:id/comments", (req, res) => {
    const id = parseInt(req.params.id);
    const post = items.find(item => item.id === id);
    
    res.json(post.comments);
})

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
