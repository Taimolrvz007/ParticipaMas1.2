import rateLimit from "express-rate-limit";

export const limitadorLogin = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: { mensaje: "Demasiados intentos. Intenta de nuevo en unos minutos." },
});

export const limitadorRegistro = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { mensaje: "Demasiados registros desde esta conexión. Intenta más tarde." },
});