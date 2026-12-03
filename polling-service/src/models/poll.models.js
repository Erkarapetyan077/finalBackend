const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Poll = sequelize.define("Poll", {
  question: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  options: {
    type: DataTypes.JSONB,
    allowNull: false,
  },

  allow_multiple: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },

  closes_at: {
    type: DataTypes.DATE,
    allowNull: true,
  },

  created_by: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  is_closed: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
});

module.exports = Poll;