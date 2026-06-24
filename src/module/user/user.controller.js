import { Router } from "express";
import { upload } from "../../common/middleware/multer.js";
import { auth } from "../../common/middleware/auth/auth.js";
import { GetUserData, updateProfile} from "./user.service.js";

const router = Router()



router.get("/get-user-data", auth, GetUserData);



router.put('/update-profile',auth,upload.single('coverImages'),updateProfile)







export default router