/**
 * Lista de espera de Hommi: recibe emails desde la landing y los guarda en esta hoja.
 *
 * La hoja tiene dos columnas: "email" y "fecha" (fecha y hora de registro, hora de Madrid).
 *
 * CONFIGURACIÓN (una sola vez):
 *   1. En el editor de Apps Script: Configuración del proyecto (rueda dentada) > Propiedades del script
 *      > Añadir propiedad: nombre WAITLIST_SECRET, valor = el token secreto que también pones en .env.local.
 *   2. Implementar > Nueva implementación > Aplicación web.
 *      Ejecutar como: Yo. Quién tiene acceso: Cualquier usuario.
 *   3. Copia la URL que termina en /exec y ponla en WAITLIST_SCRIPT_URL.
 */

var NOMBRE_HOJA = "Lista de espera"; // si no existe, se crea
var ZONA_HORARIA = "Europe/Madrid";

/** Recibe un POST con { token, email }. Responde siempre con JSON: ok | duplicate | error. */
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
