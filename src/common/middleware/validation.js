import joi from "joi";
import { BadRequestError } from "../response/error.response.js";

export const valdation = (schema) => {
  return (req, res, next) => {
    let { value, error } = schema.validate(req.body, { abortEarly: false });
    console.log(value, error);
    if (error) {
      BadRequestError({ message: "Validation Error", extra: error });
    }
    next();
  };
};
