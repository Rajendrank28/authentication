const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const userModel = require("../models/user.model");

router.post("/create", async (req, res) => {

    const token = req.cookies.token1; // make sure name matches

    if (!token) {
        return res.status(401).json({
            message: "unauthorized"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET); // ✅ store decoded

        const user = await userModel.findOne({
            _id: decoded.id
        });

        console.log(user);

    } catch (err) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    res.send("post created successfully");
});

module.exports = router;
