const express = require('express');
const User = require('../models/userModel');

const router = express.Router();


router.get('/getPosts', async (req, res) => {

    try {
        const posts = await User.find();     // find() to get all documents
        res.status(200).json(posts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
})


// Post a data to the database ---

router.post('/addPosts', async (req, res) => {
    try {
        const post = new User({
            title: req.body.title,
            content: req.body.content
        });

        const savedPost = await post.save(); // save() to insert document
        res.status(201).json(savedPost);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
})


// Delete a data from the database ---

router.delete('/delPosts/:id', async (req, res) => {
    try {
        const deletedPost = await User.findByIdAndDelete(req.params.id); // uses id
        if (!deletedPost) {
            return res.status(404).json({ message: 'Post not found' });
        }
        res.status(200).json({ message: 'Post deleted', post: deletedPost });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
})

// Update a data by Id ---

router.patch('/post/:id', async (req, res) => {
    try {
        const updatedPost = await User.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },         // fields to update
            { new: true }               // return updated document
        );

        if (!updatedPost) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.status(200).json(updatedPost);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
})



module.exports = { userRouter: router }