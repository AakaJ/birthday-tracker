import mongoose from "mongoose";

const MemberSchema = new mongoose.Schema(
    {
        username: {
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

        avatar: {
            type: String,
            default: "https://pfpstack.com/wp-content/uploads/2026/04/tiktok-default-pfp-7.jpg",
            required: true,
        },

        family_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Family",
        },

        bio: {
            type: String,
            required: true,
        }
    },
    {
        timestamps: true,
    }
)

const Member = mongoose.model("Member", MemberSchema);

export default Member;