function calcular() {
  const volume = Number(document.getElementById('volume').value);
  const tempoHoras = Number(document.getElementById('tempo').value);
  const fator = Number(document.getElementById('tipo').value);
  const resultadoDiv = document.getElementById('resultado');

  resultadoDiv.classList.remove('erro');

  if (!volume || !tempoHoras || !fator) {
    resultadoDiv.classList.add('erro');
    resultadoDiv.innerText = '⚠️ Preencha todos os campos corretamente.';
    resultadoDiv.style.display = 'block';
    return;
  }

  if (volume <= 0 || tempoHoras <= 0) {
    resultadoDiv.classList.add('erro');
    resultadoDiv.innerText = '⚠️ Os valores devem ser maiores que zero.';
    resultadoDiv.style.display = 'block';
    return;
  }

  const tempoMin = tempoHoras * 60;
  const gotasMin = (volume * fator) / tempoMin;
  const gotasArredondadas = Math.round(gotasMin);

  resultadoDiv.innerHTML = `
    <div style="font-size: 32px; margin-bottom: 12px; color: #1d4ed8;">
      ${gotasArredondadas}
    </div>
    <div style="font-size: 18px; font-weight: 600; color: #3b82f6;">
      gotas por minuto
    </div>
    <div style="font-size: 15px; color: #64748b; margin-top: 12px;">
      ${fator === 20 ? 'Macrogotas' : 'Microgotas'} • ${volume} mL em ${tempoHoras} hora${tempoHoras > 1 ? 's' : ''}
    </div>
  `;

  resultadoDiv.style.display = 'block';
}

function resetar() {
  document.getElementById('volume').value = '';
  document.getElementById('tempo').value = '';
  document.getElementById('tipo').value = '';
  document.getElementById('resultado').style.display = 'none';
}

document.addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    calcular();
  }
});
