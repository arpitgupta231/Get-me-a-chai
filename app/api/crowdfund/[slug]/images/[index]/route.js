import mongoose from "mongoose";
import Crowdfund from "@/models/Crowdfund";

export async function GET(request, { params }) {
  try {
    const { slug, index } = await params;
    const imageIndex = parseInt(index, 10);

    await mongoose.connect("mongodb://localhost:27017/chai_test_db");

    const crowdfund = await Crowdfund.findOne({ slug }).lean();

    if (!crowdfund || !crowdfund.images || !crowdfund.images[imageIndex]) {
      return new Response("Image not found", { status: 404 });
    }

    const image = crowdfund.images[imageIndex];

    // .lean() returns BSON Binary objects — use .buffer for raw bytes
    let buffer;
    if (image.data.buffer) {
      buffer = Buffer.from(image.data.buffer);
    } else if (Buffer.isBuffer(image.data)) {
      buffer = image.data;
    } else {
      buffer = Buffer.from(image.data);
    }

    return new Response(buffer, {
      headers: {
        "Content-Type": image.contentType || "image/jpeg",
        "Cache-Control": "public, max-age=31536000",
      },
    });
  } catch (error) {
    console.error("Error fetching image:", error);
    return new Response("Failed to fetch image", { status: 500 });
  }
}
