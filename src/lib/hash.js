const bcrypt = require("bcryptjs");

async function hashPassword(password) {
  const salt = await bcrypt.genSalt(10); // Gera um salt com 10 rodadas de processamento
  return bcrypt.hash(password, salt); // Retorna a hash da senha, embaralha a senha com o salt
}

function comparePassword(password, hash) { // Compara a senha fornecida com a hash armazenada
  return bcrypt.compare(password, hash); // Retorna true se a senha corresponder à hash, caso contrário, retorna false
}

module.exports = { hashPassword, comparePassword };
