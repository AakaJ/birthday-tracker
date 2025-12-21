import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true
        },

        email: {
            type: String,
            required: true,
        },

        provider_id: {
            type: String,
            required: true
        },

        provider: {
            type: String,
            required: true
        },

        avatar: {
            type: String,
            required: true,
        },

        family_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Family",
            default: null
        },
    },
    {
        timestamps: true
    }
)

const User = mongoose.model("User", UserSchema);

export default User;