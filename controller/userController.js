const users = require("../models/userModel");
const jwt = require('jsonwebtoken')
exports.registercontoller = async (req, res) => {
    console.log(`inside Register Router`);
    const { username, email, password } = req.body
    console.log(username, email, password);


    //logic

    try {
        const existingUser = await users.findOne({ email: email })
        console.log(existingUser);
        if (existingUser) {
            res.status(401).json(`user already exists,please login`)
        } else {
            const newUser = new users({
                username: username,
                email,
                password
            })
            await newUser.save()
            res.status(200).json(newUser)
        }

    } catch (error) {
        res.status(500).json(error)

    }




}


//login

exports.logincontoller = async (req, res) => {
    console.log(`inside Register Router`)

    const { email, password } = req.body
    console.log(email, password);
    try {
        const existingUser = await users.findOne({ email })
        console.log(existingUser);
        if (existingUser) {
            if (existingUser.password == password) {
                const token = jwt.sign({ userMail: existingUser.email, role: existingUser.role }, process.env.JwtSecretKey)
                console.log(token);
                res.status(200).json({ existingUser, token })
            } else {
                res.status(401).json(`invalid credentials...`)
            }
        } else {
            res.status(401).json("user no found... please register!!!")
        }
    } catch (error) {
        res.status(500).json(error)
    }
}


// update user profile

exports.updateUserProfileController = async (req, res) => { 
    console.log(`inside update profile controller...`);
    const { username, password, bio, profileImage } = req.body
    const userMail = req.payload
    const profileImg = req.file ? req.file.filename : profileImage
    console.log(username,password, bio, profileImage, userMail,);
    try {
        // to update user profile
        const updatedUser = await users.findOneAndUpdate({ email: userMail }, {
            username,
            password,
            profileImg,
            bio
        }, { new: true })
        await updatedUser.save()
        res.status(200).json(updatedUser)
    } catch (error) {
            res.status(500).json(error)
        
    }
}


// admin profile update

exports.updateAdminProfileController = async (req, res) => { 
    console.log(`inside update profile controller...`);
    const { username, password, profileImage } = req.body
    const userMail = req.payload
    const profileImg = req.file ? req.file.filename : profileImage
    console.log(username,password, profileImage, userMail,);
    try {
        // to update user profile
        const updateAdmin = await users.findOneAndUpdate({ email: userMail }, {
            username,
            password,
            profileImg
        }, { new: true })
        res.status(200).json(updateAdmin)
    } catch (error) {
            res.status(500).json(error)
        
    }
}


// get all users admin

exports.getAllUsersController = async (req, res) => {
    console.log(`inside get all users controller...`);
     const userMail = req.payload //admin@gmail.com  
    try {       
        const allUsers = await users.find({email : { $ne : userMail}})
        res.status(200).json(allUsers)
    } catch (error) {           
        res.status(500).json(error)
    }   
}



exports.googleLoginController = async (req,res)=>{
    console.log(`inside google login controller`);
    const {username,password,email,profileImg}= req.body
    console.log(username,password,email,profileImg);
    res.status(200).json("req recieved")


       try {
        const existingUser = await users.findOne({email})
        if(existingUser){
           const token = jwt.sign({ userMail: existingUser.email, role: existingUser.role }, process.env.JwtSecretKey)
                console.log(token);
                res.status(200).json({ user : existingUser, token })
        }else{
            const newUser = new users({
                username: username,
                email,
                password,
                profileImg
            })
            await newUser.save()
              const token = jwt.sign({ userMail: newUser.email, role: newUser.role }, process.env.JwtSecretKey)
                console.log(token);
                res.status(200).json({ user : newUser, token })
            
        }
       } catch (error) {
        res.status(200).json(error)
       }






}