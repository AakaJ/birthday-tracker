import mongoose from "mongoose";

const SubFamilySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        parent_family: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Family",
            required: true,
        },
        origin: {
            type: String,
            required: true,
        },
        members: {
            type: [mongoose.Schema.Types.ObjectId],
            ref: "Member",
            default: [],
        },
    }
)

const SubFamily = mongoose.model("SubFamily", SubFamilySchema);

export default SubFamily;