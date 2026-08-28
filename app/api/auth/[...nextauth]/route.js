import NextAuth from "next-auth";
import AppleProvider from "next-auth/providers/apple";
import CredentialsProvider from "next-auth/providers/credentials";
import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import bcrypt from "bcrypt";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { fetchImageBuffer } from "@/lib/images";

const SALT_ROUNDS = 10;

function buildUsername(value) {
  return value
    .toLowerCase()
    .replace(/@.*$/, "")
    .replace(/[^a-z0-9_-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 28) || `chai-${Date.now()}`;
}

async function getUniqueUsername(seed) {
  const base = buildUsername(seed);
  let username = base;
  let suffix = 1;

  while (await User.exists({ username })) {
    username = `${base}-${suffix}`;
    suffix += 1;
  }

  return username;
}

async function upsertOAuthUser({ email, name, image, provider }) {
  if (!email) return null;

  await connectDB();

  const normalizedEmail = email.toLowerCase();
  const existingUser = await User.findOne({ email: normalizedEmail });

  if (existingUser) {
    if (image && !existingUser.pfp) {
      const pfpBuffer = await fetchImageBuffer(image);
      if (pfpBuffer) existingUser.pfp = pfpBuffer;
    }
    if (name && !existingUser.name) existingUser.name = name;
    if (provider && existingUser.provider !== provider) existingUser.provider = provider;
    await existingUser.save();
    return existingUser;
  }

  return User.create({
    email: normalizedEmail,
    username: await getUniqueUsername(normalizedEmail),
    name,
    pfp: image ? await fetchImageBuffer(image) : undefined,
    provider,
  });
}

const providers = [
  CredentialsProvider({
    name: "Email and password",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" },
      mode: { label: "Mode", type: "text" },
      firstName: { label: "First name", type: "text" },
      lastName: { label: "Last name", type: "text" },
      phoneNumber: { label: "Phone number", type: "text" },
    },
    async authorize(credentials) {
      const email = credentials?.email?.trim().toLowerCase();
      const password = credentials?.password;
      const mode = credentials?.mode || "signin";

      if (!email || !password) return null;

      await connectDB();

      const existingUser = await User.findOne({ email });

      if (mode === "signup") {
        if (existingUser?.password) {
          throw new Error("An account with this email already exists.");
        }

        const displayName = [credentials?.firstName, credentials?.lastName]
          .filter(Boolean)
          .join(" ")
          .trim();

        const user = existingUser || new User({
          email,
          username: await getUniqueUsername(email),
          provider: "credentials",
        });

        user.name = displayName || user.name;
        user.phoneNumber = credentials?.phoneNumber || user.phoneNumber;
        user.password = await bcrypt.hash(password, SALT_ROUNDS);
        user.provider = "credentials";
        await user.save();

return {
          id: user._id.toString(),
          email: user.email,
          name: user.username,
          image: `/api/users/${encodeURIComponent(user.username)}/avatar`,
        };
      }

      if (!existingUser) {
        throw new Error("No account found with this email. Please sign up first.");
      }

      if (!existingUser.password) {
        throw new Error("This account does not have a password yet. Use Sign up to add one, or continue with OAuth.");
      }

      const isValid = await bcrypt.compare(password, existingUser.password);
      if (!isValid) {
        throw new Error("Incorrect password.");
      }

      return {
        id: existingUser._id.toString(),
        email: existingUser.email,
        name: existingUser.username,
        image: `/api/users/${encodeURIComponent(existingUser.username)}/avatar`,
      };
    },
  }),
];

if (process.env.GITHUB_ID && process.env.GITHUB_SECRET) {
  providers.push(
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    })
  );
}

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  );
}

if (process.env.APPLE_ID && process.env.APPLE_SECRET) {
  providers.push(
    AppleProvider({
      clientId: process.env.APPLE_ID,
      clientSecret: process.env.APPLE_SECRET,
    })
  );
}

export const authOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  providers,
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider && account.provider !== "credentials") {
        const dbUser = await upsertOAuthUser({
          email: user.email,
          name: user.name,
          image: user.image,
          provider: account.provider,
        });

        if (!dbUser) return false;

        user.id = dbUser._id.toString();
        user.name = dbUser.username;
        user.image = `/api/users/${encodeURIComponent(dbUser.username)}/avatar`;
      }

      return true;
    },
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.username = user.name;
        token.picture = user.image || token.picture;
      }

      if (trigger === "update") {
        if (session?.user?.name) token.username = session.user.name;
        if (session?.user?.image) token.picture = session.user.image;
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.name = token.username || session.user.name;
        session.user.image = token.picture || session.user.image;
      }

      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
};

export const authoptions = authOptions;

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
