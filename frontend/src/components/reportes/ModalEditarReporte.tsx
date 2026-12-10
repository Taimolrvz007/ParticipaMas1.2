import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ImagePlus } from "lucide-react";
import { Modal } from "../Modal";
import { ErrorApi, urlFoto } from "../../lib/api";
import { ETIQUETA_CATEGORIA } from "../../lib/reportes";
import { datosReporteSchema, type DatosReporte } from "../../lib/reporte.schema";
import { validarFoto } from "../../lib/fotos";
import { useActualizarReporte } from "../../hooks/useGestionReportes";
import type { CategoriaReporte, Reporte } from "../../types/reporte";
import styles from "./FormularioReporte.module.css";

interface Props {
  reporte: Reporte;
  onCerrar: () => void;
}

export function ModalEditarReporte({ reporte, onCerrar }: Props) {
  const actualizar = useActualizarReporte();
  const [nuevaFoto, setNuevaFoto] = useState<File | null>(null);
  const [vistaPrevia, setVistaPrevia] = useState<string | null>(null);
  const [quitarFoto, setQuitarFoto] = useState(false);
  const [errorFoto, setErrorFoto] = useState("");
  const [errorGeneral, setErrorGeneral] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<DatosReporte>({
    resolver: zodResolver(datosReporteSchema),
    defaultValues: {
      titulo: reporte.titulo,
      categoria: reporte.categoria,
      descripcion: reporte.descripcion,
      direccion: reporte.direccion ?? "",
    },
  });

  const urlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  function cambiarVistaPrevia(archivo: File | null) {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = archivo ? URL.createObjectURL(archivo) : null;
    setVistaPrevia(urlRef.current);
  }

  function elegirFoto(e: ChangeEvent<HTMLInputElement>) {
    const archivo = e.target.files?.[0];
    e.target.value = "";
    if (!archivo) return;
    const problema = validarFoto(archivo);
    if (problema) {
      setErrorFoto(problema);
      return;
    }
    setErrorFoto("");
    setNuevaFoto(archivo);
    cambiarVistaPrevia(archivo);
    setQuitarFoto(false);
  }

  function quitar() {
    setNuevaFoto(null);
    cambiarVistaPrevia(null);
    setQuitarFoto(true);
    setErrorFoto("");
  }

  const fotoVisible =
    vistaPrevia ??
    (!quitarFoto && reporte.fotoUrl ? urlFoto(reporte.fotoUrl) : null);

  async function guardar(datos: DatosReporte) {
    setErrorGeneral("");

    const formulario = new FormData();
    formulario.append("titulo", datos.titulo);
    formulario.append("descripcion", datos.descripcion);
    formulario.append("categoria", datos.categoria);
    formulario.append("direccion", datos.direccion);
    if (nuevaFoto) formulario.append("foto", nuevaFoto);
    else if (quitarFoto) formulario.append("quitarFoto", "true");

    try {
      await actualizar.mutateAsync({ id: reporte.id, datos: formulario });
      onCerrar();
    } catch (e) {
      if (e instanceof ErrorApi && e.errores?.length) {
        e.errores.forEach((x) =>
          setError(x.campo as keyof DatosReporte, { message: x.mensaje })
        );
      } else {
        setErrorGeneral(
          e instanceof ErrorApi ? e.message : "No se pudo conectar con el servidor"
        );
      }
    }
  }

  return (
    <Modal titulo="Editar reporte" onCerrar={onCerrar}>
      <form onSubmit={handleSubmit(guardar)} noValidate>
        <div className={styles.grupo}>
          <label htmlFor="editar-titulo">Título</label>
          <input
            id="editar-titulo"
            aria-invalid={!!errors.titulo}
            {...register("titulo")}
          />
          {errors.titulo && (
            <p className={styles.error}>{errors.titulo.message}</p>
          )}
        </div>

        <div className={styles.grupo}>
          <label htmlFor="editar-categoria">Categoría</label>
          <select
            id="editar-categoria"
            aria-invalid={!!errors.categoria}
            {...register("categoria")}
          >
            {(Object.keys(ETIQUETA_CATEGORIA) as CategoriaReporte[]).map((c) => (
              <option key={c} value={c}>
                {ETIQUETA_CATEGORIA[c]}
              </option>
            ))}
          </select>
          {errors.categoria && (
            <p className={styles.error}>{errors.categoria.message}</p>
          )}
        </div>

        <div className={styles.grupo}>
          <label htmlFor="editar-descripcion">Descripción</label>
          <textarea
            id="editar-descripcion"
            rows={5}
            aria-invalid={!!errors.descripcion}
            {...register("descripcion")}
          />
          {errors.descripcion && (
            <p className={styles.error}>{errors.descripcion.message}</p>
          )}
        </div>

        <div className={styles.grupo}>
          <label htmlFor="editar-direccion">
            Dirección o punto de referencia{" "}
            <span className={styles.opcional}>(opcional)</span>
          </label>
          <input
            id="editar-direccion"
            aria-invalid={!!errors.direccion}
            {...register("direccion")}
          />
          {errors.direccion && (
            <p className={styles.error}>{errors.direccion.message}</p>
          )}
        </div>

        <div className={styles.grupo}>
          <span className={styles.etiqueta}>
            Foto <span className={styles.opcional}>(opcional)</span>
          </span>
          {fotoVisible ? (
            <div className={styles.fotoCaja}>
              <img src={fotoVisible} alt="Foto del reporte" />
              <div className={styles.fotoAcciones}>
                <label className={styles.botonChico}>
                  Cambiar
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={elegirFoto}
                    hidden
                  />
                </label>
                <button
                  type="button"
                  className={styles.botonChico}
                  onClick={quitar}
                >
                  Quitar
                </button>
              </div>
            </div>
          ) : (
            <label className={styles.subirFoto}>
              <ImagePlus size={22} />
              <span>Adjuntar una foto</span>
              <small>JPG, PNG o WebP, hasta 5 MB</small>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={elegirFoto}
                hidden
              />
            </label>
          )}
          {errorFoto && <p className={styles.error}>{errorFoto}</p>}
        </div>

        {errorGeneral && <p className={styles.errorGeneral}>{errorGeneral}</p>}

        <div className={styles.acciones}>
          <button type="button" className={styles.botonClaro} onClick={onCerrar}>
            Cancelar
          </button>
          <button
            type="submit"
            className={styles.botonNegro}
            disabled={actualizar.isPending}
          >
            {actualizar.isPending ? "Guardando..." : "Guardar cambios"}
          </button>
        </div>
      </form>
    </Modal>
  );
}