import { getAuthUser } from "@/helpers/getUser";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    await dbConnect();

    // Basic Validation ===
    const { currentPassword, newPassword } = await request.json();
    if (!currentPassword || !newPassword) {
      return Response.json(
        { success: false, message: "Current and new password are required" },
        { status: 400 },
      );
    }

    // Get Authenticated User
    const auth = await getAuthUser();
    if (!auth.success) {
      return Response.json(
        { success: false, message: auth.message },
        { status: auth.status },
      );
    }

    // Find Authenticated User
    const user = await UserModel.findById(auth.userId);
    if (!user) {
      return Response.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    // Verify Current Password
    const isPasswordCorrect = await bcrypt.compare(
      currentPassword,
      user.password,
    );
    if (!isPasswordCorrect) {
      return Response.json(
        { success: false, message: "Current password is incorrect" },
        { status: 401 },
      );
    }

    // Hash New Password
    const hashedNewPassword = await bcrypt.hash(newPassword, 10);

    // Update User Password
    user.password = hashedNewPassword;
    await user.save();

    return Response.json(
      { success: true, message: "Password changed successfully" },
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
