import express from "express";
import { port } from "../config/env.service.js";
import { databaseConnection } from "./database/connect.js";
import { globalHandleError } from "./common/response/error.response.js";
import authApi from "./module/auth/auth.controller.js";
import UserApi from "./module/user/user.controller.js";
import path from 'path'
import {fileURLToPath}from "url"

export const bootstarb = () => {
  const app = express();
  app.use(express.json());
  databaseConnection();

  app.use("/auth", authApi);
  app.use('/user',UserApi)
  const __filename = fileURLToPath(import.meta.url)
  const __dirname = path.dirname(__filename)

  app.use('/uploads',express.static(path.join(__dirname,'../uploads')))

  app.use("{*dummy}", (req, res) => {
    res.status(404).json({ message: "Url not Found" });
  });
  app.use(globalHandleError);
  app.listen(port, () => {
    console.log("Server is running");
  });
};
