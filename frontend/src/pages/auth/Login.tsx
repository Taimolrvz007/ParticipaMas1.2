import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, Navigate } from "react-router-dom";
import { ArrowRight, Lock, Mail } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { ErrorApi } from "../../lib/api";
import { FondoManchas } from "../../components/auth/FondoManchas";
import { CampoAuth } from "../../components/auth/CampoAuth";
import { loginSchema, type LoginDatos } from "./schemas";
import styles from "./Auth.module.css";

export default function Login() {
  const { usuario, login } = useAuth();
  const [errorGeneral, setErrorGeneral] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginDatos>({ resolver: zodResolver(loginSchema) });

  if (usuario) return <Navigate to="/" replace />;

  async function enviar(datos: LoginDatos) {
    setErrorGeneral("");
    try {
      await login(datos.correo, datos.contrasena);
    } catch (e) {
      setErrorGeneral(
        e instanceof ErrorApi ? e.message : "No se pudo conectar con el servidor"
      );
    }
  }

  return (
    <main className={styles.pagina}>
      <FondoManchas />
      <div className={styles.contenido}>
        <header className={styles.encabezado}>
          <h1 className={styles.saludo}>Hola</h1>
          <p className={styles.subtitulo}>Inicia sesión en tu cuenta</p>
        </header>

        <form onSubmit={handleSubmit(enviar)} noValidate>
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
            autoComplete="current-password"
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
              <span>Entrar</span>
              <span className={styles.circulo}>
                <ArrowRight size={20} />
              </span>
            </button>
          </div>
        </form>

        <p className={styles.pie}>
          ¿No tienes una cuenta? <Link to="/registro">Crear</Link>
        </p>
      </div>
    </main>
  );
}