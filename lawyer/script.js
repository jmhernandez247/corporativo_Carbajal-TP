document.addEventListener("DOMContentLoaded", () => {
  // 1. Referencias a los elementos del DOM implicados en el copiado de datos
  const copyAddressBtn = document.getElementById("copy-address-btn");
  const statusMessageEl = document.getElementById("status-message");

  // 2. Bloque exacto de información de contacto a copiar al portapapeles
  const contactDataToCopy = [
    "7751971630",
    "licyehimipcarbajal@gmail.com",
    "Blvd.pleasenton",
    "Zona en Condominios",
    "Edificio San Luis Depto. 4 Col. Nuevo Tulancingo;",
    "Tulancingo, Hidalgo."
  ].join("\n");

  let clearMessageTimeout = null;

  // 3. Muestra un mensaje temporal de estado y reinicia el contador si se vuelve a pulsar
  function showStatusMessage(message) {
    if (!statusMessageEl) {
      return;
    }
    statusMessageEl.textContent = message;

    if (clearMessageTimeout) {
      clearTimeout(clearMessageTimeout);
    }

    clearMessageTimeout = setTimeout(() => {
      statusMessageEl.textContent = "";
    }, 3500);
  }

  // 4. Método alternativo con textarea oculto para navegadores o contextos sin Clipboard API
  function fallbackCopyText(text) {
    const tempTextarea = document.createElement("textarea");
    tempTextarea.value = text;
    tempTextarea.setAttribute("readonly", "");
    tempTextarea.style.position = "fixed";
    tempTextarea.style.left = "-9999px";
    document.body.appendChild(tempTextarea);
    tempTextarea.select();

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      copied = false;
    }

    document.body.removeChild(tempTextarea);
    return copied;
  }

  // 5. Copia el bloque completo de datos usando Clipboard API con respaldo automático
  async function copyContactData() {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(contactDataToCopy);
        showStatusMessage("Datos copiados al portapapeles.");
        return;
      } catch (error) {
        // Si falla la API moderna, intenta el método alternativo
      }
    }

    const didCopy = fallbackCopyText(contactDataToCopy);
    if (didCopy) {
      showStatusMessage("Datos copiados al portapapeles.");
    } else {
      showStatusMessage("No se pudieron copiar los datos automáticamente.");
    }
  }

  // 6. Registra el evento de clic en el botón de copiar datos
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener("click", copyContactData);
  }
});