import multer from "multer";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { ErrorHttp } from "../modules/auth/auth.service";

const carpeta = path.join(process.cwd(), "uploads");
mkdirSync(carpeta, { recursive: true });

const EXTENSIONES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

const upload = multer({
  storage: multer.diskStorage({
    destination: carpeta,
    filename: (_req, file, cb) =>
      cb(null, `${randomUUID()}${EXTENSIONES[file.mimetype]}`),
  }),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype in EXTENSIONES) cb(null, true);
    else cb(new ErrorHttp(400, "La foto debe ser JPG, PNG o WebP"));
  },
});

export const subirFoto = upload.single("foto");