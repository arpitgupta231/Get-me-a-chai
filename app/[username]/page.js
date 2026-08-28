import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { authoptions } from "@/app/api/auth/[...nextauth]/route";
import ProfileClient from "./ProfileClient";
import { connectDB } from "@/lib/db";
import Crowdfund from "@/models/Crowdfund";
import User from "@/models/User";
import Membership from "@/models/Membership";

function serializeUser(user) {
  return {
    id: user._id.toString(),
    email: user.email,
    username: user.username,
    name: user.name || "",
    bio: user.bio || "",
    instagram: user.instagram || "",
    youtube: user.youtube || "",
    provider: user.provider || "",
    createdAt: user.createdAt?.toISOString() || "",
  };
}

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

function serializeCampaign(campaign) {
  return {
    id: campaign._id.toString(),
    slug: campaign.slug,
    title: campaign.title,
    bio: campaign.bio || "",
    goalAmount: campaign.goalAmount || 0,
    raisedAmount: campaign.raisedAmount || 0,
    isLive: Boolean(campaign.isLive),
    endDate: campaign.endDate?.toISOString() || "",
    createdAt: campaign.createdAt?.toISOString() || "",
  };
}

export default async function Username({ params }) {
  const { username } = await params;

  const session = await getServerSession(authoptions);

  await connectDB();

  const user = await User.findOne({ username }).lean();

  if (!user) {
    notFound();
  }

  const campaigns = await Crowdfund.find({ owner: user._id })
    .sort({ createdAt: -1 })
    .select("slug title bio goalAmount raisedAmount isLive endDate createdAt")
    .lean();

  const membership = await Membership.findOne({ creator: user._id }).lean();

  const isOwner = Boolean(
    session?.user?.id && String(session.user.id) === String(user._id)
  );

  return (
    <ProfileClient
      user={serializeUser(user)}
      campaigns={campaigns.map(serializeCampaign)}
      membership={serializeMembership(membership)}
      isOwner={isOwner}
    />
  );
}