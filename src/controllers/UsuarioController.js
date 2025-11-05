const Usuario = require('../models/Usuario');

module.exports = {
  async listar(req, res) {
    const usuarios = await Usuario.findAll();
    return res.json(usuarios);
  },

  async criar(req, res) {
    try {
      const usuario = await Usuario.create(req.body);
      return res.status(201).json(usuario);
    } catch (err) {
      return res.status(400).json({ erro: 'Erro ao criar usuário', detalhes: err.message });
    }
  }
};
