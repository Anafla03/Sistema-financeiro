const Transacao = require('../models/Transacao');

module.exports = {
  async listar(req, res) {
    const transacoes = await Transacao.findAll({ include: ['usuario', 'categoria'] });
    return res.json(transacoes);
  },

  async criar(req, res) {
    try {
      const transacao = await Transacao.create(req.body);
      return res.status(201).json(transacao);
    } catch (err) {
      return res.status(400).json({ erro: 'Erro ao criar transação', detalhes: err.message });
    }
  }
};
