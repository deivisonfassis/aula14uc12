const fs = require('node:fs');
const path = require('node:path');

function isEnabled(flagName) {
  const flags = JSON.parse(fs.readFileSync(path.join(__dirname, 'flags.json'), 'utf8'));
  return Boolean(flags[flagName]);
}

function calcularPreco(valor) {
  if (isEnabled('NOVO_CALCULO_DESCONTO')) {
    return valor * 0.85; // Nova regra experimental
  }
  return valor * 0.90; // Fallback estável!
}

console.log('Preço calculado:', calcularPreco(100));
console.log('Altere flags.json para true/false e rode novamente sem mudar o código!');
