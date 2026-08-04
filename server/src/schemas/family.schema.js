import mongoose from "mongoose";

const FamilySchema = new mongoose.Schema(
  {
    family_name: {
      type: String,
      required: true,
    },

    members: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "Member",
    },

    family_admin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    sub_family: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "SubFamily",
      default: [],
    },

    origin: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Family = mongoose.model("Family", FamilySchema);

export default Family;
