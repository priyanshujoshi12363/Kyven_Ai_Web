import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Subscriber from "@/models/subscriber";
import admin from "@/lib/firebase-admin";

export async function POST() {
  try {
    await connectDB();

    const subscribers = await Subscriber.find({});
    const tokens = subscribers.map((sub: any) => sub.token);

    if (tokens.length === 0) {
      return NextResponse.json({
        message: "No subscribers found",
      });
    }

    const response = await admin.messaging().sendEachForMulticast({
      tokens,
      notification: {
        title: "Kyven is Live 🚀",
        body: "Pre-orders are now open. Tap to explore!",
      },
    });

    return NextResponse.json({
      success: true,
      successCount: response.successCount,
      failureCount: response.failureCount,
    });

  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}