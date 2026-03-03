const books = require("../models/bookModel");

const stripe = require('stripe')(process.env.stripeSK);

exports.addBookController = async(req,res)=>{
    console.log(`inside add book controller`);
     console.log(req.body);
     console.log(req.files)

      const {title,author,noOfPages,imageURL,price,discountPrice,abstract,publisher,language,isbn,category}=req.body
      console.log(title,author,noOfPages,imageURL,price,discountPrice,abstract,publisher,language,isbn,category)


      const uploadImages = req.files
      console.log(uploadImages);

       var uploadImg=[]
       req.files.map(item=>uploadImg.push(item.filename))
       console.log(uploadImg);

       const userMail = req.payload

       try {
         const existingBook = await books.findOne({title,userMail})
         console.log(existingBook)
         if(existingBook){
            res.status(401).json(`you have already added this book`)
         }else{
            const newBook = new books({
                title,author,noOfPages,imageURL,price,discountPrice,abstract,publisher,language,isbn,category,uploadImages:uploadImg,userMail
            })
            await newBook.save()
            res.status(200).json(newBook)
         }
       } catch (error) {
        res.status(500).json(error)
       }

         



    res.status(200).json(`add book request recieved`)
}   






exports.getHomeBooksController= async(req,res)=>{
   console.log(`inside hom ebook controller...`)
   try {
      const homeBooks=await books.find().sort({_id : -1}).limit(3)
      res.status(200).json(homeBooks)
   } catch (error) {
      req.response(500).json(error)
   }
}



// get all book for logged user

exports.getallBooksController= async (req,res)=>{
   console.log(`inside hom ebook controller...`);
   const searchKey = req.query.searchKey
   console.log(req.query.search);
   try {
      const allBooks=await books.find({title : { $regex: searchKey,$options:"i"}})
      res.status(200).json(allBooks)
   } catch (error) {
      req.status(500).json(error)
   }
}



//get only user added books
exports.getMyBooksController=async(req,res)=>{
    console.log("inside get my book controller");
    //to get userMail from jwt middleware
    const userMail=req.payload
    try {
        const myBooks = await books.find({userMail})  
        res.status(200).json(myBooks)
    } catch (error) {
        res.status(500).json(error)
    }

}


// remove user added books

exports.removeUserAddedBook = async (req,res)=>{
   console.log(`inside remove user added book`);
   console.log(req.params);
   const {id} = req.params
   try {
      const removeBook = await books.findByIdAndDelete({_id : id})
      res.status(200).json(`Book Deleted`)
   } catch (error) {
   res.status(500).json(error)  
   }
}


//get bougthby books
exports.getBoughtBooksController=async(req,res)=>{
    console.log("inside get bought book controller");
    //to get userMail from jwt middleware
    const userMail=req.payload
    try {
        const boughtBooks = await books.find({boughtBy:userMail})  //boughtby - is the field in books model which store the userMail of the user who bought the book. int his way we can get the books which are bought by the user.
        res.status(200).json(boughtBooks)
    } catch (error) {
        res.status(500).json(error)
    }
}



exports.viewbookdetailsController=async(req,res)=>{
      console.log(`inside view book controller`);
      const {id} = req.params
      try {
         const bookDetails = await books.findById({_id :id}) 
         res.status(200).json(bookDetails)
      } catch (error) {
         res.status(500).json(error)
         
      }

   }


   // --------------------admin------------------
   // approve book
   exports.approveBookController = async (req,res) =>{
      console.log(`inside approved book controller`)
      const {id} = req.params
     
      try {
         const updateBook = await books.findByIdAndUpdate({_id : id}, {status:"approved"},{new:true})
         res.status(200).json(updateBook)
      } catch (error) {
         res.status(500).json(error)
      }
   }



   // payment - user 
   exports.makePaymentController = async (req,res) => {
      console.log(`inside payment controller...`);

      const {_id,title,author,noOfPages,imageURL,price,discountPrice,abstract,publisher,language,isbn,category,useMail,uploadImages} = req.body

      const email = req.payload
      console.log(email)

      try {
         const updateBookDetails = await books.findByIdAndUpdate({_id},{status:"sold",boughtBy:email},{new:true})
       
         const line_items = [
            {
               price_data:{
                  currency:'usd',
                  product_data:{
                     name:title,
                     description: `${author} | ${publisher}`,
                     // images : uploadImages,
                     metadata:{
                        title,author,noOfPages,imageURL,price,discountPrice,abstract,publisher,language,isbn,category,useMail,status:"sold",boughtBy:email
                     }
                  },
                  unit_amount: Math.round(discountPrice * 100)
               },
               quantity : 1
            }
         ]

         // stripe checkout session
         const session = await stripe.checkout.sessions.create({
            payment_method_types: ["cards"],
            success_url:'http://localhost:5173/payment-success',
            cancel_url:'http://localhost:5173/payment-error',
            line_items,
            mode:'payment',

         });
         console.log("session",session);
         res.status(200).json({checkoutSessionURL : session.url})
      }catch (error){
         res.status(500).json(error)
      }



      }
   


