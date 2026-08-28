import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { bufferContentType, toBuffer } from "@/lib/images";

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getInitials(username) {
  return username
    .split(/[-_\s.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase() || "GC";
}

function getHue(username) {
  let hash = 0;

  for (let index = 0; index < username.length; index += 1) {
    hash = username.charCodeAt(index) + ((hash << 5) - hash);
  }

  return Math.abs(hash) % 360;
}

export async function GET(_request, { params }) {
  const { username } = await params;
  await connectDB();

  const user = await User.findOne({ username }).select("username pfp").lean();

  const contentType = bufferContentType(toBuffer(user?.pfp));

  if (contentType) {
    return new Response(toBuffer(user.pfp), {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, no-cache, must-revalidate",
      },
    });
  }

  const safeUsername = escapeXml(user?.username || username || "creator");
  const initials = escapeXml(getInitials(safeUsername));
  const hue = getHue(safeUsername);

  const svg = `
    <svg width="240" height="240" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="240" rx="52" fill="hsl(${hue}, 80%, 18%)"/>
      <circle cx="48" cy="42" r="72" fill="hsl(${(hue + 42) % 360}, 85%, 48%)" opacity="0.34"/>
      <circle cx="214" cy="214" r="102" fill="hsl(${(hue + 156) % 360}, 90%, 55%)" opacity="0.28"/>
      <rect x="24" y="24" width="192" height="192" rx="42" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
      <text x="120" y="138" text-anchor="middle" fill="white" font-family="Arial, Helvetica, sans-serif" font-size="72" font-weight="800" letter-spacing="2">${initials}</text>
      <text x="120" y="170" text-anchor="middle" fill="rgba(255,255,255,0.56)" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="700">@${safeUsername}</text>
    </svg>
  `;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400",
    },
  });
}