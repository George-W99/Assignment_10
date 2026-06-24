import { server_url } from "../../../config/env.service.js";
import { hashData, verifyData } from "../../common/middleware/security/encrypt.js";
import { BadRequestError, errorConflit } from "../../common/response/error.response.js";
import { SuccessResponse } from "../../common/response/success.response.js";
import { UserModel } from "../../database/model/user.model.js";


export const updateProfile = async(req,res)=>{
    let {name,password,uniqueAccName,newPassword} = req.body 
    let file = req.file
    let userData = await UserModel.findById(req.user);
    if (!userData) {
      return errorNotFound({ message: "User Not Found" });
    }
    let newHashPass = ''
    if(password){
      let comparePass = await verifyData(password,userData.password)
      if(comparePass){
        newHashPass = await hashData(newPassword)
      } else{
        BadRequestError({message:"Invalid Password"})
      }

    }
    let existUniqueName = await UserModel.findOne({uniqueAccName})
    if(existUniqueName){
      errorConflit({message:"User Already Exist"})
    }
    let imageField = ''
    if(file){
      imageField =`${server_url}/${file.path}`
    }

    let updateUser = await UserModel.findByIdAndUpdate(req.user,{name,password:newHashPass,uniqueAccName,coverImages:imageField},{new:true})

    return SuccessResponse({
      res,
      message: "User Updated ",
      status: 201,
      data: updateUser,
    });
}

export const GetUserData = async (req, res) => {
  let userData = await UserModel.findById(req.user);
  if (!userData) {
    return errorNotFound({ message: "User Not Found" });
  }
  return SuccessResponse({ res, message: "User Data", data: userData });
};
