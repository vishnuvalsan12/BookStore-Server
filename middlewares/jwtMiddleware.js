
const jwt =require("jsonwebtoken")



const jwtMiddleware = ((req,res,next) =>{
    console.log(`inside jwt Middleware`);
    const token = req.headers.authorization.split(" ")[1]
    console.log(token);
    try {
        const jwtResponse = jwt.verify(token, process.env.JwtSecretKey)
        console.log("jwt response : ",jwtResponse);
        req.payload = jwtResponse.userMail
        req.role = jwtResponse.role
        next()

    } catch (error) {
        res.status(401).json(`invalid token`,error)
        
    }
})
module.exports = jwtMiddleware
