import express from "express";
import cors from "cors";
import { globalErrorHandler } from "./middleware/GlobalErrorHendler.js";
import { userRouter } from "./app/user/user.route.js";
import { registerRouter } from "./auth/Register/register.route.js";
import { loginRouter } from "./auth/Login/auth.login.route.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use(globalErrorHandler);

app.use("/api/user", userRouter);
app.use("/api/auth", registerRouter);
app.use("/api/auth", loginRouter);

app.get("/", (req, res) => {
  res.send("dress UI IS ");
});

export default app;
