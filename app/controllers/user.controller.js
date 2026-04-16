// user.controller.js

export const allAccess = (req, res) => {
  res.json({ message: "Public content" });
};

export const userBoard = (req, res) => {
  res.json({ message: "User dashboard" });
};

export const moderatorBoard = (req, res) => {
  res.json({ message: "Moderator content" });
};

export const adminBoard = (req, res) => {
  res.json({ message: "Admin dashboard" });
};