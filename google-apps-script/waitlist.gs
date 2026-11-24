/**
 * Hommi: recibe datos desde la web y los guarda en esta hoja de Google. Hace dos cosas:
 *
 *   1. Lista de espera (web de particulares): guarda "email" y "fecha" en la pestaña "Lista de espera".
 *   2. Demos de empresas (/empresas): con "accion": "empresas" guarda una fila en la pestaña "Demos empresas"
 *      (fecha_hora, sector, sector_otro, nombre, empresa, email, telefono, origen, segmento).
 *
 * Si el mensaje no trae "accion", se comporta como siempre (lista de espera): esa hoja no cambia.
 *
 * CONFIGURACIÓN (una sola vez):
 *   1. En el editor de Apps Script: Configuración del proyecto (rueda dentada) > Propiedades del script
 *      > Añadir propiedad: nombre WAITLIST_SECRET, valor = el token secreto que también pones en .env.local.
 *   2. Implementar > Nueva implementación > Aplicación web.
 *      Ejecutar como: Yo. Quién tiene acceso: Cualquier usuario.
 *   3. Copia la URL que termina en /exec y ponla en WAITLIST_SCRIPT_URL.
 */

var NOMBRE_HOJA = "Lista de espera"; // si no existe, se crea
var NOMBRE_HOJA_EMPRESAS = "Demos empresas"; // si no existe, se crea
var COLUMNAS_EMPRESAS = ["fecha_hora", "sector", "sector_otro", "nombre", "empresa", "email", "telefono", "origen", "segmento"];
var ZONA_HORARIA = "Europe/Madrid";

/** Recibe un POST con { token, email } (lista de espera) o { token, accion: "empresas", ... } (demos). Responde siempre con JSON: ok | duplicate | error. */
function doPost(e) {
  // El bloqueo evita que dos envíos a la vez se pisen y dupliquen un email.
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000); // espera hasta 10 segundos
  } catch (err) {
    return respuesta_("error");
  }

  try {
    var datos = JSON.parse(e.postData.contents);

    // 1. Comprobar el token secreto
    var secreto = PropertiesService.getScriptProperties().getProperty("WAITLIST_SECRET");
    if (!secreto || datos.token !== secreto) {
      return respuesta_("error");
    }

    // 1b. Solicitud de demo de /empresas: va a otra pestaña y no toca la lista de espera
    if (datos.accion === "empresas") {
      return guardarDemoEmpresas_(datos);
    }

    // 2. Normalizar el email: minúsculas y sin espacios
    var email = String(datos.email || "").trim().toLowerCase();
    if (!email || email.indexOf("@") === -1) {
      return respuesta_("error");
    }

    // 3. Buscar la hoja (o crearla con sus cabeceras)
    var hoja = obtenerHoja_();

    // 4. Detectar duplicados
    var ultimaFila = hoja.getLastRow();
    if (ultimaFila > 1) {
      var emails = hoja.getRange(2, 1, ultimaFila - 1, 1).getValues();
      for (var i = 0; i < emails.length; i++) {
        if (String(emails[i][0]).trim().toLowerCase() === email) {
          return respuesta_("duplicate");
        }
      }
    }

    // 5. Guardar: email y fecha (texto, para que Sheets no la reformatee)
    var fecha = Utilities.formatDate(new Date(), ZONA_HORARIA, "dd/MM/yyyy HH:mm:ss");
    hoja.appendRow([email, fecha]);
    return respuesta_("ok");
  } catch (err) {
    console.error(err);
    return respuesta_("error");
  } finally {
    lock.releaseLock();
  }
}

/** Devuelve la hoja de la lista de espera; la crea con cabeceras si no existe. */
function obtenerHoja_() {
  var libro = SpreadsheetApp.getActiveSpreadsheet();
  var hoja = libro.getSheetByName(NOMBRE_HOJA);
  if (!hoja) {
    hoja = libro.getSheets()[0]; // la primera hoja del libro
    hoja.setName(NOMBRE_HOJA);
  }
  if (hoja.getLastRow() === 0) {
    hoja.appendRow(["email", "fecha"]);
    hoja.getRange("B:B").setNumberFormat("@"); // columna fecha como texto
    hoja.setFrozenRows(1);
  }
  return hoja;
}

/** Respuesta JSON: { "status": "ok" | "duplicate" | "error" } */
function respuesta_(status) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: status }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Guarda una solicitud de demo en la pestaña "Demos empresas" (la crea con sus cabeceras si no existe).
 * Todas las celdas se escriben como TEXTO: así, aunque alguien escriba algo que empiece por "=", "+" o "@",
 * Sheets lo guarda como texto y nunca lo ejecuta como fórmula.
 */
function guardarDemoEmpresas_(d) {
  var email = String(d.correo || "").trim().toLowerCase(); // llega como «correo» para que la versión vieja del script no lo confunda con la lista de espera
  var nombre = recortar_(d.nombre);
  var empresa = recortar_(d.empresa);
  if (!email || email.indexOf("@") === -1 || !nombre || !empresa || !d.sector) {
    return respuesta_("error");
  }

  var hoja = obtenerHojaEmpresas_();
  var fecha = Utilities.formatDate(new Date(), ZONA_HORARIA, "dd/MM/yyyy HH:mm:ss");
  var fila = [
    fecha,
    recortar_(d.sector),
    recortar_(d.sectorOtro),
    nombre,
    empresa,
    email,
    recortar_(d.telefono),
    recortar_(d.origen),
    recortar_(d.segmento)
  ];
  var destino = hoja.getRange(hoja.getLastRow() + 1, 1, 1, COLUMNAS_EMPRESAS.length);
  destino.setNumberFormat("@"); // formato texto
  destino.setValues([fila]);
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok", accion: "empresas" }))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Texto sin espacios de más y con un máximo de 300 caracteres. */
function recortar_(valor) {
  return String(valor === undefined || valor === null ? "" : valor).trim().substring(0, 300);
}

/** Devuelve la pestaña "Demos empresas"; la crea con cabeceras si no existe. */
function obtenerHojaEmpresas_() {
  var libro = SpreadsheetApp.getActiveSpreadsheet();
  var hoja = libro.getSheetByName(NOMBRE_HOJA_EMPRESAS);
  if (!hoja) {
    hoja = libro.insertSheet(NOMBRE_HOJA_EMPRESAS);
  }
  if (hoja.getLastRow() === 0) {
    hoja.appendRow(COLUMNAS_EMPRESAS);
    hoja.getRange(1, 1, 1, COLUMNAS_EMPRESAS.length).setFontWeight("bold");
    hoja.setFrozenRows(1);
  }
  return hoja;
}
