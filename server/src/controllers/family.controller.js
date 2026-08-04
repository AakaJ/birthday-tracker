import User from "../schemas/user.schema.js";
import Family from "../schemas/family.schema.js";
import Member from "../schemas/members.schema.js";
import SubFamily from "../schemas/subFamily.schema.js";

export const getFamily = async (req, res) => {
  try {
    if (req.isAuthenticated()) {
      const family = await Family.findById(req.user.family_id).lean().populate("members", "username birthday")

      if (!family) {
        return res.status(404).json({ message: "No family found" });
      }

      const buildFamilyTree = (subFamilies, members, parentId = null) => {
        return subFamilies
          .filter((sf) => String(sf.parentId) === String(parentId))
          .map((sf) => ({
            _id: sf._id,
            name: sf.name,
            origin: sf.origin,

            members: members.filter(
              (m) => String(m.subFamilyId) === String(sf._id),
            ),

            sub_family: buildFamilyTree(subFamilies, members, sf._id),
          }));
      };

      const response = {
        _id: family._id,
        family_name: family.family_name,
        origin: family.origin,
        family_admin: family.family_admin,
        members: family.members,
        sub_family: buildFamilyTree(family.sub_family, family.members),
      };

      res.json({
        family: response,
      });
    } else {
      res.status(401).json({ message: "Unauthorized" });
    }
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
    console.log(err.message);
  }
};

export const createFamily = async (req, res) => {
  const { name, origin } = req.body;

  if (!name || !origin) {
    return res.status(400).json({
      message: "Missing parameter(s)",
    });
  }

  try {
    if (req.isAuthenticated()) {
      await Family.create({
        family_name: name,
        origin: origin,
        family_admin: req.user._id,
      });

      const family = await Family.findOne({ family_admin: req.user._id });

      await User.findByIdAndUpdate(req.user._id, { family_id: family._id });

      res.status(201).json({
        message: "Family was created successfully",
      });
    } else {
      res.status(401).json({
        message: "Unauthorized",
      });
    }
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

export const deleteFamily = async (req, res) => {
  const { familyId } = req.params;

  try {
    const check = await Family.findById(familyId);

    if (!check) {
      return res.json({
        message: "No family was found",
      });
    }

    if (check.family_admin.equals(req.user._id)) {
      await Family.findByIdAndDelete(familyId);
      await User.findByIdAndUpdate(req.user._id, { family_id: null });
      res.json({
        message: "Family was successfully deleted",
      });
    } else {
      res.status(401).json({
        message: "You cannot delete this family",
      });
    }
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

export const editFamily = async (req, res) => {
  const { familyId } = req.params;
  let { name, origin } = req.body;

  if (name === "") {
    name = null;
  } else if (origin === "") {
    origin = null;
  }

  const updateData = {
    name,
    origin,
  };

  Object.keys(updateData).forEach((key) => {
    if (updateData[key] == null) delete updateData[key];
  });

  try {
    const check = await Family.findById(familyId);

    if (check.family_admin.equals(req.user._id)) {
      await Family.findByIdAndUpdate(familyId, updateData);

      res.json({
        message: "Family was successfully updated",
      });
    } else {
      res.status(401).json({
        message: "You cannot edit this family",
      });
    }
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

export const adminAddMember = async (req, res) => {
  const { name, birthday, email, subFamilyId, bio } = req.body;

  if (req.isAuthenticated()) {
    try {
      const family = await Family.findById(req.user.family_id);

      if (!family) {
        return res.status(404).json({ message: "No family found" });
      }

      if (family.family_admin.equals(req.user._id)) {
        if (subFamilyId) {
          const subFamily = await SubFamily.findById(subFamilyId);

          if (!subFamily) {
            return res.status(404).json({ message: "Sub Family not found" });
          }

          const member = await Member.create({
            username: name,
            birthday,
            email,
            bio,
            family_id: subFamilyId,
          });

          subFamily.members.push(member._id);

          subFamily.save();
        } else {
          const member = await Member.create({
            username: name,
            birthday,
            bio,
            email,
            family_id: family._id
          })

          family.members.push(member._id);

          family.save();
        }

      res.status(201).json({ message: "Successfully created member" });
      } else {
        return res.status(403).json({ message: "Forbidden" });
      }
    } catch (err) {
      res.status(500).json({ error: err.message });
      console.log(err.message);
    }
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
}

export const addMember = async (req, res) => {
  const { name, birthday, email, subFamilyId, bio, familyId } = req.body;

  console.log(subFamilyId);
  try {
    const family = await Family.findById(familyId);

    if (!family) {
      return res.status(404).json({ message: "Family not found" });
    }
    
    if (subFamilyId) {
      const subFamily = await SubFamily.findById(subFamilyId);

      if (!subFamily) {
        return res.status(404).json({ message: "No Sub Family Found." });
      }

      const member = await Member.create({
        username: name,
        email,
        birthday,
        bio,
        family_id: subFamilyId
      })

      subFamily.members.push(member._id)
    } else {
      const member = await Member.create({
        username: name,
        birthday,
        bio,
        family_id: family._id
      })
    }
    res.status(201).json({ message: "Member added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const removeMember = async (req, res) => {
  const { memberId } = req.params;

  if (req.isAuthenticated()) {
    try {
      const family = await Family.findById(req.user.family_id);

      if (family.family_admin.equals(req.user._id)) {
        const member = await Member.findByIdAndDelete(memberId);

        const index = family.members.findIndex(m => m.equals(member._id));
        if (index !== -1) {
          family.members.splice(index, 1);
        }

        res.json({
          message: "Removed Member Successfully",
        });
      } else {
        res.status(401).json({
          message: "You are not allowed to remove members",
        });
      }
    } catch (err) {
      res.status(200).json({
        error: err.message,
      });
    }
  } else {
    res.status(401).json({
      message: "Unauthorized",
    });
  }
};

export const createSubFamily = async (req, res) => {
  const { name, origin } = req.body;

  if (req.isAuthenticated()) {
    try {
      const family = await Family.findById(req.user.family_id);

      if (!family) {
        return res.status(404).json({ message: "No family found." });
      }

      if(family.family_admin.equals(req.user._id)) {
        const subFamily = await SubFamily.create({
          name,
          origin,
          parent_family: family._id,
        })

        family.sub_family.push(subFamily._id);

        family.save();
      } else {
        return res.status(403).json({ message: "Forbidden" });
      }

      res.status(200).json({ message: "Sub family created." });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
};

export const fetchSubFamilies = async (req, res) => {
  try {
    if (req.isAuthenticated()) {
      const family = await Family.findById(req.user.family_id);

      if (!family) {
        return res.status(404).json({ message: "No Family Found." });
      }

      const subFamilies = await SubFamily.find({ parent_family: family._id });

      if (!subFamilies) {
        return res.status(404).json({ message: "No Sub Family Found" });
      }

      res.json({ subFamilies });

    } else {
      return res.status(401).json({ message: "Unauthorized" });
    }
  } catch (err) {
    res.status(500).json({ message: "Failed fetching sub families" });
  }
}