const Poll = require("./poll.models");
const Vote = require("./vote.models");

Poll.hasMany(Vote, {
  foreignKey: "poll_id",
  onDelete: "CASCADE",
});

Vote.belongsTo(Poll, {
  foreignKey: "poll_id",
});

module.exports = {
  Poll,
  Vote,
};
