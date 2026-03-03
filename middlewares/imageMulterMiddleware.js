const multer = require("multer")

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './imageUploads')
  },
  filename: (req, file, cb)=> {
    cb(null,`image - ${Date.now()} - ${file.fieldname}`)
  }
})


const filefilter = (req,file,cb)=>{
    if(file.mimetype =="image/png" || file.mimetype =="image/jpg" || file.mimetype =="image/jpeg"){
        cb(null,true)
    }else{
        cb(null,false)
        return cb(new Error(`Accept only png, jpg & jpeg files !!!`))
    }
}


const multerConfig = multer({
    storage,
    filefilter
    
})

module.exports = multerConfig