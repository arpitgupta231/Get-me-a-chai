import { getServerSession } from "next-auth";
import { authoptions } from "@/app/api/auth/[...nextauth]/route";
import mongoose from "mongoose";
import User from "@/models/User";
import Crowdfund from "@/models/Crowdfund";
import Donation from "@/models/Donation";
import { NextResponse } from "next/server";

export async function POST(request, { params }) {
  try {
    const { slug } = await params;

    if (!slug) {
      return NextResponse.json(
        { error: "Missing campaign slug." },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { name, amount } = body;

    // Validate required fields
    if (!name || !amount) {
      return NextResponse.json(
        { error: "Name and amount are required." },
        { status: 400 }
      );
    }

    const parsedAmount = Number(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return NextResponse.json(
        { error: "Amount must be a positive number." },
        { status: 400 }
      );
    }

    await mongoose.connect("mongodb://localhost:27017/chai_test_db");

    // Find the crowdfund campaign
    const crowdfund = await Crowdfund.findOne({ slug });
    if (!crowdfund) {
      return NextResponse.json(
        { error: "Campaign not found." },
        { status: 404 }
      );
    }

    if (!crowdfund.isLive) {
      return NextResponse.json(
        { error: "This campaign is no longer accepting donations." },
        { status: 403 }
      );
    }

    // Check if the donor is a logged-in user
    let donor = null;
    let isAnonymous = true;

    const session = await getServerSession(authoptions);
    if (session) {
      const user = await User.findOne({ username: session.user.name });
      if (user) {
        donor = user._id;
        isAnonymous = false;
      }
    }

    // Create the donation
    const donation = await Donation.create({
      name,
      amount: parsedAmount,
      crowdfund: crowdfund._id,
      donor,
      isAnonymous,
      status: "completed",
    });

    // Atomically increment raisedAmount
    await Crowdfund.findByIdAndUpdate(crowdfund._id, {
      $inc: { raisedAmount: parsedAmount },
    });

    return NextResponse.json(
      {
        success: true,
        donation: {
          name: donation.name,
          amount: donation.amount,
          createdAt: donation.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error processing donation:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process donation." },
      { status: 500 }
    );
  }
}
