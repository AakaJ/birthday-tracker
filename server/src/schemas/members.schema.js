import mongoose from "mongoose";

const MemberSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
        },

        birthday: {
            type: Date,
            required: true,
        },

        avatarUrl: {
            type: String,
            default: "https://pfpstack.com/wp-content/uploads/2026/04/tiktok-default-pfp-7.jpg",
            required: true,
        },

        familyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Family",
        },

        bio: {
            type: String,
            required: true,
        }
    }
)

const Member = mongoose.model("Member", MemberSchema);

export default Member;