import mongoose from "mongoose";

const AuthCodeSchema = new mongoose.Schema(
    {
        memberId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Member",
            required: true,
        },
        codeHash: {
            type: String,
            required: true,
        },
        expiresAt: {
            type: Date,
            required: true,
        },
        used: {
            type: Boolean,
            default: false,
        }
    },
    {
        timestamps: true,
    }
)

const AuthCode = mongoose.model("AuthCode", AuthCodeSchema);

export default AuthCode;