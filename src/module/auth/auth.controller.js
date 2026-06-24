import { Router } from "express";
import { getRefreshToken, Login, signUp, verifyAccount } from "./auth.service.js";
import { auth } from "../../common/middleware/auth/auth.js";
import { valdation } from "../../common/middleware/validation.js";
import { loginSchema, signupSchema } from "./auth.validation.js";

const router = Router();

router.post("/signup", valdation(signupSchema), signUp);

router.post("/login", valdation(loginSchema), Login);

router.post('/verify-account',verifyAccount)

router.get("/get-refreshToken", getRefreshToken);

export default router;
