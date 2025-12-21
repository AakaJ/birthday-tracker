import mongoose from "mongoose";

const FamilySchema = new mongoose.Schema(
    {
        family_name: {
            type: String,
            required: true,
        },

        members: {
            type: [mongoose.Schema.Types.ObjectId],
            ref: "FamilyMember",
            default: null
        },

        family_admin: {
            type: [mongoose.Schema.Types.ObjectId],
            ref: "User",
        },

        origin: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true,
    }   
)

const Family = mongoose.model("Family", FamilySchema);

export default Family;