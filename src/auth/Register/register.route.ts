import express from "express";
import { RegisterController } from "./register.controller.js";

const router = express.Router();

router.post("/register", RegisterController);

export const registerRouter = router;
