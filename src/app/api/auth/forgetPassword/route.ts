import dbConnect from "@/lib/dbConnect";
import ValidationModel from "@/models/OTPValidation";
import UserModel from "@/models/User";
import bcrypt from "bcryptjs";
import { sendVerificationEmail } from "@/helpers/sendVerificationEmail";
import { emailValidation } from "@/schemas/commonSchema";

export async function POST(request: Request) {
  try {
    await dbConnect();

    const { email } = await request.json();

    // Basic validation ===
    const validation = emailValidation.safeParse(email);
    if (!validation.success) {
      return Response.json(
        { success: false, message: "Please enter a valid email!" },
        { status: 400 },
      );
    }

    const existingUserEmail = await UserModel.findOne({ email });

    // if not Existing user ===
    if (!existingUserEmail) {
      return Response.json(
        {
          success: false,
          message: "No account found with this email. Please Signup first!",
        },
        { status: 404 },
      );
    }

    // Create code ===
    const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedCode = await bcrypt.hash(verifyCode, 10);
    const expiryDate = new Date();
    expiryDate.setMinutes(expiryDate.getMinutes() + 3);

    // Create new OTP ===
    await ValidationModel.create({
      userId: existingUserEmail._id,
      verificationCode: hashedCode,
      expiresAt: expiryDate,
    });

    // Send OTP ===
    const emailResponse = await sendVerificationEmail(email, verifyCode);
    if (!emailResponse.success) {
      return Response.json(
        { success: false, message: emailResponse.message },
        { status: 500 },
      );
    }

    return Response.json(
      {
        success: true,
        userId: existingUserEmail._id,
        message: "OTP sent. Please verify your email.",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error registering user!", error);

    return Response.json(
      { success: false, message: "Error registering user!" },
      { status: 500 },
    );
  }
}
