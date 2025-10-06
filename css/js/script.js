// Validación simple + mensaje de éxito sin backend
const form = document.getElementById('form-estadia');
const statusEl = document.getElementById('form-status');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());

  // Validaciones mínimas
  if (!data.nombre || !data.matricula || !data.correo || !data.carrera || !data.mensaje) {
    statusEl.textContent = 'Por favor, completa todos los campos.';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.correo)) {
    statusEl.textContent = 'Correo institucional no válido.';
    return;
  }

  // Simulación de envío
  statusEl.textContent = 'Enviado ✅ (simulado). ¡Gracias por tu mensaje!';
  form.reset();

  // Si deseas enviar por correo con "mailto" (cliente de correo local):
  // window.location.href = `mailto:vinculacion@tu-institucion.edu.mx?subject=Solicitud de ${encodeURIComponent(data.nombre)}&body=${encodeURIComponent(data.mensaje)}`;
});
