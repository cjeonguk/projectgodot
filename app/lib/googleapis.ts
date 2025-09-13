import { google } from "googleapis";
import { client_email, private_key } from "../../credentials.json";

const auth = new google.auth.JWT({
  email: client_email,
  key: private_key,
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

const sheets = google.sheets({ version: "v4", auth });

export { sheets };
