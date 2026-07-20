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
        },

        avatarUrl: {
            type: String,
            default: "https://pfpstack.com/wp-content/uploads/2026/04/tiktok-default-pfp-7.jpg",
            required: true,
        },
    }
)