import User from "../schemas/user.schema.js";
import Family from "../schemas/family.schema.js";

export const getFamily = async (req, res) => {
  try {
    if (req.isAuthenticated()) {
      const family = await Family.findById(req.user.family_id);

      res.json({
        family: family,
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

    if(!check) {
      return res.json({
        message: "No family was found",
      })
    }

    if (check.family_admin.includes(req.user._id.toString())) {
      await Family.findByIdAndDelete(familyId);
      await User.findByIdAndUpdate(req.user._id, { family_id: null })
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

    if (check.family_admin.includes(req.user._id.toString())) {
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
  const { name, birthday, email } = req.body;
  const { familyId } = req.params;

  if (name === ""|| birthday === "" || email === "") {
    return res.status(400).json({
      message: "Missing parameter(s)",
    })
  }
  if (req.isAuthenticated()) {
    try {
    const check = await Family.findById(familyId);

    const newMember = {
      name: name,
      birthday: birthday,
      email: email,
    }

    if (check.family_admin.includes(req.user._id.toString())) {
      await Family.findByIdAndUpdate(familyId, { $push: { members: newMember } })

      res.status(201).json({
        message: "Member was added successfully",
      })
    } else {
      res.status(401).json({
        message: "You are unauthorized to add member",
      })
    }
    } catch (err) {
      res.status(500).json({
        error: err.message,
      })
    }
  } else {
    res.status(401).json({
      message: "Log in to view this page"
    })
  }
}

export const addMember = async (req, res) => {
  const { name, birthday, email } = req.body;
  const { familyId } = req.params;

  if (name === ""|| birthday === "" || email === "") {
    return res.status(400).json({
      message: "Missing parameter(s)",
    })
  }

   const newMember = {
      name: name,
      birthday: birthday,
      email: email,
    }

  try{
    await Family.findByIdAndUpdate(familyId, { $push: { members: newMember } });

    res.json({
      message: "Added user successfully",
    })
  } catch (err) {
    res.status(500).json({
      error: err.message,
    })
    console.log(err);
  }
}

export const removeMember = async (req, res) => {
  const { memberId } = req.params;
  
  if (req.isAuthenticated()) {
    try {
      const family = await Family.findById(req.user.family_id);

      if (family.family_admin.includes(req.user._id.toString())) {
            await Family.updateOne({ _id: family._id }, { $pull: { members: { _id: memberId } } });

        res.json({
          message: "Removed Member Successfully",
        })
      } else {
        res.status(401).json({
          message: "You are not allowed to remove members",
        })
      }
    } catch (err) {
      res.status(200).json({
        error: err.message,
      })
    }
  } else {
    res.status(401).json({
      message: "Unauthorized",
    })
  }
}