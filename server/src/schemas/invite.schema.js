import mongoose from "mongoose";

const InviteSchema = new mongoose.Schema(
    {
        token: {
            type: String,
            required: true,
            unique: true,
            index: true,
        },
        familyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Family",
            required: true,
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        createdAt: {
            type: Date,
            default: Date.now,
        },
        expiresAt: {
            type: Date,
            required: true,
            index: true,
        },
        used: {
            type: Boolean,
            default: false,
            index: true,
        },
        usedBy: String,
        usedAt: Date
    }
)

InviteSchema.index({ expiresAt: 1, used: 1 });

const Invite = mongoose.model("Invite", InviteSchema);

export default Invite;