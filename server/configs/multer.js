import multer from "multer";

// const storage = multer.memoryStorage(); // Vercel-compatible
const storage = multer.diskStorage({}); // Vercel-compatible


export const upload = multer({ storage });