const voteService = require("../services/vote.service");

const castVote = async (req, res) => {
  const vote = await voteService.castVote(req.params.id, req.body);

  return res.status(201).json({ message: "Vote submitted successfully", vote });
};

const changeVote = async (req, res) => {
  const vote = await voteService.changeVote(
    req.params.id,
    req.params.voter_id,
    req.body,
  );

  return res.status(200).json({ message: "Vote updated successfully", vote });
};

module.exports = {
  castVote,
  changeVote,
};
