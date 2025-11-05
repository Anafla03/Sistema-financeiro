const { Model, DataTypes } = require('sequelize');

class Categoria extends Model {
  static init(sequelize) {
    super.init({
      descricao: { type: DataTypes.STRING, allowNull: false },
      status: { type: DataTypes.INTEGER, defaultValue: 1 }
    }, { sequelize, modelName: 'categorias' });
  }
}

module.exports = Categoria;
