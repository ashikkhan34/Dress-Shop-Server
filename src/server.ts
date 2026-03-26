import dotenv from "dotenv";
import app from "./app.js";
import { DBConnect } from "./config/db.js";
dotenv.config();
import dns from "dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const PORT = process.env.PORT || 5000;

DBConnect();

app.listen(PORT, () => {
  console.log(`server is connected on port: ${PORT}`);
});
