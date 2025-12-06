const express = require("express")
const user = require("../models/User")
const mongoose = require("mongoose")
const bcrypt = require("bcrypt")
const User = require("../models/User")
const router = express.Router()
const createToken = require("../utils/generateToken")

router.post("/", async (req, res) => {
    try {


        const { name, email, password, image } = req.body || {}
        console.log(name, email, password, image)
        const userExist = await User.findOne({ email })
        if (userExist) {
            return res.status(400).json({ message: "User already Exist" })
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)
        const newUser = new User({ name, email, password: hashedPassword })
        const savedUser = newUser.save()

        res.status(201).json({
            message: "User added successfully!",
            data: newUser
        });

        // res.send("Hello world")
    } catch (error) {
        // res.send(error)
        console.error(error)
        res.status(error.status || 500).json({ error: error.message || "internal server error" })
    }
})

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body || {}
        const userExist = await User.findOne({ email })
        if (!userExist) {
            return res.status(400).json({ message: "User doesn't Exist" })
        }
        const passwordMatch = await bcrypt.compare(password,userExist.password)
        if (!passwordMatch) {
            return res.status(400).json({ message: "Invalid User Credentials" })
        }
        const token = user.create(userExist._id,"user")
        res.cookie("token",token)
        return res.status(200).json({message:"Login success"})
    } catch (error) {
        console.log(error);
        res.status(error.status||500).json({error:error.message || "internal server error"})
    }
})


module.exports = router