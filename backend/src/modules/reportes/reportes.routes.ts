import { Router } from "express";
import { autenticar } from "../../middlewares/autenticar";
import { subirFoto } from "../../middlewares/subirFoto";
import { validar } from "../../middlewares/validar";
import {
  crearReporteSchema,
  actualizarReporteSchema,
} from "./reportes.schemas";
import {
  crear,
  comunidad,
  mios,
  actualizar,
  eliminar,
} from "./reportes.controller";

const router = Router();

router.use(autenticar);
router.post("/", subirFoto, validar(crearReporteSchema), crear);
router.get("/", comunidad);
router.get("/mios", mios);
router.patch("/:id", subirFoto, validar(actualizarReporteSchema), actualizar);
router.delete("/:id", eliminar);

export default router;