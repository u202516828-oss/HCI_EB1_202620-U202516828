document.addEventListener("DOMContentLoaded", () => {
  const announcer = document.getElementById("status-announcer");

  function announce(message) {
    if (announcer) {
      announcer.textContent = message;
    }
  }

  /* ========================================================================
     SEGMENTO 1: JÓVENES TRABAJADORES Y ESTUDIANTES
     ======================================================================== */
  // 1. Buscador y chips de eficiencia (Heurística 7)
  const formBusquedaSeg1 = document.getElementById("form-busqueda-seg1");
  if (formBusquedaSeg1) {
    formBusquedaSeg1.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = document.getElementById("input-buscar-doctor").value.trim();
      announce(q ? `Mostrando médicos disponibles para "${q}".` : "Mostrando todos los médicos disponibles hoy.");
    });
  }

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const pressed = chip.getAttribute("aria-pressed") === "true";
      chip.setAttribute("aria-pressed", String(!pressed));
      chip.classList.toggle("active", !pressed);
      announce(`Filtro rápido "${chip.dataset.chip}" ${!pressed ? "activado" : "desactivado"}.`);
    });
  });

  // 2. Orientador de Especialidad IA (Explicabilidad y control manual)
  const btnAnalizarSintomas = document.getElementById("btn-analizar-sintomas");
  const valorSugerenciaIa = document.getElementById("valor-sugerencia-ia");
  const textareaSintomas = document.getElementById("textarea-sintomas");

  if (btnAnalizarSintomas && valorSugerenciaIa && textareaSintomas) {
    btnAnalizarSintomas.addEventListener("click", () => {
      const texto = textareaSintomas.value.toLowerCase();
      if (texto.includes("piel") || texto.includes("mancha")) {
        valorSugerenciaIa.innerHTML = "<strong>Dermatología</strong> (94% compatibilidad)";
      } else if (texto.includes("fiebre") || texto.includes("garganta")) {
        valorSugerenciaIa.innerHTML = "<strong>Medicina General</strong> (95% compatibilidad)";
      } else {
        valorSugerenciaIa.innerHTML = "<strong>Neurología</strong> (92% compatibilidad)";
      }
      announce(`Análisis IA completado: ${valorSugerenciaIa.textContent}. Puedes cambiar la especialidad manualmente.`);
    });
  }

  const btnPorqueSugerencia = document.getElementById("btn-porque-sugerencia");
  const drawerPorqueIa = document.getElementById("drawer-porque-ia");
  if (btnPorqueSugerencia && drawerPorqueIa) {
    btnPorqueSugerencia.addEventListener("click", () => {
      const expanded = btnPorqueSugerencia.getAttribute("aria-expanded") === "true";
      btnPorqueSugerencia.setAttribute("aria-expanded", String(!expanded));
      drawerPorqueIa.hidden = expanded;
    });
  }

  const btnElegirManual = document.getElementById("btn-elegir-manual");
  const drawerManualIa = document.getElementById("drawer-manual-ia");
  const selectEspecialidadManual = document.getElementById("select-especialidad-manual");

  if (btnElegirManual && drawerManualIa) {
    btnElegirManual.addEventListener("click", () => {
      const expanded = btnElegirManual.getAttribute("aria-expanded") === "true";
      btnElegirManual.setAttribute("aria-expanded", String(!expanded));
      drawerManualIa.hidden = expanded;
    });
  }

  if (selectEspecialidadManual && valorSugerenciaIa) {
    selectEspecialidadManual.addEventListener("change", () => {
      const elegida = selectEspecialidadManual.value;
      valorSugerenciaIa.innerHTML = `<strong>${elegida}</strong> (Seleccionado manualmente por el usuario)`;
      document.querySelectorAll(".doc-esp").forEach((el) => {
        el.textContent = elegida;
      });
      announce(`Especialidad cambiada manualmente a ${elegida}.`);
    });
  }

  // 3. Selección de horario y Reserva en 1 Clic
  let selectedDoctor = "Dr. Carlos Mendoza";
  let selectedTime = "3:15 PM";
  let selectedPrice = "55.00";

  const slotButtons = document.querySelectorAll(".slot-btn");
  const precioReservaBtn = document.getElementById("precio-reserva-btn");

  slotButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      slotButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");

      selectedDoctor = btn.dataset.doctor;
      selectedTime = btn.dataset.time;
      selectedPrice = btn.dataset.price;

      if (precioReservaBtn) {
        precioReservaBtn.textContent = `S/ ${selectedPrice}`;
      }
      announce(`Horario seleccionado: ${selectedTime} con ${selectedDoctor} (Tarifa S/ ${selectedPrice}).`);
    });
  });

  const btnReservarUnClic = document.getElementById("btn-reservar-un-clic");
  const estadoHoraCita = document.getElementById("estado-hora-cita");
  const textoConfirmacionCita = document.getElementById("texto-confirmacion-cita");

  if (btnReservarUnClic) {
    btnReservarUnClic.addEventListener("click", () => {
      if (estadoHoraCita) {
        estadoHoraCita.textContent = `(Confirmada - ${selectedTime} · ${selectedDoctor})`;
      }
      if (textoConfirmacionCita) {
        textoConfirmacionCita.innerHTML = `<strong>✔ Cita #408 confirmada</strong> con ${selectedDoctor} a las ${selectedTime}.`;
      }
      announce(`Reserva confirmada en 1 clic con ${selectedDoctor} a las ${selectedTime}.`);
    });
  }

  /* ========================================================================
     SEGMENTO 2: CUIDADORES Y PADRES DE FAMILIA
     ======================================================================== */
  const btnPerfilMateo = document.getElementById("btn-perfil-mateo");
  const btnPerfilCarlos = document.getElementById("btn-perfil-carlos");
  const subtituloAgendaIa = document.getElementById("subtitulo-agenda-ia");
  const listaAgendaIa = document.getElementById("lista-agenda-ia");
  const nombreCalendarioActivo = document.getElementById("nombre-calendario-activo");
  const textoAlertaDosis = document.getElementById("texto-alerta-dosis");

  function cambiarPerfilFamiliar(perfil) {
    if (!btnPerfilMateo || !btnPerfilCarlos) return;
    if (perfil === "mateo") {
      btnPerfilMateo.classList.add("active");
      btnPerfilMateo.setAttribute("aria-pressed", "true");
      btnPerfilMateo.textContent = "✓ Mateo - Hijo (8 años)";

      btnPerfilCarlos.classList.remove("active");
      btnPerfilCarlos.setAttribute("aria-pressed", "false");
      btnPerfilCarlos.textContent = "Carlos - Padre (74 años)";

      if (subtituloAgendaIa) subtituloAgendaIa.textContent = "Agenda IA - Cuidados de Mateo";
      if (nombreCalendarioActivo) nombreCalendarioActivo.textContent = "Mateo P.";
      if (listaAgendaIa) {
        listaAgendaIa.innerHTML = `
          <li><label class="req-check"><input type="checkbox" checked><span>09:00 AM - Vitamina D (Gotas)</span></label></li>
          <li><span class="agenda-bullet">• 11:30 AM - Control Pediatría (Dra. Vega)</span></li>
          <li><span class="agenda-bullet">• 05:00 PM - Refuerzo Vacuna Influenza</span></li>
        `;
      }
      if (textoAlertaDosis) {
        textoAlertaDosis.innerHTML = '<span aria-hidden="true">⚠️</span> <strong>ALERTA:</strong> Control pediátrico de Mateo hoy a las 11:30 AM';
      }
      announce("Perfil familiar cambiado a Mateo - Hijo (8 años).");
    } else {
      btnPerfilCarlos.classList.add("active");
      btnPerfilCarlos.setAttribute("aria-pressed", "true");
      btnPerfilCarlos.textContent = "✓ Carlos - Padre (74 años)";

      btnPerfilMateo.classList.remove("active");
      btnPerfilMateo.setAttribute("aria-pressed", "false");
      btnPerfilMateo.textContent = "Mateo - Hijo (8 años)";

      if (subtituloAgendaIa) subtituloAgendaIa.textContent = "Agenda IA - Cuidados de Carlos";
      if (nombreCalendarioActivo) nombreCalendarioActivo.textContent = "Carlos P.";
      if (listaAgendaIa) {
        listaAgendaIa.innerHTML = `
          <li><label class="req-check"><input type="checkbox" checked><span>08:30 AM - Tomar Enalapril (10mg)</span></label></li>
          <li><span class="agenda-bullet">• 10:00 AM - Cita Dr. Silva (Cardiología)</span></li>
          <li><span class="agenda-bullet">• 04:00 PM - Control de Presión</span></li>
        `;
      }
      if (textoAlertaDosis) {
        textoAlertaDosis.innerHTML = '<span aria-hidden="true">⚠️</span> <strong>ALERTA:</strong> Dosis de Metformina en 1 hora (03:30 PM)';
      }
      announce("Perfil familiar cambiado a Carlos - Padre (74 años).");
    }
  }

  if (btnPerfilMateo) btnPerfilMateo.addEventListener("click", () => cambiarPerfilFamiliar("mateo"));
  if (btnPerfilCarlos) btnPerfilCarlos.addEventListener("click", () => cambiarPerfilFamiliar("carlos"));

  // Controles Agenda IA y Alerta de dosis
  const btnAjustarPrioridades = document.getElementById("btn-ajustar-prioridades");
  const drawerPrioridadesSeg2 = document.getElementById("drawer-prioridades-seg2");
  if (btnAjustarPrioridades && drawerPrioridadesSeg2) {
    btnAjustarPrioridades.addEventListener("click", () => {
      const expanded = btnAjustarPrioridades.getAttribute("aria-expanded") === "true";
      btnAjustarPrioridades.setAttribute("aria-expanded", String(!expanded));
      drawerPrioridadesSeg2.hidden = expanded;
    });
  }

  const btnRechazarSugerenciaSeg2 = document.getElementById("btn-rechazar-sugerencia-seg2");
  if (btnRechazarSugerenciaSeg2) {
    btnRechazarSugerenciaSeg2.addEventListener("click", () => {
      announce("Sugerencia de reorganización IA rechazada. Se mantiene el horario original.");
    });
  }

  const btnConfirmarToma = document.getElementById("btn-confirmar-toma");
  const btnPosponerToma = document.getElementById("btn-posponer-toma");
  if (btnConfirmarToma && textoAlertaDosis) {
    btnConfirmarToma.addEventListener("click", () => {
      textoAlertaDosis.innerHTML = '<span aria-hidden="true">✔</span> <strong>CONFIRMADO:</strong> Dosis registrada en el historial familiar.';
      announce("Toma de medicamento confirmada.");
    });
  }
  if (btnPosponerToma && textoAlertaDosis) {
    btnPosponerToma.addEventListener("click", () => {
      textoAlertaDosis.innerHTML = '<span aria-hidden="true">🕒</span> <strong>POSPUESTO:</strong> Recordatorio reprogramado en 15 minutos.';
      announce("Recordatorio pospuesto 15 minutos.");
    });
  }

  // Drawers de Privacidad en Segmento 2
  const btnEditarPermisosSeg2 = document.getElementById("btn-editar-permisos-seg2");
  const drawerPermisosSeg2 = document.getElementById("drawer-permisos-seg2");
  if (btnEditarPermisosSeg2 && drawerPermisosSeg2) {
    btnEditarPermisosSeg2.addEventListener("click", () => {
      const expanded = btnEditarPermisosSeg2.getAttribute("aria-expanded") === "true";
      btnEditarPermisosSeg2.setAttribute("aria-expanded", String(!expanded));
      drawerPermisosSeg2.hidden = expanded;
    });
  }

  const btnHistorialAccesosSeg2 = document.getElementById("btn-historial-accesos-seg2");
  const drawerHistorialSeg2 = document.getElementById("drawer-historial-seg2");
  if (btnHistorialAccesosSeg2 && drawerHistorialSeg2) {
    btnHistorialAccesosSeg2.addEventListener("click", () => {
      const expanded = btnHistorialAccesosSeg2.getAttribute("aria-expanded") === "true";
      btnHistorialAccesosSeg2.setAttribute("aria-expanded", String(!expanded));
      drawerHistorialSeg2.hidden = expanded;
    });
  }

  /* ========================================================================
     SEGMENTO 3: ADULTOS MAYORES Y ACCESIBILIDAD WCAG 2.2
     ======================================================================== */
  const btnTextoGrande = document.getElementById("btn-texto-grande");
  if (btnTextoGrande) {
    btnTextoGrande.addEventListener("click", () => {
      const active = document.documentElement.classList.toggle("large-text");
      btnTextoGrande.setAttribute("aria-pressed", String(active));
      announce(active ? "Texto grande activado." : "Tamaño de texto normal restaurado.");
    });
  }

  const btnAltoContraste = document.getElementById("btn-alto-contraste");
  if (btnAltoContraste) {
    btnAltoContraste.addEventListener("click", () => {
      const active = document.body.classList.toggle("high-contrast");
      btnAltoContraste.setAttribute("aria-pressed", String(active));
      announce(active ? "Modo Alto Contraste activado." : "Modo Alto Contraste desactivado.");
    });
  }

  const btnAyudaPasos = document.getElementById("btn-ayuda-pasos");
  const cajaAyudaPasos = document.getElementById("caja-ayuda-pasos");
  if (btnAyudaPasos && cajaAyudaPasos) {
    btnAyudaPasos.addEventListener("click", () => {
      const expanded = btnAyudaPasos.getAttribute("aria-expanded") === "true";
      btnAyudaPasos.setAttribute("aria-expanded", String(!expanded));
      cajaAyudaPasos.hidden = expanded;
    });
  }

  // Síntesis de voz accesible (Web Speech API con respaldo ARIA)
  function leerEnVozAlta(texto) {
    announce(`Lectura en voz alta: ${texto}`);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(texto);
      utterance.lang = "es-PE";
      window.speechSynthesis.speak(utterance);
    }
  }

  const btnEscucharPantalla = document.getElementById("btn-escuchar-pantalla");
  if (btnEscucharPantalla) {
    btnEscucharPantalla.addEventListener("click", () => {
      leerEnVozAlta(
        "Paso 1 de 3: Revisa tus exámenes. Resultado de laboratorio: Glucosa en ayunas 142 miligramos por decilitro, nivel alto."
      );
    });
  }

  const btnEscucharExplicacion = document.getElementById("btn-escuchar-explicacion");
  const parrafoExplicacionSimple = document.getElementById("parrafo-explicacion-simple");
  if (btnEscucharExplicacion && parrafoExplicacionSimple) {
    btnEscucharExplicacion.addEventListener("click", () => {
      leerEnVozAlta(parrafoExplicacionSimple.textContent);
    });
  }

  // Simulación de consulta por voz y Switch ON/OFF de IA
  const btnHablarConsultar = document.getElementById("btn-hablar-consultar");
  const textareaConsultaVoz = document.getElementById("textarea-consulta-voz");
  if (btnHablarConsultar && textareaConsultaVoz) {
    btnHablarConsultar.addEventListener("click", () => {
      btnHablarConsultar.setAttribute("aria-pressed", "true");
      announce("Escuchando consulta por voz...");
      setTimeout(() => {
        textareaConsultaVoz.value =
          "Explícame qué significa Glucosa 142 mg/dL en mi examen de sangre del 15 de Octubre y qué debo comer.";
        btnHablarConsultar.setAttribute("aria-pressed", "false");
        announce("Consulta transcrita. Puedes editar el texto en el cuadro si deseas.");
      }, 1000);
    });
  }

  const btnSwitchIaVoz = document.getElementById("btn-switch-ia-voz");
  const badgeSwitchIa = document.getElementById("badge-switch-ia");
  const textoEstadoSwitchIa = document.getElementById("texto-estado-switch-ia");
  if (btnSwitchIaVoz && badgeSwitchIa && textoEstadoSwitchIa) {
    btnSwitchIaVoz.addEventListener("click", () => {
      const checked = btnSwitchIaVoz.getAttribute("aria-checked") === "true";
      const next = !checked;
      btnSwitchIaVoz.setAttribute("aria-checked", String(next));
      badgeSwitchIa.textContent = next ? "ON" : "OFF";
      textoEstadoSwitchIa.textContent = next ? "Asistente IA por Voz Activo" : "Asistente IA por Voz Apagado";
      announce(next ? "Asistente IA por voz encendido." : "Asistente IA por voz apagado por el usuario.");
    });
  }

  const btnExplicarSimple = document.getElementById("btn-explicar-simple");
  const cajaExplicacionSimple = document.getElementById("caja-explicacion-simple");
  if (btnExplicarSimple && cajaExplicacionSimple) {
    btnExplicarSimple.addEventListener("click", () => {
      const expanded = btnExplicarSimple.getAttribute("aria-expanded") === "true";
      btnExplicarSimple.setAttribute("aria-expanded", String(!expanded));
      cajaExplicacionSimple.hidden = expanded;
    });
  }

  const btnVerInformePdf = document.getElementById("btn-ver-informe-pdf");
  if (btnVerInformePdf) {
    btnVerInformePdf.addEventListener("click", () => {
      announce("Mostrando vista previa verificada del informe original de laboratorio (15 Oct 2026).");
    });
  }
});