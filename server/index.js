import express from "express";
import cors from "cors";
import "dotenv/config";
import payemtRoute from "./routers/payment.router.js";

const app = express();
const port = process.env.PORT;

//middlewares
app.use(express.json());
app.use(cors());
//custome middlewares

//routes
app.use("/api", payemtRoute);
app.get("/", (req, res) => {
  res.status(200).json({ message: "welcome to server" });
});

//starting server
app.listen(port, () => {
  console.log(`server started on http://localhost:${port}/api/create`);
});
