const express = require("express");
const router = express.Router();

// for posts
//Index
router.get("/", (req, res) => {
    res.send("Get for posts");
})

//Show
router.get("/:id", (Req, res) => {
    res.send("Get for show posts");
})

//Post
router.post("/", (req, res) => {
    res.send("Post for posts");
})

//Delete
router.delete("/:id", (req, res) => {
    res.send("Delete for posts id");
})

module.exports = router;
