import { notFound } from "next/navigation";
import ProfileClient from "./ProfileClient";
import { connectDB } from "@/lib/db";
import Crowdfund from "@/models/Crowdfund";
import User from "@/models/User";

function serializeUser(user) {
  return {
    id: user._id.toString(),
    email: user.email,
    username: user.username,
    name: user.name || "",
    bio: user.bio || "",
    pfp: user.pfp || "",
    coverpic: user.coverpic || "",
    instagram: user.instagram || "",
    youtube: user.youtube || "",
    provider: user.provider || "",
    createdAt: user.createdAt?.toISOString() || "",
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

  await connectDB();

  const user = await User.findOne({ username }).lean();

  if (!user) {
    notFound();
  }

  const campaigns = await Crowdfund.find({ owner: user._id })
    .sort({ createdAt: -1 })
    .select("slug title bio goalAmount raisedAmount isLive endDate createdAt")
    .lean();

  return (
    <ProfileClient
      user={serializeUser(user)}
      campaigns={campaigns.map(serializeCampaign)}
    />
  );
}
