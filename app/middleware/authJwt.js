import jwt from "jsonwebtoken";
import sequelize from "../config/db.config.js";
import User from "../models/user.model.js";

const secret = "your-secret-key";

//  verify token
export const verifyToken = async (req, res, next) => {
  try {
    const token = req.headers["x-access-token"];

    if (!token) {
      return res.status(403).json({ message: "No token provided" });
    }

    const decoded = jwt.verify(token, secret);
    req.userId = decoded.id;

    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};

//  role checker helper
const checkRole = (roleName) => {
  return async (req, res, next) => {
    const user = await User.findByPk(req.userId);
    const roles = await user.getRoles();

    const hasRole = roles.some(r => r.name === roleName);

    if (hasRole) return next();

    return res.status(403).json({
      message: `Require ${roleName} role!`
    });
  };
};

//  roles
export const isAdmin = checkRole("admin");
export const isModerator = checkRole("moderator");

export const isModeratorOrAdmin = async (req, res, next) => {
  const user = await User.findByPk(req.userId);
  const roles = await user.getRoles();

  const hasAccess = roles.some(
    r => r.name === "admin" || r.name === "moderator"
  );

  if (hasAccess) return next();

  return res.status(403).json({
    message: "Require Admin or Moderator role!"
  });
};