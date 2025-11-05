const Sequelize = require('sequelize');
const dbConfig = require('../config/database');

const Usuario = require('../models/Usuario');
const Categoria = require('../models/Categoria');
const Transacao = require('../models/Transacao');

const connection = new Sequelize(dbConfig);

Usuario.init(connection);
Categoria.init(connection);
Transacao.init(connection);

Transacao.associate(connection.models);

module.exports = connection;
