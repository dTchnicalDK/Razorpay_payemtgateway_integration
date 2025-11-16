import express from "express";
import {
  createOrder,
  veryfyPayemnt,
} from "../contorollers/payment.controllers.js";
const payemtRoute = express.Router();

payemtRoute.post("/create-order", createOrder);
payemtRoute.post("/verify-payment", veryfyPayemnt);

export default payemtRoute;
