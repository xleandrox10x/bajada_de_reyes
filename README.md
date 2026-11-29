# Bajada de Reyes - Familia Mallma

Aplicación React + Vite para registrar participantes, animalitos y asignaciones, con datos persistidos en Supabase.

## Configuración

1. En Supabase, abre **SQL Editor**, copia y ejecuta `supabase/schema.sql`. Si ya creaste las tablas, vuelve a ejecutarlo para agregar las columnas de año y cumplimiento de Cargos.
2. Copia `.env.example` a `.env.local` y configura la URL y la clave publicable del proyecto.
3. Ejecuta `npm install` y `npm run dev`.

La primera vez que se conecte a una base vacía, la aplicación migrará los registros existentes de `localStorage` a Supabase. Conserva los datos locales como respaldo.

Para habilitar los detalles y la imagen opcional de animalitos en una base existente, ejecuta `supabase/animal-details.sql` en el SQL Editor. El esquema completo también incluye esta actualización. Las imágenes JPG, PNG o WebP (hasta 10 MB) se redimensionan a un máximo de 1200 píxeles y se guardan como WebP junto al registro. Los montos antiguos se conservan internamente por compatibilidad con los cargos existentes; los animalitos nuevos se registran con monto cero. La tabla y el formulario del catálogo muestran detalles en lugar del monto.

## Historial y eliminación

Para habilitar los nuevos botones de recaudación S/ 2, 3, 4 y 5 en una base existente, ejecuta `supabase/collection-amounts.sql` en el SQL Editor. Los botones disponibles son S/ 0.20, 0.50, 0.70, 1, 2, 3, 4 y 5; los pagos anteriores se conservan.

Los cargos activos se archivan únicamente al pulsar **Exportar PDF y guardar historial**. La exportación a Excel no modifica el historial. Al repetir la exportación a PDF se actualizan los cargos ya archivados sin duplicarlos. Los registros históricos de años anteriores se conservan.

Cada pestaña permite marcar filas, seleccionar todos los resultados filtrados y eliminar los seleccionados o todos los registros de esa pestaña, con confirmación. Para eliminar participantes o animalitos con cargos asignados, primero hay que eliminar o reasignar esos cargos. Eliminar cargos activos no elimina sus copias archivadas.

## Seguridad de los datos

El esquema incluido permite acceso de lectura y escritura a los roles `anon` y `authenticated`, porque esta versión no implementa inicio de sesión. Cualquier persona que conozca la URL pública y la clave publicable puede acceder a los datos. No uses estas políticas para información privada; configura Supabase Auth y políticas RLS por usuario antes de publicar la app.
