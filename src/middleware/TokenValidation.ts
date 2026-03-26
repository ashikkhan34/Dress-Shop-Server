import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import AppError from "../helper/AppError.js";

export const auth = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return next(new AppError(401, "Invalid token format"));

    const decoded: any = jwt.verify(token, process.env.JWT_ACCESS_SECRET || "");
    (req as any).user = decoded;
    next();
  } catch (err) {
    next(new AppError(401, "Access token invalid or expired"));
  }
};
