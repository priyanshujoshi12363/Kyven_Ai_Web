import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import subscriber from "@/models/subscriber";
export async function POST(req: Request) {
  await connectDB();

  const { token } = await req.json();

  if (!token) {
    return NextResponse.json(
      { error: "Token missing" },
      { status: 400 }
    );
  }

  await subscriber.updateOne(
    { token },
    { token },
    { upsert: true }
  );

  return NextResponse.json({ success: true });
}