import knex from 'knex';
import { Model } from 'objection'; // 1. Importamos la clase Model de Objection

const knexConfig = require('../knexfile'); 

const environment = process.env.NODE_ENV || 'development';
const config = knexConfig[environment];

export const db = knex(config);

export default db;

// 2. ¡La línea mágica! Le decimos a todos los modelos de Objection que usen esta conexión
Model.knex(db);