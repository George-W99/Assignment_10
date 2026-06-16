import bcrypt from "bcrypt";
import { salt } from "../../../../config/env.service.js";

export const hashData = async (data) => {
  let encrypted = await bcrypt.hash(data, +salt);
  return encrypted;
};

export const verifyData = async (txt, hashData) => {
  let isValid = await bcrypt.compare(txt, hashData);
  return isValid;
};
