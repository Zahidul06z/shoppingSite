import { saveFile } from "../save/saveFile";
import Course from "../models/courseModel";
import User from "../models/userModel";
import { NextResponse } from "next/server";
import requireRoles from "../middlemare/requirerole";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";



export async function createCourse(userId, formData) {

    const session = await getServerSession(authOptions);
    console.log("user : ",session?.user);

  // Find user
  const user = await User.findById(userId);
  if (!user) {
    throw new Error("User not found");
  }

  // Role check
  if (!(user.role === "admin" || user.role === "instructor")) {
    throw new Error("You do not have permission to create a course");
  }

  // Extract text fields
  const title = formData.get("title");

  // Extract files
  const video = formData.get("video");
  const image = formData.get("image");

  let videoUrl = null;
  let imageUrl = null;

  if (video) videoUrl = await saveFile(video, "videos");
  if (image) imageUrl = await saveFile(image, "images");
  console.log("video",videoUrl)

  // Create course
  const newCourse = new Course({
    name: user.name,
    title,
    instructorId: user._id,
    videos: videoUrl ? { url: videoUrl, title } : undefined,
    image: imageUrl ? { url: imageUrl, title } : undefined,
  });

  await newCourse.save();
  return newCourse;
}
