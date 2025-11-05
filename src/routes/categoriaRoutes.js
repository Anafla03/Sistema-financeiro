const express = require('express');
const routes = express.Router();
const CategoriaController = require('../controllers/CategoriaController');

routes.get('/', CategoriaController.listar);
routes.post('/', CategoriaController.criar);

module.exports = routes;
