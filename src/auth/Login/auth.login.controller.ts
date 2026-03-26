import type { Request, Response, NextFunction } from "express";
import { loginService } from "./auth.login.service.js";
import AppError from "../../helper/AppError.js";

export const loginController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { user, accessToken, refreshToken } = await loginService(req.body);

    // Save refresh token in HttpOnly cookie
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.COOKIE_SECURE === "true",
      sameSite: process.env.COOKIE_SAME_SITE as "strict" | "lax" | "none",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: { user, accessToken },
    });
  } catch (error: any) {
    next(new AppError(400, error.message || "Bad request"));
  }
};

export const logOutController = async (req: Request, res: Response) => {
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === "true",
    sameSite: process.env.COOKIE_SAME_SITE as "strict" | "lax" | "none",
  });

  res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};
