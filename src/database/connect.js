import mongoose from "mongoose";
import { databaseUrl } from "../../config/env.service.js";

export const databaseConnection = () => {
  mongoose
    .connect(databaseUrl)
    .then(() => {
      console.log("Database connected");
    })
    .catch((err) => {
      console.log(err);
    });
};
