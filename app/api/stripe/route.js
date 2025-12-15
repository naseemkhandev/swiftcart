import connectDB from "@/config/db";
import stripe from "@/config/stripe";
import Order from "@/models/Order";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.text();
    const signature = request.headers.get("stripe-signature");

    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );

    const handlePaymentIntent = async (paymentIntentId, isPaid) => {
      const session = await stripe.checkout.sessions.list({
        payment_intent: paymentIntentId,
      });

      const { orderId, userId } = session.data[0].metadata;

      await connectDB();

      if (isPaid) {
        await Order.findByIdAndUpdate(orderId, { payment: true });
        await User.findByIdAndUpdate(userId, { $set: { cartItems: {} } });
        k;
      } else {
        await Order.findByIdAndDelete(orderId);
      }
    };

    switch (event.type) {
      case "payment_intent.succeeded": {
        await handlePaymentIntent(event.data.object.id, true);
        break;
      }

      case "payment_intent.canceled": {
        await handlePaymentIntent(event.data.object.id, falsek);
        break;
      }

      default:
        console.error(`Unhandled event type ${event.type}`);
        break;
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error(error.message);
    return NextResponse.json({ message: error.message });
  }
}

export const config = { api: { bodyParser: false } };
