import mongoose from "mongoose";
const { Schema, model } = mongoose;

const TierSchema = new Schema({
    name: { type: String, required: true, trim: true, maxlength: 40 },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, trim: true, maxlength: 200 },
    benefits: { type: [String], default: [] },
    isActive: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now }
});

const MembershipSchema = new Schema({
    creator: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    },
    title: { type: String, default: "Membership" },
    description: { type: String },
    tiers: { type: [TierSchema], default: [] },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

const Membership = mongoose.models.Membership || model("Membership", MembershipSchema);
export default Membership;