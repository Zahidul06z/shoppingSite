
import { NextResponse } from "next/server";
import multer from "multer";
import path from "path";
import fs from "fs";
import dbConnect from "@/app/_lib/db/dbConnect";
import User from "@/app/_lib/models/userModel";
import Product from "@/app/_lib/models/courseModel";
import { getCustomSession } from "@/app/hooks/server_site";
import { error } from "console";

export const config = {
  api: {
    bodyParser: false,
  },
};

// Storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folder = "uploads/product/images/";
    if (file.mimetype.startsWith("video/")) {
      folder = "uploads/product/videos/";
    }
    fs.mkdirSync(folder, { recursive: true });
    cb(null, folder);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext);
    cb(null, `${name}-${Date.now()}${ext}`);
  },
});

const upload = multer({ storage });

function runMiddleware(req, res, fn) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) return reject(result);
      return resolve(result);
    });
  });
}

export async function POST(req, { params }) {
  try {
    await dbConnect();
    const {id} = await params;

    const {session} = await getCustomSession()

    console.log("Ab",session.user)

    const formData = await req.formData();

    const title = formData.get("title");
    const price = formData.get("price");
    const category = formData.get("category");
    const stock = formData.get("stock");
    const description = formData.get("description");

    const imageFile = formData.get("image");
    const videoFile = formData.get("video");

    let imageFilename = null;
    let videoFilename = null;

    // === 🔧 Ensure directories exist ===
    const imageDir = path.join(process.cwd(),"public", "uploads", "product", "images");
    const videoDir = path.join(process.cwd(),"public", "uploads", "product", "videos");

    fs.mkdirSync(imageDir, { recursive: true });
    fs.mkdirSync(videoDir, { recursive: true });

    // === 💾 Save image ===
    if (imageFile && imageFile.name) {
        const buffer = Buffer.from(await imageFile.arrayBuffer());
        const uploadPath = path.join(imageDir, `${Date.now()}-${imageFile.name}`);
        fs.writeFileSync(uploadPath, buffer);
        imageFilename = path.basename(uploadPath);
    }

    // === 💾 Save video ===
    if (videoFile && videoFile.name) {
        const buffer = Buffer.from(await videoFile.arrayBuffer());
        const uploadPath = path.join(videoDir, `${Date.now()}-${videoFile.name}`);
        fs.writeFileSync(uploadPath, buffer);
        videoFilename = path.basename(uploadPath);
    }

    const user = await User.findById(id)



    if (!user || user.role !== "admin") {
       return NextResponse.json({ error: "Not authorized" }, { status: 403 });
    }

    if(user._id.toString() !== session.user.id.toString()){
        return NextResponse.json({error : "Not authorized"}, {status : 403})
    }

    // === 🧩 Save to DB ===
    const newProduct = new Product({
        title,
        price,
        category,
        stock,
        description,
        image: imageFilename,
        video: videoFilename,
    });

    await newProduct.save();

    return NextResponse.json({ message: "Product created successfully" },{ status: 200 });

  } catch (error) {
    console.error("Upload Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to upload" },
      { status: 500 }
    );
  }
}
