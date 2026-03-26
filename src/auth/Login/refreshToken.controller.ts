import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import AppError from "../../helper/AppError.js";

export const refreshTokenController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) throw new AppError(401, "No refresh token");

    const decoded: any = jwt.verify(
      token,
      process.env.JWT_REFRESH_SECRET || "",
    );

    const newAccessToken = jwt.sign(
      { id: decoded.id, email: decoded.email, role: decoded.role },
      process.env.JWT_ACCESS_SECRET as string,
      { expiresIn: process.env.ACCESS_TOKEN_EXPIRES || "15m" },
    );

    res.json({ accessToken: newAccessToken });
  } catch (err) {
    next(new AppError(401, "Refresh token invalid or expired"));
  }
};
