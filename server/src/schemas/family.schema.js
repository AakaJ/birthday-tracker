import mongoose from "mongoose";

const FamilySchema = new mongoose.Schema(
  {
    family_name: {
      type: String,
      required: true,
    },

    members: [{
      firstName: String,
      lastName: String,
      age: String,
      dateOfBirth: String
    }],

    family_admin: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "User",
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
