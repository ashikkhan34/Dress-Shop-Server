import express from "express";
import { loginController } from "./auth.login.controller.js";
import { refreshTokenController } from "./refreshToken.controller.js";

const router = express.Router();

router.post("/login", loginController);
router.post("/logout", loginController);
router.post("/refresh-token", refreshTokenController);

export const loginRouter = router;
