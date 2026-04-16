import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import User from "../models/user.model.js";
import Role from "../models/role.model.js";
import config from "../config/auth.config.js";
import { Op } from "sequelize";

//  SIGNUP
export const signup = async (req, res) => {
  try {
    const user = await User.create({
      username: req.body.username,
      email: req.body.email,
      password: bcrypt.hashSync(req.body.password, 8)
    });

    let roles;

    if (req.body.roles && req.body.roles.length > 0) {
      roles = await Role.findAll({
        where: {
          name: { [Op.or]: req.body.roles }
        }
      });
    } else {
      roles = await Role.findAll({
        where: { name: "user" }
      });
    }

    await user.setRoles(roles);

    res.status(201).json({
      message: "User registered successfully!"
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//  SIGNIN
export const signin = async (req, res) => {
  try {
    const user = await User.findOne({
      where: { username: req.body.username }
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const passwordIsValid = bcrypt.compareSync(
      req.body.password,
      user.password
    );

    if (!passwordIsValid) {
      return res.status(401).json({
        accessToken: null,
        message: "Invalid password"
      });
    }

    const token = jwt.sign(
      { id: user.id },
      config.secret,
      { expiresIn: 86400 }
    );

    const roles = await user.getRoles();

    const authorities = roles.map(
      r => "ROLE_" + r.name.toUpperCase()
    );

    res.status(200).json({
      id: user.id,
      username: user.username,
      email: user.email,
      roles: authorities,
      accessToken: token
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};