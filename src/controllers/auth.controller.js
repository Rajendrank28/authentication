const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

async function registerUser(req, res) {
    try {
        const { username, email, password } = req.body;

        // check email
        const isuserAlreadyExist = await userModel.findOne({ email });
        if (isuserAlreadyExist) {
            return res.status(409).json({
                message: "email already exists"
            });
        }

        // check username
        const usernameExists = await userModel.findOne({ username });
        if (usernameExists) {
            return res.status(409).json({
                message: "username already exists"
            });
        }

        // create user
        const user = await userModel.create({
            username,
            email,
            password
        });

        // create token
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET
        );

        // set cookie
        res.cookie("token1", token);

        // send response
        res.status(201).json({
            message: "User registered successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

module.exports = { registerUser };