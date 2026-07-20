import mongoose from "mongoose";

const SubFamilySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    origin: String,

    parentId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null
    },
  }
);

const FamilySchema = new mongoose.Schema(
  {
    family_name: {
      type: String,
      required: true,
    },

    members: [{
      name: String,
      birthday: Date,
      email: String,
      subFamilyId: { type: mongoose.Schema.Types.ObjectId, default: null }
    }],

    family_admin: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "User",
    },

    sub_family: { type: [SubFamilySchema], default: [] },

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
