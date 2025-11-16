import { MailtrapClient } from "mailtrap";
import dotenv from "dotenv"

dotenv.config()

const TOKEN = process.env.MAIL_TRAP

export const mailTrapClient = new MailtrapClient({ 
    token: TOKEN,
  });

export const sender = {
  email: "hello@bananaz.space",
  name: "Authentication"
};
