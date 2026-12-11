import { Router } from "express";
import { autenticar } from "../../middlewares/autenticar";
import { autorizar } from "../../middlewares/autorizar";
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

router.post(
  "/",
  autorizar("CIUDADANO"),
  subirFoto,
  validar(crearReporteSchema),
  crear
);
router.get("/", comunidad);
router.get("/mios", mios);
router.patch(
  "/:id",
  autorizar("CIUDADANO"),
  subirFoto,
  validar(actualizarReporteSchema),
  actualizar
);
router.delete("/:id", autorizar("CIUDADANO"), eliminar);

export default router;