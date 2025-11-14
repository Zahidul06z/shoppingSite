import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function saveFile(file, folder) {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  // Ensure upload folder exists
  const uploadDir = path.join(process.cwd(), "public", "uploads", "course", folder);
  await mkdir(uploadDir, { recursive: true }); // ✅ create folder if not exists

  const fileName = `${Date.now()}-${file.name}`;
  const filePath = path.join(uploadDir, fileName);

  await writeFile(filePath, buffer);

  // Return relative path for saving in DB
  return `/uploads/course/${folder}/${fileName}`;
}
