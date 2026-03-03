//register contoller


const express = require("express")
const { registercontoller, logincontoller, updateUserProfileController, updateAdminProfileController, getAllUsersController, googleLoginController } = require("./controller/userController")
const jwtMiddleware = require("./middlewares/jwtMiddleware")
const { addBookController, getHomeBooksController, getallBooksController, getMyBooksController, removeUserAddedBook, getBoughtBooksController, viewbookdetailsController, approveBookController, makePaymentController } = require("./controller/bookController")
const multerConfig = require("./middlewares/imageMulterMiddleware")
const adminJWTMiddleware = require("./middlewares/AdminJWTMiddleware")
const router = express.Router()



// register
router.post("/register" ,registercontoller)


//login
router.post("/login",logincontoller)

// google login
router.post("/google-login",googleLoginController)

// add book
router.post("/add-book",jwtMiddleware,multerConfig.array("uploadImages",3),addBookController)

//get home books

router.get("/home-books", getHomeBooksController)

//get all books
router.get("/all-books",jwtMiddleware,getallBooksController)

//get user added books
router.get("/user-books",jwtMiddleware, getMyBooksController)


// remove user added books
router.delete("/remove-book/:id", jwtMiddleware, removeUserAddedBook)


// get bought books
router.get("/bought-books",jwtMiddleware, getBoughtBooksController)

// view book details
router.get("/view-book/:id",jwtMiddleware,viewbookdetailsController)

//  update user profile
router.put("/update-profile",jwtMiddleware,multerConfig.single("profileImage"),updateUserProfileController)

// payment

router.post("/make-payment",jwtMiddleware,makePaymentController)



module.exports = router


// ---------------admin----------------


// allboks - admin
router.get("/admin-allbooks",adminJWTMiddleware,getallBooksController)

// update Book Status
router.put("/admin-updatebook/:id",adminJWTMiddleware,approveBookController)

// updatee admin profile
router.put("/admin-updateprofile",adminJWTMiddleware,multerConfig.single("profileImage"),updateAdminProfileController)


// get all users
router.get("/admin-allusers",adminJWTMiddleware,getAllUsersController)



