import nodemailer from "nodemailer"
import { google_email, google_pass } from "../../../config/env.service.js"

const transportor = nodemailer.createTransport({
    service: "gmail",
    auth:{
        user: google_email,
        pass: google_pass
    }
})

export const sendEmail = async ({to,subject,html})=>{
    const info = await transportor.sendMail({
        to:to,
        subject:subject ,
        from:`George <${google_email}>`,
        html:html
    })
}