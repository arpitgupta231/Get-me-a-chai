import mongoose from "mongoose";

const { Schema, model } = mongoose;

const DonationSchema = new Schema({
    name: { type: String, required: true },
    amount: { type: Number, required: true },
    donor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },
    crowdfund: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Crowdfund",
        required: true
    },
    isAnonymous: { type: Boolean, default: true },
    status: {
        type: String,
        enum: ["pending", "completed", "failed", "refunded"],
        default: "pending"
    },
    createdAt: { type: Date, default: Date.now }
})

const Donation = mongoose.models.Donation || model("Donation", DonationSchema);
export default Donation;