import { getServerSession } from "next-auth";
import { authoptions } from "@/app/api/auth/[...nextauth]/route";
import mongoose from "mongoose";
import User from "@/models/User";
import Crowdfund from "@/models/Crowdfund";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const session = await getServerSession(authoptions);
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in." },
        { status: 401 }
      );
    }

    // Connect to DB
    await mongoose.connect("mongodb://localhost:27017/chai_test_db");

    // Look up the authenticated user
    const user = await User.findOne({ username: session.user.name });
    if (!user) {
      return NextResponse.json(
        { error: "User not found." },
        { status: 404 }
      );
    }

    const body = await request.json();
    const { slug, title, bio, goalAmount, endDate, images } = body;

    // Validate required fields
    if (!slug || !title || !goalAmount) {
      return NextResponse.json(
        { error: "Missing required fields: slug, title, and goalAmount are required." },
        { status: 400 }
      );
    }

    // Check for duplicate slug
    const existing = await Crowdfund.findOne({ slug });
    if (existing) {
      return NextResponse.json(
        { error: "A campaign with this URL already exists. Try a different title." },
        { status: 409 }
      );
    }

    // Build the crowdfund document matching the schema
    const crowdfundData = {
      slug,
      title,
      bio: bio || "",
      goalAmount: Number(goalAmount),
      raisedAmount: 0,
      isLive: true,
      owner: user._id,
      createdAt: new Date(),
    };

    // Add endDate if provided, otherwise schema default (30 days) applies
    if (endDate) {
      crowdfundData.endDate = new Date(endDate);
    }

    // Process images — expect base64 data URIs from the client
    if (images && images.length > 0) {
      crowdfundData.images = images.map((img) => {
        // img.src is a data URI like "data:image/png;base64,iVBOR..."
        const matches = img.src.match(/^data:(.+);base64,(.+)$/);
        if (matches) {
          return {
            data: Buffer.from(matches[2], "base64"),
            contentType: matches[1],
          };
        }
        return null;
      }).filter(Boolean);
    }

    const crowdfund = await Crowdfund.create(crowdfundData);

    return NextResponse.json(
      { success: true, slug: crowdfund.slug, id: crowdfund._id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating crowdfund:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create campaign." },
      { status: 500 }
    );
  }
}
