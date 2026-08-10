import mongoose from "mongoose";
const { Schema, model } = mongoose;

const CrowdfundSchema = new Schema({
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    bio: { type: String },
    goalAmount: { type: Number, required: true },
    raisedAmount: { type: Number, default: 0 },
    isLive: { type: Boolean, default: true },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    images: [{
        data: Buffer,
        contentType: String
    }],
    createdAt: { type: Date, default: Date.now },
    endDate: { type: Date, default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) }
})

const Crowdfund = mongoose.models.Crowdfund || model("Crowdfund", CrowdfundSchema);
export default Crowdfund;
