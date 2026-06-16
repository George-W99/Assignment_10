import jwt from "jsonwebtoken";
import {
  Admin_Jwt_Key,
  Refresh_Admin,
  Refresh_User,
  User_Jwt_Key,
} from "../../../../config/env.service.js";

export const auth = (req, res, next) => {
  let { authorization } = req.headers;
  let [flag, token] = authorization.split(" ");
  switch (flag) {
    case "Basic":
      const basicData = Buffer.from(token, 'base64').toString();
      let [email, password] = basicData.split(":");
      break;
    case "Bearer":
      let decodedData = jwt.decode(token);
      let Key = "";
      switch (decodedData.aud[0]) {
        case 0:
          Key = User_Jwt_Key;
          break;
        case 1:
          Key = Admin_Jwt_Key;
          break;
        default:
          break;
      }
      let decoded = jwt.verify(token, Key);
      req.user = decoded.userID;
      next();
      break;
    default:
      break;
  }
};

export const generateToken = (data, role) => {
  let jwt_key = "";
  let refresh_Key = "";
  switch (role) {
    case 0:
      jwt_key = User_Jwt_Key;
      refresh_Key = Refresh_User;
      break;
    case 1:
      jwt_key = Admin_Jwt_Key;
      refresh_Key = Refresh_Admin;
      break;
    default:
      break;
  }
  let Access_Token = jwt.sign(data, jwt_key, {
    expiresIn: "30mins",
    audience: [role],
  });
  let Refresh_Token = jwt.sign(data, refresh_Key, {
    expiresIn: "1y",
    audience: [role],
  });
  return { Access_Token, Refresh_Token };
};

export const generateAccessToken = (refreshToken) => {
  let decoded = jwt.decode(refreshToken);
  console.log(decoded);
  
  let jwt_key = "";
  switch (decoded.aud[0]) {
    case 0:
      jwt_key = User_Jwt_Key;

      break;
    case 1:
      jwt_key = Admin_Jwt_Key;

      break;
    default:
      break;
  }
  console.log(decoded.aud[0])
  let Access_Token = jwt.sign({ userID: decoded.userID }, jwt_key, {
    expiresIn: "30mins",
    audience: [decoded.aud[0]],
  });

  return Access_Token;
};
