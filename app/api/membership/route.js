import { getServerSession } from "next-auth";
import { authoptions } from "@/app/api/auth/[...nextauth]/route";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import Membership from "@/models/Membership";
import { NextResponse } from "next/server";

const MAX_TIERS = 8;
const MAX_BENEFITS = 10;

function serializeMembership(membership) {
  if (!membership) return null;
  return {
    title: membership.title,
    description: membership.description || "",
    tiers: (membership.tiers || []).map((tier) => ({
      id: tier._id ? tier._id.toString() : "",
      name: tier.name,
      price: tier.price,
      description: tier.description || "",
      benefits: tier.benefits || [],
      isActive: tier.isActive !== false,
    })),
  };
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const creator = searchParams.get("creator");

    if (!creator) {
      return NextResponse.json(
        { error: "Missing 'creator' query parameter." },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findOne({ username: creator }).select("username name").lean();
    if (!user) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    const membership = await Membership.findOne({ creator: user._id }).lean();

    return NextResponse.json({
      membership: serializeMembership(membership),
    });
  } catch (error) {
    console.error("Error fetching membership:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch membership." },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    const session = await getServerSession(authoptions);
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in." },
        { status: 401 }
      );
    }

    const body = await request.json();

    await connectDB();

    const user = await User.findById(session.user.id);
    if (!user) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    const title = typeof body.title === "string" ? body.title.trim().slice(0, 60) : "Membership";
    const description = typeof body.description === "string" ? body.description.trim().slice(0, 300) : "";

    const errors = [];
    const tiers = (Array.isArray(body.tiers) ? body.tiers : []).slice(0, MAX_TIERS).map((tier) => {
      const name = typeof tier.name === "string" ? tier.name.trim().slice(0, 40) : "";
      const priceRaw = typeof tier.price === "number" ? tier.price : String(tier.price ?? "").trim();
      const price = Number(priceRaw);
      const tierDescription = typeof tier.description === "string" ? tier.description.trim().slice(0, 200) : "";
      const benefits = Array.isArray(tier.benefits)
        ? tier.benefits.map((b) => String(b).trim().slice(0, 120)).filter(Boolean).slice(0, MAX_BENEFITS)
        : [];

      if (!name) {
        errors.push("Every tier needs a name.");
        return null;
      }

      if (!priceRaw || Number.isNaN(price) || price < 0) {
        errors.push(`Tier "${name}" needs a valid price.`);
        return null;
      }

      return { name, price, description: tierDescription, benefits, isActive: tier.isActive !== false };
    }).filter(Boolean);

    if (errors.length > 0) {
      return NextResponse.json({ error: errors[0], errors }, { status: 400 });
    }

    if (tiers.length === 0) {
      return NextResponse.json(
        { error: "Add at least one tier." },
        { status: 400 }
      );
    }

    const membership = await Membership.findOneAndUpdate(
      { creator: user._id },
      { $set: { title, description, tiers, updatedAt: new Date() } },
      { new: true, upsert: true }
    );

    return NextResponse.json({
      success: true,
      membership: serializeMembership(membership),
    });
  } catch (error) {
    console.error("Error updating membership:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update membership." },
      { status: 500 }
    );
  }
}