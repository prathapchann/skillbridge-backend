const express = require("express");

const router = express.Router();

const User = require("../models/User");


// GET
router.get("/", async (req, res) => {

    try {

        const users = await User.find();

        res.json(users);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});


// POST
router.post("/", async (req, res) => {

    try {

        const newUser = new User(req.body);

        const savedUser = await newUser.save();

        res.status(201).json(savedUser);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });
    }
});


// PUT
router.put("/:id", async (req, res) => {

    try {

        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedUser);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });
    }
});


// DELETE
router.delete("/:id", async (req, res) => {

    try {

        await User.findByIdAndDelete(req.params.id);

        res.json({
            message: "User Deleted"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;