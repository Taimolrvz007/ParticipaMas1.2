-- CreateEnum
CREATE TYPE "EstadoReporte" AS ENUM ('PENDIENTE', 'EN_PROCESO', 'RESUELTO', 'RECHAZADO');

-- CreateEnum
CREATE TYPE "CategoriaReporte" AS ENUM ('INFRAESTRUCTURA', 'SEGURIDAD', 'SALUD', 'EDUCACION', 'MEDIO_AMBIENTE', 'SERVICIOS_PUBLICOS', 'OTRO');

-- CreateTable
CREATE TABLE "reportes" (
    "id" TEXT NOT NULL,
    "titulo" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "categoria" "CategoriaReporte" NOT NULL,
    "estado" "EstadoReporte" NOT NULL DEFAULT 'PENDIENTE',
    "latitud" DOUBLE PRECISION NOT NULL,
    "longitud" DOUBLE PRECISION NOT NULL,
    "direccion" TEXT,
    "autorId" TEXT NOT NULL,
    "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEn" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "reportes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "reportes_autorId_idx" ON "reportes"("autorId");

-- CreateIndex
CREATE INDEX "reportes_estado_idx" ON "reportes"("estado");

-- AddForeignKey
ALTER TABLE "reportes" ADD CONSTRAINT "reportes_autorId_fkey" FOREIGN KEY ("autorId") REFERENCES "usuarios"("id") ON DELETE CASCADE ON UPDATE CASCADE;
