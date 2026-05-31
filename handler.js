'use strict';

// Endpoint 1: POST /login
module.exports.login = async (event) => {
  try {
    const body = JSON.parse(event.body);

    // Simulamos validación
    if (body.username === 'admin' && body.password === '1234') {
      return {
        statusCode: 200,
        body: JSON.stringify({ message: "Login correcto (Serverless)", token: "jwt-token-simulado" })
      };
    } else {
      return {
        statusCode: 401,
        body: JSON.stringify({ error: "Credenciales incorrectas" })
      };
    }
  } catch (e) {
    return { statusCode: 400, body: JSON.stringify({ error: "Petición mal formada" }) };
  }
};

// Endpoint 2: GET /users
module.exports.users = async (event) => {
  // Simulamos datos que vendrían de DynamoDB o tu BD PHP
  const usuarios = [
    { id: 1, username: "admin", role: "administrator" },
    { id: 2, username: "angel", role: "user" }
  ];

  return {
    statusCode: 200,
    body: JSON.stringify({ message: "Lista de usuarios", data: usuarios })
  };
};
