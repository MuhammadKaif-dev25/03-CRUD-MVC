import cors from "cors";
import express from "express"
import dotenv from "dotenv"
import {connectDB} from "./Utils/DB.js";
import dns from "node:dns/promises";
import ProductRouter from "./Routes/product.js"

dns.setServers(["1.1.1.1","8.8.8.8"])

dotenv.config();

connectDB();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/products",ProductRouter)

app.listen(5050, ()=>{
    console.log("Server is running on port 5050")
});
