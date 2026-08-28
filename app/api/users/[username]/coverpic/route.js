import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { bufferContentType, toBuffer } from "@/lib/images";

export async function GET(request, { params }) {
  const { username } = await params;
  await connectDB();

  const user = await User.findOne({ username }).select("coverpic").lean();

  const coverpic = toBuffer(user?.coverpic);
  const contentType = bufferContentType(coverpic);

  if (contentType) {
    return new Response(coverpic, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  return NextResponse.redirect(new URL("/crowdfund-default-bg.png", request.url));
}