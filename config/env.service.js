import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve("./config/.env") });

const port = process.env.PORT;
const databaseUrl = process.env.DATABASEURL;
const salt = process.env.SALT;
const User_Jwt_Key = process.env.USER_JWT_KEY;
const Admin_Jwt_Key = process.env.ADMIN_JWT_KEY;
const Refresh_User = process.env.REFRESH_USER_JWT_KEY;
const Refresh_Admin = process.env.REFRESH_ADMIN_JWT_KEY;

export {
  port,
  databaseUrl,
  salt,
  User_Jwt_Key,
  Admin_Jwt_Key,
  Refresh_User,
  Refresh_Admin,
};
