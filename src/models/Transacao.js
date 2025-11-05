const { Model, DataTypes } = require('sequelize');

class Transacao extends Model {
  static init(sequelize) {
    super.init({
      descricao: { type: DataTypes.STRING, allowNull: false },
      data: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
      valor: { type: DataTypes.DECIMAL(10,2), allowNull: false },
      tipo: { type: DataTypes.INTEGER, allowNull: false }
    }, { sequelize, modelName: 'transacoes' });
  }

  static associate(models) {
    this.belongsTo(models.usuarios, { foreignKey: 'usuarios_id', as: 'usuario' });
    this.belongsTo(models.categorias, { foreignKey: 'categorias_id', as: 'categoria' });
  }
}

module.exports = Transacao;
