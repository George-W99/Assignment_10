import {
  generateAccessToken,
  generateToken,
} from "../../common/middleware/auth/auth.js";
import {
  hashData,
  verifyData,
} from "../../common/middleware/security/encrypt.js";
import {
  errorConflit,
  errorNotFound,
  errorResponse,
  errorUnauthorized,
} from "../../common/response/error.response.js";
import { SuccessResponse } from "../../common/response/success.response.js";
import { UserModel } from "../../database/model/user.model.js";

export const signUp = async (req, res) => {
  let { name, email, password, uniqueAccName } = req.body;
  let existUser = await UserModel.findOne({ email });
  if (existUser) {
    return errorConflit({ message: "User already Exist" });
  }
  let encryptedPass = await hashData(password);
  let addUser = await UserModel.insertOne({
    name,
    email,
    password: encryptedPass,
    uniqueAccName,
  });
  addUser
    ? SuccessResponse({
        res,
        message: "User Added Successfuly ",
        data: addUser,
      })
    : errorResponse({ status: 400, message: "Error" });
};

export const Login = async (req, res) => {
  let { email, password } = req.body;
  let user = await UserModel.findOne({ email });
  if (!user) {
    return errorNotFound({ message: "User not found" });
  }
  let isMatch = await verifyData(password, user.password);
  if (!isMatch) {
    return errorUnauthorized({ message: "Invalid email or password" });
  }
  let { Access_Token, Refresh_Token } = generateToken(
    { userID: user._id },
    user.role
  );
  return SuccessResponse({
    res,
    message: "Login Successful",
    status: 200,
    data: { user, Access_Token, Refresh_Token},
  });
};

export const GetUserData = async (req, res) => {
  let userData = await UserModel.findById(req.user);
  if (!userData) {
    return errorNotFound({ message: "User Not Found" });
  }
  return SuccessResponse({ res, message: "User Data", data: userData });
};

export const getRefreshToken = async (req, res) => {
  let accessToken = await generateAccessToken(req.headers.authorization);
  return SuccessResponse({
    res,
    message: "new access token generated",
    data: accessToken,
  });
};
