import crypto from "crypto";
import createRazorpayInstance from "../razorconfig/configRazor.js";

const razorpayInstance = createRazorpayInstance();

export const createOrder = async (req, res) => {
  try {
    const { amount } = req.body;
    const options = {
      amount: amount * 100, //coveting into paise (the standar unit)
      currency: "INR",
      receipt: "receipt_order_1",
    };

    //creating order
    const createdOrder = await razorpayInstance.orders.create(options);
    console.log("created oreder", createdOrder);
    return res.status(200).json({
      message: "oreder created successfully",
      success: true,
      data: createdOrder,
    });
  } catch (error) {
    console.log("oreder creation error", error);
    return res.status(500).json({
      message: error.message || "oreder creation error",
      success: false,
    });
  }
  //   res.status(200).json({ message: "welcome create oreder route" ,});
};

///////////verifiying payment//////////////
export const veryfyPayemnt = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body;
  console.log(
    "payload",
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature
  );

  ///creating hmac object
  const secret = process.env.RAZOR_SECRET;
  const hmac = crypto.createHmac("sha256", secret);
  hmac.update(razorpay_order_id + "|" + razorpay_payment_id);
  const generatedSignature = hmac.digest("hex");

  // console.log("generatedSignaturet", generatedSignature);

  try {
    if (generatedSignature === razorpay_signature) {
      console.log("Payment verification successful");
      return res.status(200).json({
        status: "ok",
        success: true,
        message: "payment veryfied!",
      });
    } else {
      return res.status(500).json({
        message: "Payment verification UnScuccessfull",
        success: false,
      });
    }
  } catch (error) {
    console.log("payment verifying error", error);
    return res.status(500).json({
      message: error.message || "oreder verification error",
      success: false,
    });
  }
};
