'use strict';
const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, GetCommand, ScanCommand } = require("@aws-sdk/lib-dynamodb");

// Inicializamos la conexión con DynamoDB
const client = new DynamoDBClient({});
const dynamoDb = DynamoDBDocumentClient.from(client);
const USERS_TABLE = process.env.USERS_TABLE;

// Endpoint 1: POST /login
module.exports.login = async (event) => {
  try {
    const body = JSON.parse(event.body);
    const { username, password } = body;

    // Buscamos al usuario en DynamoDB
    const params = {
      TableName: USERS_TABLE,
      Key: { username: username },
    };

    const { Item } = await dynamoDb.send(new GetCommand(params));

    // Comprobamos si existe y la contraseña coincide
    if (Item && Item.password === password) {
      return {
        statusCode: 200,
        body: JSON.stringify({ 
          message: "Login correcto desde DynamoDB", 
          token: "jwt-token-generado", 
          role: Item.role 
        })
      };
    } else {
      return {
        statusCode: 401,
        body: JSON.stringify({ error: "Credenciales incorrectas" })
      };
    }
  } catch (error) {
    console.error(error);
    return { statusCode: 500, body: JSON.stringify({ error: "Error interno del servidor" }) };
  }
};

// Endpoint 2: GET /users
module.exports.users = async (event) => {
  try {
    // Escaneamos todos los registros de la tabla
    const params = { TableName: USERS_TABLE };
    const { Items } = await dynamoDb.send(new ScanCommand(params));

    // Filtramos las contraseñas por seguridad antes de devolver el JSON
    const safeItems = Items.map(user => {
        const { password, ...safeUser } = user;
        return safeUser;
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Lista de usuarios (DynamoDB)", data: safeItems })
    };
  } catch (error) {
    console.error(error);
    return { statusCode: 500, body: JSON.stringify({ error: "Error al recuperar la base de datos" }) };
  }
};
