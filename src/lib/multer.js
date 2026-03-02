import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";


const __filename=fileURLToPath(import.meta.url)
const __dirname=path.dirname(__filename)


const storage=multer.diskStorage({
    destination:function(req,file,cb){
       cb(null,path.join(__dirname,"../../public"))
        
    },
    filename:function(req,file,cb){
        const uniquename=uuidv4();
        const extension=path.extname(file.originalname);
        cb(null,uniquename+extension)

    }
})

const upload=multer({storage:storage})

export default upload;

