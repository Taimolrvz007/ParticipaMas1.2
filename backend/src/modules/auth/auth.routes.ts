import { Router } from "express";
import { validar } from "../../middlewares/validar";
import { autenticar } from "../../middlewares/autenticar";
import { registroSchema, loginSchema } from "./auth.schemas";
import { registro, login, logout, yo } from "./auth.controller";
import {limitadorLogin, limitadorRegistro} from "../../middlewares/limitadores";
const router = Router();

router.post("/registro", validar(registroSchema), registro);
router.post("/login", validar(loginSchema), login);
router.post("/logout", logout);
router.get("/me", autenticar, yo);

// Aplicar limitadores de velocidad a las rutas de registro y login
router.post("/registro", limitadorRegistro, validar(registroSchema), registro);
router.post("/login", limitadorLogin, validar(loginSchema), login);

export default router;