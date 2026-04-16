import User from "../models/user.model.js";
import Role from "../models/role.model.js";

// check duplicate username/email
export const checkDuplicateUsernameOrEmail = async (req, res, next) => {
  const user = await User.findOne({ where: { username: req.body.username } });

  if (user) {
    return res.status(400).json({ message: "Username already exists" });
  }

  const email = await User.findOne({ where: { email: req.body.email } });

  if (email) {
    return res.status(400).json({ message: "Email already exists" });
  }

  next();
};

// check roles exist
export const checkRolesExisted = async (req, res, next) => {
  if (req.body.roles) {
    const roles = await Role.findAll();

    const validRoles = roles.map(r => r.name);

    for (let role of req.body.roles) {
      if (!validRoles.includes(role)) {
        return res.status(400).json({
          message: `Role ${role} does not exist`
        });
      }
    }
  }

  next();
};