import multer from "multer";

const storge = multer.diskStorage({
    destination: function (req,file,cb){
        cb(null,'uploads')
    },
    filename: function(req,file,cb){
        const suffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
        cb(null,file.fieldname + suffix + file.originalname)
    }
})

export const upload = multer({storage:storge})