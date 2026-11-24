# Cómo volver a desplegar el Apps Script (para activar las demos de /empresas)

El código nuevo ya está en `waitlist.gs`. Hay que copiarlo a Google y publicar una **versión nueva de la misma implementación**.
Así la URL (`WAITLIST_SCRIPT_URL`) y el secreto (`WAITLIST_SECRET`) **no cambian** y no hay que tocar Vercel.

1. **Abre la hoja de Google de la lista de espera** (la que ya usas).
2. En el menú de arriba pulsa **Extensiones → Apps Script**. Se abre el editor en otra pestaña; ahí está el código viejo (`Código.gs` o `waitlist`).
3. **Borra todo el código** del archivo (clic dentro, `Cmd+A` y `Supr`).
4. En tu ordenador abre `landing/google-apps-script/waitlist.gs`, copia **todo** su contenido (`Cmd+A`, `Cmd+C`) y **pégalo** en el editor (`Cmd+V`).
5. Pulsa el icono del **disquete (Guardar proyecto)** o `Cmd+S`.
6. Arriba a la derecha pulsa el botón azul **Implementar → Gestionar implementaciones**.
7. En la ventana, junto a la implementación que ya existe (tipo «Aplicación web»), pulsa el **lápiz (Editar)**.
8. En **Versión** abre el desplegable y elige **Nueva versión**. Si pide una descripción, escribe «Demos de empresas».
9. Comprueba que **Ejecutar como: Yo** y **Quién tiene acceso: Cualquier usuario** siguen igual (no los cambies).
10. Pulsa **Implementar**. Si Google pide permisos, acéptalos: es tu propia hoja.
11. **No pulses «Nueva implementación»**: crearía otra URL distinta y la web dejaría de funcionar.
12. Comprueba que el secreto sigue: en Apps Script, rueda dentada **Configuración del proyecto → Propiedades del script** debe aparecer `WAITLIST_SECRET`. Ya estaba; no lo toques.

## Cómo comprobar que funciona

1. Abre la web (`/empresas`), pulsa **Reservar demo**, rellena los dos pasos con datos de prueba y envía.
2. En la hoja de Google debe aparecer una **pestaña nueva llamada «Demos empresas»** con una fila: `fecha_hora, sector, sector_otro, nombre, empresa, email, telefono, origen, segmento`.
3. La pestaña «Lista de espera» no cambia.
4. **Borra la fila de prueba** de «Demos empresas» cuando termines (clic derecho sobre el número de fila → Eliminar fila).

## Qué hace y qué no

- Si el mensaje trae `"accion": "empresas"`, guarda en «Demos empresas». Si no la trae, hace lo de siempre (lista de espera).
- Todo se guarda como texto, así que si alguien escribe algo que empiece por `=` no se ejecuta como fórmula.
- No elimina duplicados: si una empresa envía dos veces, salen dos filas.
