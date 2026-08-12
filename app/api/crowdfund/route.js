import { getServerSession } from "next-auth";
import { authoptions } from "@/app/api/auth/[...nextauth]/route";
import mongoose from "mongoose";
import User from "@/models/User";
import Crowdfund from "@/models/Crowdfund";
import Donation from "@/models/Donation";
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

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug");

    if (!slug) {
      return NextResponse.json(
        { error: "Missing 'slug' query parameter." },
        { status: 400 }
      );
    }

    await mongoose.connect("mongodb://localhost:27017/chai_test_db");

    const crowdfund = await Crowdfund.findOne({ slug }).populate("owner", "username name pfp").lean();

    if (!crowdfund) {
      return NextResponse.json(
        { error: "Campaign not found." },
        { status: 404 }
      );
    }

    // Convert Buffer images to base64 data URIs for the client
    const images = (crowdfund.images || []).map((img) => {
      if (img.data && img.contentType) {
        const base64 = Buffer.from(img.data).toString("base64");
        return { src: `data:${img.contentType};base64,${base64}` };
      }
      return null;
    }).filter(Boolean);

    // Fetch recent donations for this crowdfund
    const donations = await Donation.find(
      { crowdfund: crowdfund._id, status: "completed" }
    )
      .sort({ createdAt: -1 })
      .limit(7)
      .select("name amount createdAt")
      .lean();

    return NextResponse.json({
      title: crowdfund.title,
      bio: crowdfund.bio,
      goalAmount: crowdfund.goalAmount,
      raisedAmount: crowdfund.raisedAmount,
      isLive: crowdfund.isLive,
      endDate: crowdfund.endDate,
      createdAt: crowdfund.createdAt,
      owner: crowdfund.owner,
      images,
      donations,
    });
  } catch (error) {
    console.error("Error fetching crowdfund:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch campaign." },
      { status: 500 }
    );
  }
}
