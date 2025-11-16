import "./App.css";
import { useEffect } from "react";
import axios from "axios";

function App() {
  ///loading razorpay script
  const loadScript = (src) => {
    new Promise((resolve) => {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) {
        return resolve(true);
      }

      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };
  ///calling razorpay script
  useEffect(() => {
    loadScript("https://checkout.razorpay.com/v1/checkout.js");
  }, []);

  const handleBuyNow = async () => {
    try {
      const options = { amount: 100 };
      ///creatting order
      const res = await axios.post(
        "http://localhost:3000/api/create-order",
        options
      );
      console.log("createdOrder", res);
      const order = res.data.data;

      ///actually making payment and then veryfiying
      const paymentOblject = new window.Razorpay({
        key: "rzp_test_Rfv46ZpkiT208X",
        order_id: order.id,
        ...order,
        handler: async (response) => {
          const option2 = {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          };

          const veryfyPayemnt = await axios
            .post("http://localhost:3000/api/verify-payment", option2)
            .then((res) => {
              console.log("status", res.status);
              if (res.status) {
                alert("paymet successfull!");
              } else {
                alert("payment un-successfull");
              }
            })
            .catch((error) =>
              console.log("payment verification failed", error)
            );
        },
      });
      paymentOblject.open();
    } catch (error) {
      console.log("handleBuyNow error", error);
    }
  };

  return (
    <>
      <div>
        <button onClick={handleBuyNow}>Buy now</button>
      </div>
    </>
  );
}

export default App;
