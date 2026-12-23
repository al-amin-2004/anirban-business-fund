import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const jwtSecret = process.env.JWT_SECRET;

export async function POST(request: Request) {
  try {
    await dbConnect();

    // Basic Validation ===
    const { userId, newPassword } = await request.json();
    if (!userId || !newPassword) {
      return Response.json(
        { success: false, message: "User ID and new password are required." },
        { status: 400 },
      );
    }

    // Find Authenticated User ===
    const user = await UserModel.findById(userId);
    if (!user) {
      return Response.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    // Check Email Verification ===
    if (!user.isVerifiedEmail) {
      return Response.json(
        { success: false, message: "Please verify your email first." },
        { status: 403 },
      );
    }

    // Hash New Password ===
    const hashedNewPassword = await bcrypt.hash(newPassword, 10);

    // Update Password ===
    user.password = hashedNewPassword;
    await user.save();

    // Token set with JWT in cookie ===
    if (!jwtSecret) throw new Error("JWT_SECRET is not defiend!");
    const token = jwt.sign(
      { userId: user._id, fullName: user.fullName, role: user.role },
      jwtSecret,
      {
        expiresIn: "40d",
      },
    );

    const cookieStore = await cookies();
    cookieStore.set("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 40 * 24 * 60 * 60,
      path: "/",
      priority: "high",
    });

    return Response.json(
      { success: true, message: "Password reset successfully." },
      { status: 200 },
    );
  } catch (error) {
    console.error(error);
    return Response.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
