const button = document.getElementById("calcular");
const resultado = document.getElementById("resultado");

button.addEventListener("click", () => {
  const banho = parseFloat(document.getElementById("banho").value) || 0;
  const louca = parseFloat(document.getElementById("louca").value) || 0;
  const roupas = parseFloat(document.getElementById("roupas").value) || 0;
  const dentes = parseFloat(document.getElementById("dentes").value) || 0;

  const banhoLitros = banho * 9;
  const loucaLitros = louca * 15;
  const roupasLitros = roupas * 60;
  const dentesLitros = dentes * 2;

  const consumoDiario = banhoLitros + loucaLitros + roupasLitros + dentesLitros;
  const consumoSemanal = consumoDiario * 7;
  const consumoMensal = consumoDiario * 30;

  let dicas = [];
  if (banho > 5)
    dicas.push("Reduza alguns minutos do banho para economizar água.");
  if (louca > 2)
    dicas.push(
      "Evite lavar a louça várias vezes; use a máquina ou lave com água controlada."
    );
  if (roupas > 1)
    dicas.push(
      "Espere acumular mais roupas para usar a máquina de forma eficiente."
    );
  if (dentes > 2) dicas.push("Feche a torneira enquanto escova os dentes.");

  resultado.innerHTML = `
    <p><strong>Consumo diário:</strong> ${consumoDiario.toFixed(1)} litros</p>
    <p><strong>Consumo semanal:</strong> ${consumoSemanal.toFixed(1)} litros</p>
    <p><strong>Consumo mensal:</strong> ${consumoMensal.toFixed(1)} litros</p>
    ${
      dicas.length
        ? "<p><strong>Dicas para economizar:</strong></p>" +
          dicas.map((d) => `<div class="dica">${d}</div>`).join("")
        : ""
    }
  `;
});
