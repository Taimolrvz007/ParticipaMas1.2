import { Router } from "express";
import { autenticar } from "../../middlewares/autenticar";
import { subirFoto } from "../../middlewares/subirFoto";
import { validar } from "../../middlewares/validar";
import { crearReporteSchema } from "./reportes.schemas";
import { crear, comunidad, mios } from "./reportes.controller";

const router = Router();

router.use(autenticar);
router.post("/", subirFoto, validar(crearReporteSchema), crear);
router.get("/", comunidad);
router.get("/mios", mios);

export default router;