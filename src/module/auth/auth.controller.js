import { Router } from "express";
import { getRefreshToken, GetUserData, Login, signUp } from "./auth.service.js";
import { auth } from "../../common/middleware/auth/auth.js";

const router = Router();

router.post("/signup", signUp);

router.post("/login", Login);

router.get("/get-user-data", auth, GetUserData);

router.get("/get-refreshToken", getRefreshToken);

export default router;
