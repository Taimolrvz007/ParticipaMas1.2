import { useState, type ComponentProps, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";
import styles from "./CampoAuth.module.css";

interface Props extends ComponentProps<"input"> {
  icono: ReactNode;
  error?: string | undefined;
}

export function CampoAuth({ icono, error, type, ...resto }: Props) {
  const [visible, setVisible] = useState(false);
  const esContrasena = type === "password";

  return (
    <div className={styles.grupo}>
      <div className={`${styles.campo} ${error ? styles.conError : ""}`}>
        <span className={styles.icono}>{icono}</span>
        <input
          {...resto}
          type={esContrasena && visible ? "text" : type}
          aria-label={resto.placeholder}
          aria-invalid={!!error}
        />
        {esContrasena && (
          <button
            type="button"
            className={styles.ojo}
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
          >
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && (
        <p className={styles.mensaje} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}