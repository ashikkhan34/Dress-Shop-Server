import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import { UserModel } from "../../app/user/user.model.js";
import type { IRegisterUser } from "./register.interface.js";

export const registerService = async (payload: IRegisterUser) => {
  const { name, email, password, role } = payload;

  if (role === "admin") throw new Error("Cannot create admin via register");

  const exitingUser = await UserModel.findOne({ email });
  if (exitingUser) throw new Error("user already exit");

  const hashPassword = await bcrypt.hash(password, 10);

  const newUser = UserModel.create({
    id: uuidv4(),
    name,
    email,
    password: hashPassword,
    role: role || "customer",
    image: "https://default-image.png",
  });
  return newUser;
};
