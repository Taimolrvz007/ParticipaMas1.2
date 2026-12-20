import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lock, Mail, User } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { ErrorApi } from "../../lib/api";
import { FondoManchas } from "../../components/auth/FondoManchas";
import { CampoAuth } from "../../components/auth/CampoAuth";
import { registroSchema, type RegistroDatos } from "./schemas";
import styles from "./Auth.module.css";
import { rutaInicio } from "../../lib/roles";

export default function Registro() {
  const { usuario, registro } = useAuth();
  const [errorGeneral, setErrorGeneral] = useState("");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegistroDatos>({ resolver: zodResolver(registroSchema) });

  if (usuario) return <Navigate to={rutaInicio(usuario.rol)} replace />;

  async function enviar(datos: RegistroDatos) {
    setErrorGeneral("");
    try {
      await registro(datos.nombre, datos.correo, datos.contrasena);
    } catch (e) {
      if (e instanceof ErrorApi && e.estado === 409) {
        setError("correo", { message: e.message });
      } else if (e instanceof ErrorApi && e.errores) {
        e.errores.forEach((x) =>
          setError(x.campo as keyof RegistroDatos, { message: x.mensaje })
        );
      } else {
        setErrorGeneral(
          e instanceof ErrorApi ? e.message : "No se pudo conectar con el servidor"
        );
      }
    }
  }

  return (
    <main className={styles.pagina}>
      <FondoManchas />
      <div className={styles.contenido}>
        <header className={styles.encabezado}>
          <h1 className={styles.titulo}>Crear cuenta</h1>
        </header>

        <form onSubmit={handleSubmit(enviar)} noValidate>
          <CampoAuth
            icono={<User size={18} />}
            placeholder="Nombre"
            autoComplete="name"
            error={errors.nombre?.message}
            {...register("nombre")}
          />
          <CampoAuth
            icono={<Mail size={18} />}
            type="email"
            placeholder="Correo"
            autoComplete="email"
            error={errors.correo?.message}
            {...register("correo")}
          />
          <CampoAuth
            icono={<Lock size={18} />}
            type="password"
            placeholder="Contraseña"
            autoComplete="new-password"
            error={errors.contrasena?.message}
            {...register("contrasena")}
          />

          {errorGeneral && <p className={styles.errorGeneral}>{errorGeneral}</p>}

          <div className={styles.acciones}>
            <button
              type="submit"
              className={styles.enviar}
              disabled={isSubmitting}
            >
              <span>Crear</span>
              <span className={styles.circulo}>
                <ArrowRight size={20} />
              </span>
            </button>
          </div>
        </form>

        <p className={styles.pie}>
          <Link to="/login" aria-label="Volver al inicio de sesión">
            <ArrowLeft size={14} /> ¿Ya tienes cuenta? Inicia sesión
          </Link>
        </p>
      </div>
    </main>
  );
}