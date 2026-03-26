import type { NextFunction, Request, Response } from "express";
import { userService } from "../../app/user/user.service.js";
import { registerService } from "./register.service.js";
import AppError from "../../helper/AppError.js";

export const RegisterController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await registerService(req.body);

    res.status(201).json({
      success: true,
      message: "user created successful",
      data: user,
    });
  } catch (error: any) {
    console.log("REAL ERROR 👉", error); // 🔥 add this

    next(
      new AppError(
        error.statusCode || 500,
        error.message || "registration Failed",
      ),
    );
  }
};
