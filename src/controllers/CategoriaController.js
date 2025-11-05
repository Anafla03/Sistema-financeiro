const Categoria = require('../models/Categoria');

module.exports = {
  async listar(req, res) {
    const categorias = await Categoria.findAll();
    return res.json(categorias);
  },

  async criar(req, res) {
    try {
      const categoria = await Categoria.create(req.body);
      return res.status(201).json(categoria);
    } catch (err) {
      return res.status(400).json({ erro: 'Erro ao criar categoria', detalhes: err.message });
    }
  }
};
