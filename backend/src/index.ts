import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { prisma } from "./lib/prisma";
import authRoutes from "./modules/auth/auth.routes";
import { manejarErrores } from "./middlewares/errores";
import reportesRoutes from "./modules/reportes/reportes.routes";
import helmet from "helmet";
import path from "node:path";
import adminRoutes from "./modules/admin/admin.routes";





const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/salud", async (_req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  res.json({ ok: true });
});

//aplicamos helmet para mejorar la seguridad de la aplicación
app.use(helmet());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.use("/auth", authRoutes);
app.use(manejarErrores);

app.use(
  "/uploads",
  (_req, res, next) => {
    res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    next();
  },
  express.static(path.join(process.cwd(), "uploads"))
);

app.use("/reportes", reportesRoutes);
app.use("/admin", adminRoutes);

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});