document.addEventListener('DOMContentLoaded', () => {

  const cfgIntentos = document.getElementById('cfgIntentos');
  const cfgMin = document.getElementById('cfgMin');
  const cfgMax = document.getElementById('cfgMax');
  const btnGuardar = document.getElementById('btnGuardar');
  const cfgHint = document.getElementById('cfgHint');

  const labelIngresa = document.getElementById('labelIngresa');
  const inputNumero = document.getElementById('inputNumero');
  const btnJugar = document.getElementById('btnJugar');
  const intentosValue = document.getElementById('intentosValue');
  const progressFill = document.getElementById('progressFill');
  const resultEmoji = document.getElementById('resultEmoji');
  const resultTexto = document.getElementById('resultTexto');
  const resultCaption = document.getElementById('resultCaption');
  const historialBody = document.getElementById('historialBody');

  let intentosMax = 15;
  let min = 1;
  let max = 100;
  let numeroSecreto = null;
  let intentosUsados = 0;
  let juegoTerminado = false;
  let historial = [];

  function formatearFecha() {
    const ahora = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(ahora.getDate())}/${pad(ahora.getMonth() + 1)}/${ahora.getFullYear()} ${pad(ahora.getHours())}:${pad(ahora.getMinutes())}:${pad(ahora.getSeconds())}`;
  }

  function iniciarPartida() {
    numeroSecreto = Math.floor(Math.random() * (max - min + 1)) + min;
    intentosUsados = 0;
    juegoTerminado = false;
    historial = [];

    labelIngresa.textContent = `Ingresa un número (${min} - ${max})`;
    inputNumero.min = min;
    inputNumero.max = max;
    inputNumero.value = '';
    inputNumero.disabled = false;
    btnJugar.disabled = false;

    intentosValue.textContent = `0 / ${intentosMax}`;
    progressFill.style.width = '100%';

    resultEmoji.textContent = '🙂';
    resultTexto.textContent = 'Aún no hay resultado';
    resultTexto.classList.remove('stat-value-win', 'stat-value-lose');
    resultCaption.textContent = '¡Intenta adivinar el número secreto!';

    renderHistorial();
    inputNumero.focus();
  }

  function renderHistorial() {
    if (historial.length === 0) {
      historialBody.innerHTML = '<tr><td colspan="4" class="empty-row">Aún no hay intentos registrados.</td></tr>';
      return;
    }

    historialBody.innerHTML = historial.map((h, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${h.numero}</td>
        <td class="msg ${h.claseMsg}">${h.mensaje}</td>
        <td>${h.fecha}</td>
      </tr>
    `).join('');
  }

  function terminarJuego(gano) {
    juegoTerminado = true;
    inputNumero.disabled = true;
    btnJugar.disabled = true;

    if (gano) {
      resultEmoji.textContent = '🎉';
      resultTexto.textContent = '¡Ganaste!';
      resultTexto.classList.add('stat-value-win');
      resultCaption.textContent = `Adivinaste el número secreto: ${numeroSecreto}`;
    } else {
      resultEmoji.textContent = '😔';
      resultTexto.textContent = 'Sin intentos disponibles';
      resultTexto.classList.add('stat-value-lose');
      resultCaption.textContent = `El número secreto era: ${numeroSecreto}`;
    }
  }

  btnGuardar.addEventListener('click', () => {
    const nuevoIntentos = parseInt(cfgIntentos.value, 10);
    const nuevoMin = parseInt(cfgMin.value, 10);
    const nuevoMax = parseInt(cfgMax.value, 10);

    if (isNaN(nuevoIntentos) || nuevoIntentos < 1) {
      alert('Ingresa una cantidad válida de intentos máximos (mínimo 1).');
      return;
    }
    if (isNaN(nuevoMin) || isNaN(nuevoMax) || nuevoMin >= nuevoMax) {
      alert('El valor mínimo debe ser menor que el valor máximo.');
      return;
    }

    intentosMax = nuevoIntentos;
    min = nuevoMin;
    max = nuevoMax;

    cfgHint.textContent = '✔ Configuración guardada. Nueva partida iniciada.';
    iniciarPartida();
  });

  function jugarIntento() {
    if (juegoTerminado) return;

    const intento = parseInt(inputNumero.value, 10);

    if (isNaN(intento) || intento < min || intento > max) {
      alert(`Ingresa un número entre ${min} y ${max}.`);
      return;
    }

    intentosUsados++;
    intentosValue.textContent = `${intentosUsados} / ${intentosMax}`;
    progressFill.style.width = `${Math.max(0, 100 - (intentosUsados / intentosMax) * 100)}%`;

    let mensaje, claseMsg;
    if (intento === numeroSecreto) {
      mensaje = '✔ ¡Correcto! 🎉';
      claseMsg = 'msg-correct';
      historial.unshift({ numero: intento, mensaje, claseMsg, fecha: formatearFecha() });
      renderHistorial();
      terminarJuego(true);
      return;
    } else if (intento < numeroSecreto) {
      mensaje = '↓ Muy bajo';
      claseMsg = 'msg-low';
    } else {
      mensaje = '↑ Muy alto';
      claseMsg = 'msg-high';
    }

    historial.unshift({ numero: intento, mensaje, claseMsg, fecha: formatearFecha() });
    renderHistorial();

    inputNumero.value = '';
    inputNumero.focus();

    if (intentosUsados >= intentosMax) {
      terminarJuego(false);
    }
  }

  btnJugar.addEventListener('click', jugarIntento);
  inputNumero.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') jugarIntento();
  });

  iniciarPartida();
});