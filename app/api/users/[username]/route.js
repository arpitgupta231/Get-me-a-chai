import { getServerSession } from "next-auth";
import { authoptions } from "@/app/api/auth/[...nextauth]/route";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";

const USERNAME_RE = /^[a-z0-9_-]+$/;
const MAX_NAME = 60;
const MAX_BIO = 512;
const MAX_LINK = 200;
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const IMAGE_RE = /^data:image\/(png|jpe?g|gif|webp|avif);base64,(.+)$/;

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

function decodeDataUri(dataUri) {
  if (typeof dataUri !== "string") return null;
  const match = dataUri.match(IMAGE_RE);
  if (!match) return { error: "Invalid image. Use a PNG, JPEG, GIF, WEBP or AVIF file." };
  const buf = Buffer.from(match[2], "base64");
  if (buf.length > MAX_IMAGE_BYTES) return { error: "Image must be under 2MB." };
  return { image: buf };
}

export async function PUT(request, { params }) {
  try {
    const session = await getServerSession(authoptions);
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in." },
        { status: 401 }
      );
    }

    const { username } = await params;
    const body = await request.json();

    await connectDB();

    const user = await User.findOne({ username });
    if (!user) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    if (!session.user?.id || String(session.user.id) !== String(user._id)) {
      return NextResponse.json(
        { error: "You can only edit your own profile." },
        { status: 403 }
      );
    }

    const updates = {};
    const errors = {};

    const nextUsername = typeof body.username === "string" ? body.username.trim() : "";
    if (nextUsername && nextUsername !== user.username) {
      if (nextUsername.length < 3 || nextUsername.length > 28 || !USERNAME_RE.test(nextUsername)) {
        errors.username = "Username must be 3-28 characters and only contain lowercase letters, numbers, - or _.";
      } else {
        const taken = await User.exists({ username: nextUsername, _id: { $ne: user._id } });
        if (taken) {
          errors.username = "That username is already taken.";
        } else {
          updates.username = nextUsername;
        }
      }
    }

    if (typeof body.name === "string") updates.name = body.name.trim().slice(0, MAX_NAME);
    if (typeof body.bio === "string") updates.bio = body.bio.trim().slice(0, MAX_BIO);
    if (typeof body.instagram === "string") updates.instagram = body.instagram.trim().slice(0, MAX_LINK);
    if (typeof body.youtube === "string") updates.youtube = body.youtube.trim().slice(0, MAX_LINK);

    for (const key of ["pfp", "coverpic"]) {
      if (body[key] && body[key].dataUri) {
        const result = decodeDataUri(body[key].dataUri);
        if (!result) {
          errors[key] = "Invalid image upload.";
        } else if (result.error) {
          errors[key] = result.error;
        } else {
          updates[key] = result.image;
        }
      }
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ errors }, { status: 400 });
    }

    if (Object.keys(updates).length > 0) {
      Object.assign(user, updates);
      await user.save();
    }

    return NextResponse.json({ success: true, user: serializeUser(user) });
  } catch (error) {
    console.error("Error updating profile:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update profile." },
      { status: 500 }
    );
  }
}