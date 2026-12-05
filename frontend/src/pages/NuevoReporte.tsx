import { useEffect, useState, type ChangeEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ImagePlus, LocateFixed, X } from "lucide-react";
import { ErrorApi } from "../lib/api";
import { ETIQUETA_CATEGORIA } from "../lib/reportes";
import { datosReporteSchema, type DatosReporte } from "../lib/reporte.schema";
import { useCrearReporte } from "../hooks/useCrearReporte";
import {
  SelectorUbicacion,
  type Posicion,
} from "../components/reportes/SelectorUbicacion";
import type { CategoriaReporte } from "../types/reporte";
import styles from "./NuevoReporte.module.css";

const TIPOS_FOTO = ["image/jpeg", "image/png", "image/webp"];
const MAX_FOTO = 5 * 1024 * 1024;

export default function NuevoReporte() {
  const navigate = useNavigate();
  const crear = useCrearReporte();

  const [paso, setPaso] = useState<1 | 2>(1);
  const [foto, setFoto] = useState<File | null>(null);
  const [vistaPrevia, setVistaPrevia] = useState<string | null>(null);
  const [errorFoto, setErrorFoto] = useState("");
  const [posicion, setPosicion] = useState<Posicion | null>(null);
  const [foco, setFoco] = useState<Posicion | null>(null);
  const [buscando, setBuscando] = useState(false);
  const [errorUbicacion, setErrorUbicacion] = useState("");
  const [errorGeneral, setErrorGeneral] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<DatosReporte>({
    resolver: zodResolver(datosReporteSchema),
    defaultValues: { titulo: "", descripcion: "", direccion: "" },
  });

  useEffect(() => {
    if (!foto) {

      setVistaPrevia(null);
      return;
    }
    const url = URL.createObjectURL(foto);
    setVistaPrevia(url);
    return () => URL.revokeObjectURL(url);
  }, [foto]);

  function elegirFoto(e: ChangeEvent<HTMLInputElement>) {
    const archivo = e.target.files?.[0];
    e.target.value = "";
    if (!archivo) return;
    if (!TIPOS_FOTO.includes(archivo.type)) {
      setErrorFoto("La foto debe ser JPG, PNG o WebP");
      return;
    }
    if (archivo.size > MAX_FOTO) {
      setErrorFoto("La foto no puede superar 5 MB");
      return;
    }
    setErrorFoto("");
    setFoto(archivo);
  }

  function usarMiUbicacion() {
    if (!("geolocation" in navigator)) {
      setErrorUbicacion(
        "Tu navegador no permite obtener la ubicación. Toca el mapa para marcar el lugar."
      );
      return;
    }
    setBuscando(true);
    setErrorUbicacion("");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        const pos = { lat: p.coords.latitude, lng: p.coords.longitude };
        setPosicion(pos);
        setFoco(pos);
        setBuscando(false);
      },
      (err) => {
        setBuscando(false);
        setErrorUbicacion(
          err.code === err.PERMISSION_DENIED
            ? "No diste permiso para usar tu ubicación. Puedes tocar el mapa para marcar el lugar."
            : "No pudimos obtener tu ubicación. Toca el mapa para marcar el lugar."
        );
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  }

  async function enviar(datos: DatosReporte) {
    if (!posicion) {
      setErrorGeneral("Marca la ubicación del reporte antes de enviarlo.");
      return;
    }
    setErrorGeneral("");

    const formulario = new FormData();
    formulario.append("titulo", datos.titulo);
    formulario.append("categoria", datos.categoria);
    formulario.append("descripcion", datos.descripcion);
    if (datos.direccion) formulario.append("direccion", datos.direccion);
    formulario.append("latitud", String(posicion.lat));
    formulario.append("longitud", String(posicion.lng));
    if (foto) formulario.append("foto", foto);

    try {
      await crear.mutateAsync(formulario);
      navigate("/");
    } catch (e) {
      if (e instanceof ErrorApi && e.errores?.length) {
        e.errores.forEach((x) =>
          setError(x.campo as keyof DatosReporte, { message: x.mensaje })
        );
        setErrorGeneral(e.message);
        setPaso(1);
      } else {
        setErrorGeneral(
          e instanceof ErrorApi ? e.message : "No se pudo conectar con el servidor"
        );
      }
    }
  }

  return (
    <div className={styles.pagina}>
      <Link to="/" className={styles.volver}>
        <ArrowLeft size={16} /> Volver al inicio
      </Link>

      <div className={styles.tarjeta}>
        <h1 className={styles.titulo}>Nuevo reporte</h1>

        <ol className={styles.pasos}>
          <li className={paso === 1 ? styles.pasoActivo : styles.pasoHecho}>
            <span>1</span> Datos
          </li>
          <li className={paso === 2 ? styles.pasoActivo : ""}>
            <span>2</span> Ubicación
          </li>
        </ol>

        {paso === 1 ? (
          <form onSubmit={handleSubmit(() => setPaso(2))} noValidate>
            <div className={styles.grupo}>
              <label htmlFor="titulo">Título</label>
              <input
                id="titulo"
                placeholder="Ej: Hueco grande en la vía principal"
                aria-invalid={!!errors.titulo}
                {...register("titulo")}
              />
              {errors.titulo && (
                <p className={styles.error}>{errors.titulo.message}</p>
              )}
            </div>

            <div className={styles.grupo}>
              <label htmlFor="categoria">Categoría</label>
              <select
                id="categoria"
                defaultValue=""
                aria-invalid={!!errors.categoria}
                {...register("categoria")}
              >
                <option value="" disabled>
                  Selecciona una categoría
                </option>
                {(Object.keys(ETIQUETA_CATEGORIA) as CategoriaReporte[]).map(
                  (c) => (
                    <option key={c} value={c}>
                      {ETIQUETA_CATEGORIA[c]}
                    </option>
                  )
                )}
              </select>
              {errors.categoria && (
                <p className={styles.error}>{errors.categoria.message}</p>
              )}
            </div>

            <div className={styles.grupo}>
              <label htmlFor="descripcion">Descripción</label>
              <textarea
                id="descripcion"
                rows={5}
                placeholder="Cuéntanos qué está pasando y desde cuándo"
                aria-invalid={!!errors.descripcion}
                {...register("descripcion")}
              />
              {errors.descripcion && (
                <p className={styles.error}>{errors.descripcion.message}</p>
              )}
            </div>

            <div className={styles.grupo}>
              <label htmlFor="direccion">
                Dirección o punto de referencia{" "}
                <span className={styles.opcional}>(opcional)</span>
              </label>
              <input
                id="direccion"
                placeholder="Ej: Frente a la escuela, calle 10 con carrera 5"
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
              {vistaPrevia ? (
                <div className={styles.fotoCaja}>
                  <img src={vistaPrevia} alt="Vista previa de la foto" />
                  <button
                    type="button"
                    className={styles.quitarFoto}
                    onClick={() => setFoto(null)}
                    aria-label="Quitar foto"
                  >
                    <X size={16} />
                  </button>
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

            {errorGeneral && (
              <p className={styles.errorGeneral}>{errorGeneral}</p>
            )}

            <div className={styles.acciones}>
              <button type="submit" className={styles.botonNegro}>
                Continuar
              </button>
            </div>
          </form>
        ) : (
          <div>
            <p className={styles.ayuda}>
              Pulsa el botón para usar tu ubicación actual. Luego puedes
              arrastrar el marcador o tocar el mapa para ajustar el lugar
              exacto.
            </p>

            <button
              type="button"
              className={styles.botonClaro}
              onClick={usarMiUbicacion}
              disabled={buscando}
            >
              <LocateFixed size={18} />
              {buscando ? "Buscando tu ubicación..." : "Usar mi ubicación actual"}
            </button>

            {errorUbicacion && (
              <p className={styles.error}>{errorUbicacion}</p>
            )}

            <div className={styles.mapa}>
              <SelectorUbicacion
                posicion={posicion}
                foco={foco}
                onCambio={setPosicion}
              />
            </div>

            <p className={styles.coordenadas}>
              {posicion
                ? `Ubicación marcada: ${posicion.lat.toFixed(5)}, ${posicion.lng.toFixed(5)}`
                : "Todavía no has marcado la ubicación."}
            </p>

            {errorGeneral && (
              <p className={styles.errorGeneral}>{errorGeneral}</p>
            )}

            <div className={styles.acciones}>
              <button
                type="button"
                className={styles.botonClaro}
                onClick={() => setPaso(1)}
              >
                Atrás
              </button>
              <button
                type="button"
                className={styles.botonNegro}
                onClick={handleSubmit(enviar)}
                disabled={!posicion || crear.isPending}
              >
                {crear.isPending ? "Enviando..." : "Enviar reporte"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}