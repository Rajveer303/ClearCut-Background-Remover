import { Webhook } from "svix";
import userModel from "../models/userModel.js";
import transactionModel from "../models/transactionModel.js";
import Razorpay from "razorpay";

// -------------------- Clerk Webhooks --------------------
const clerkWebhooks = async (req, res) => {
  try {
    const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

    await whook.verify(JSON.stringify(req.body), {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    });

    const { data, type } = req.body;

    switch (type) {
      case "user.created": {
        const userData = {
          clerkId: data.id,
          email: data.email_addresses[0].email_address,
          firstName: data.first_name,
          lastName: data.last_name,
          photo: data.image_url,
          creditBalance: 5, // 👈 Default credits on signup
        };
        await userModel.create(userData);
        res.json({});
        break;
      }
      case "user.updated": {
        const userData = {
          email: data.email_addresses[0].email_address,
          firstName: data.first_name,
          lastName: data.last_name,
          photo: data.image_url,
        };
        await userModel.findOneAndUpdate({ clerkId: data.id }, userData);
        res.json({});
        break;
      }
      case "user.deleted": {
        await userModel.findOneAndDelete({ clerkId: data.id });
        res.json({});
        break;
      }
      default:
        res.json({});
        break;
    }
  } catch (error) {
    console.log("Clerk Webhook error :>> ", error.message);
    res.json({ success: false, message: error.message });
  }
};

// -------------------- Get User Credits --------------------
const userCredits = async (req, res) => {
  try {
    const clerkId = req.user.id; // 👈 from middleware
    const userData = await userModel.findOne({ clerkId });

    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, credits: userData.creditBalance || 0 });
  } catch (error) {
    console.log("Error fetching credits :>> ", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// -------------------- Razorpay Init --------------------
const razorpayInstance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// -------------------- Create Payment Order --------------------
const paymentRazorpay = async (req, res) => {
  try {
    const { clerkId, planId } = req.body;
    const userData = await userModel.findOne({ clerkId });

    if (!userData || !planId) {
      return res.json({ success: false, message: "Invalid Credentials" });
    }

    let credits, plan, amount;
    switch (planId) {
      case "Basic":
        plan = "Basic";
        credits = 100;
        amount = 10;
        break;
      case "Advanced":
        plan = "Advanced";
        credits = 500;
        amount = 50;
        break;
      case "Business":
        plan = "Business";
        credits = 5000;
        amount = 250;
        break;
      default:
        return res.json({ success: false, message: "Invalid plan selected" });
    }

    const date = Date.now();
    const transactionData = { clerkId, plan, amount, credits, date };

    const newTransaction = await transactionModel.create(transactionData);

    const options = {
      amount: amount * 100,
      currency: process.env.CURRENCY,
      receipt: newTransaction._id,
    };

    await razorpayInstance.orders.create(options, (error, order) => {
      if (error) {
        return res.json({ success: false, message: error });
      }
      res.json({ success: true, order });
    });
  } catch (error) {
    console.log("Payment error :>> ", error.message);
    res.json({ success: false, message: error.message });
  }
};

// -------------------- Verify Razorpay Payment --------------------
const verifyRazorPay = async (req, res) => {
  try {
    const { rezorpay_order_id } = req.body;

    const orderInfo = await razorpayInstance.orders.fetch(rezorpay_order_id);
    if (orderInfo.status === "paid") {
      const transactionData = await transactionModel.findById(orderInfo.receipt);

      if (transactionData.payment) {
        return res.json({ success: false, message: "Payment already verified" });
      }

      // Add credits
      const userData = await userModel.findOne({ clerkId: transactionData.clerkId });
      const creditBalance = (userData.creditBalance || 0) + transactionData.credits;
      await userModel.findByIdAndUpdate(userData._id, { creditBalance });

      // Mark transaction as paid
      await transactionModel.findByIdAndUpdate(transactionData._id, { payment: true });

      return res.json({ success: true, message: "Credits Added" });
    }

    res.json({ success: false, message: "Payment not completed" });
  } catch (error) {
    console.log("Verify Payment error :>> ", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

export { clerkWebhooks, userCredits, paymentRazorpay, verifyRazorPay };
