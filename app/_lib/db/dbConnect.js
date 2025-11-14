import mongoose from "mongoose";

const MONGODB_URI = process.env.DB_URL;

if (!MONGODB_URI) {
  throw new Error("⚠️ Please add your Mongo URI to .env.local");
}

let isConnected = null;

const dbConnect = async () => {
  if (isConnected) {
    console.log("✅ Using existing MongoDB connection");
    return;
  }

  try {
    const conn = await mongoose.connect(MONGODB_URI, {
      dbName: "techside", // optional: specify db name
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    isConnected = conn.connections[0].readyState;
    console.log("✅ MongoDB Connected:", conn.connection.host);
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    throw new Error("MongoDB connection failed");
  }
};
export default dbConnect;

// import mongoose from "mongoose";

// const MONGODB_URI = process.env.DB_URL;

// if (!MONGODB_URI) {
//   throw new Error("⚠️ Please add your Mongo URI to .env.local");
// }

// // Global cache to prevent multiple connections during hot reloads in dev
// let cached = global.mongoose;

// if (!cached) {
//   cached = global.mongoose = { conn: null, promise: null };
// }

// async function dbConnect() {
//   if (cached.conn) {
//     console.log("✅ Using existing MongoDB connection");
//     return cached.conn;
//   }

//   if (!cached.promise) {
//     cached.promise = mongoose.connect(MONGODB_URI, {
//       dbName: "nextjs", // optional: specify db name
//       bufferCommands: false, // helps prevent model re-compilation
//     }).then((mongoose) => mongoose);
//   }

//   cached.conn = await cached.promise;
//   console.log("✅ MongoDB Connected:", cached.conn.connection.host);
//   return cached.conn;
// }

// export default dbConnect;
