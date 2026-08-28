import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authoptions } from "@/app/api/auth/[...nextauth]/route";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import EditProfileClient from "./EditProfileClient";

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

export default async function EditProfile({ params }) {
  const { username } = await params;

  const session = await getServerSession(authoptions);
  if (!session) {
    redirect(`/login?callbackUrl=${encodeURIComponent(`/${username}/edit`)}`);
  }

  await connectDB();

  const user = await User.findOne({ username }).lean();

  if (!user) {
    notFound();
  }

  if (!session.user?.id || String(session.user.id) !== String(user._id)) {
    redirect(`/${username}`);
  }

  return (
    <EditProfileClient
      user={serializeUser(user)}
      currentUsername={username}
    />
  );
}