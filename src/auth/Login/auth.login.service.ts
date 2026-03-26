import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { NextFunction, Request, Response } from "express";
import type { ILoginData } from "./auth.login.interface.js";
import { UserModel } from "../../app/user/user.model.js";

export const loginService = async (payload: ILoginData) => {
  const { email, password } = payload;

  const user = await UserModel.findOne({ email });
  if (!user) throw new Error("user not found");

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) throw new Error("Invalid password");

  // Access token
  const accessToken = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_ACCESS_SECRET as string,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRES || "15m" },
  );

  // Refresh token
  const refreshToken = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_REFRESH_SECRET as string,
    { expiresIn: process.env.REFRESH_TOKEN_EXPIRES || "7d" },
  );
  return { user, accessToken, refreshToken };
};
