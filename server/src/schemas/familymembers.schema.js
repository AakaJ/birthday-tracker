import mongoose from "mongoose";

const familyMemberSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: true,
        },

        lastName: {
            type: String,
            required: true,
        },

        dateOfBirth: {
            type: Date,
            required: true,
        },

        family: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Family",
            required: true,
        },

        image: {
            type: String,
        },

        email: {
            type: String,
        },

        phone_number: {
            type: String,
        }
    },
    {
        timestamps: true,
    }
)

const Member = mongoose.model("FamilyMember", familyMemberSchema);

export default Member;