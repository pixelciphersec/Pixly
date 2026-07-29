import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { registerSchema, loginSchema } from "./auth.validation.js";
import prisma from "../../lib/prisma.js";
import { AuthRequest } from "../../middleware/auth.middleware.js";

export async function register(req: Request, res: Response) {
  const result = registerSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      errors: result.error.flatten(),
    });
  }

  const { username, email, password, name } = result.data;

  const hashedPassword = await bcrypt.hash(password, 12);

  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [
        { email },
        { username }
      ]
    }
  });

  if (existingUser) {
    return res.status(409).json({
      success: false,
      message: "Username or email already exists",
    });
  }

  const user = await prisma.user.create({
  data: {
    name,
    username,
    email,
    password: hashedPassword,
  },
});

return res.status(201).json({
  success: true,
  message: "User created successfully",
  user: {
    id: user.id,
    name: user.name,
    username: user.username,
    email: user.email,
  },
});
}           // register function ends here


            // login function starts here

export async function login(req: Request, res: Response) {
  const result = loginSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      errors: result.error.flatten(),
    });
  }

  const { email, password } = result.data;

const user = await prisma.user.findUnique({
  where: {
    email,
  },
});

if (!user) {
  return res.status(401).json({
    success: false,
    message: "Invalid email or password",
  });
}

const isPasswordValid = await bcrypt.compare(password, user.password);

if (!isPasswordValid) {
  return res.status(401).json({
    success: false,
    message: "Invalid email or password",
  });
}

const token = jwt.sign(
  {
    id: user.id,
    email: user.email,
  },
  process.env.JWT_SECRET as string,
  {
    expiresIn: "7d",
  }
);


return res.status(200).json({
  success: true,
  message: "Login successful",
  token,
  user: {
    id: user.id,
    name: user.name,
    username: user.username,
    email: user.email,
  },
});
}           // login function ends here


export async function me(req: AuthRequest, res: Response) {
  const user = await prisma.user.findUnique({
    where: {
      id: req.user!.id,
    },
    select: {
      id: true,
      name: true,
      username: true,
      email: true,
      bio: true,
      avatar: true,
      createdAt: true,
    },
  });

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  return res.status(200).json({
    success: true,
    user,
  });
}