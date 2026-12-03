const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Vote = sequelize.define("Vote", {
  poll_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: "unique_vote_per_poll",
  },
  voter_id: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: "unique_vote_per_poll",
  },
  option_ids: {
    type: DataTypes.JSONB,
    allowNull: false,
  },
  voted_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
});

module.exports = Vote;
