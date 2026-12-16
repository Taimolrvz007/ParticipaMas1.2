import { Router } from "express";
import { autenticar } from "../../middlewares/autenticar";
import { autorizar } from "../../middlewares/autorizar";
import { validar } from "../../middlewares/validar";
import {
  crearEntidadSchema,
  editarEntidadSchema,
  estadoEntidadSchema,
  contrasenaEntidadSchema,
} from "./admin.schemas";
import {
  listar,
  crear,
  editar,
  cambiarEstado,
  restablecer,
} from "./admin.controller";

const router = Router();

router.use(autenticar, autorizar("ADMIN"));

router.get("/entidades", listar);
router.post("/entidades", validar(crearEntidadSchema), crear);
router.patch("/entidades/:id", validar(editarEntidadSchema), editar);
router.patch(
  "/entidades/:id/estado",
  validar(estadoEntidadSchema),
  cambiarEstado
);
router.put(
  "/entidades/:id/contrasena",
  validar(contrasenaEntidadSchema),
  restablecer
);

export default router;