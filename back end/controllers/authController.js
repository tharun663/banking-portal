const User = require("../models/User");


// REGISTER API
exports.register = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        // check if user already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.json({ message: "User already exists" });
        }

        // create new user
        const user = new User({
            name,
            email,
            password,
            balance: 0
        });

        // save to database
        await user.save();

        res.json({
            message: "User Registered Successfully",
            user
        });

    } catch (error) {

        res.status(500).json({
            message: "Server Error",
            error
        });

    }

};



// LOGIN API
exports.login = async (req, res) => {

    try {

        const { email, password } = req.body;

        // check user
        const user = await User.findOne({ email });

        if (!user) {
            return res.json({ message: "User not found" });
        }

        // check password
        if (user.password !== password) {
            return res.json({ message: "Invalid password" });
        }

        res.json({
            message: "Login Successful",
            user
        });

    } catch (error) {

        res.status(500).json({
            message: "Server Error",
            error
        });

    }

};