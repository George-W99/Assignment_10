import express from "express";
import { port } from "../config/env.service.js";
import { databaseConnection } from "./database/connect.js";
import { globalHandleError } from "./common/response/error.response.js";
import authApi from "./module/auth/auth.controller.js";

export const bootstarb = () => {
  const app = express();
  app.use(express.json());
  databaseConnection();

  app.use("/auth", authApi);

  app.use("{*dummy}", (req, res) => {
    res.status(404).json({ message: "Url not Found" });
  });
  app.use(globalHandleError);
  app.listen(port, () => {
    console.log("Server is running");
  });
};
