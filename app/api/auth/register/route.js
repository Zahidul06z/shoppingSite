import { NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import dbConnect from "@/app/_lib/db/dbConnect";
import User from "@/app/_lib/models/userModel";
// import dbConnect from "@/app/_lib/db/dbConnect";

export async function POST(req) {
  try {
    await dbConnect();

    const body = await req.json();
    const { name, email, password } = body;

    // check if user exists
    const user = await User.findOne({ email });
    if (user) {
      return NextResponse.json({ error: "User already exists" }, { status: 409 });
    }

    // hash password
    const salt = await bcryptjs.genSalt(10);
    const hashPassword = await bcryptjs.hash(password, salt);

    // create new user
    const newUser = new User({
      name,
      email,
      password: hashPassword,
    });

    await newUser.save();

    return NextResponse.json(
      {
        success: true,
        message: "User registered successfully",
        _id: newUser._id,
        name: newUser.name,
        role: newUser.role,
        email: newUser.email,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration Error:", error);
    return NextResponse.json(
      { success: false, message: "An error occurred during Registration", error: error.message },
      { status: 500 }
    );
  }
}
