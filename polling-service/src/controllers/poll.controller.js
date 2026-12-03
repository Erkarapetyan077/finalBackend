
const pollService = require("../services/poll.service");
const {
  NotFoundError,
} = require("../errors/app.errors");

const createPoll = async (req, res) => {
  const poll = await pollService.createPoll(req.body);

  return res.status(201).json({
    message: "Poll created successfully",
    poll,
  });
};

const getPollById = async (req, res) => {
  const poll = await pollService.getPollById(req.params.id);

  if (!poll) {
    throw new NotFoundError("Poll not found");
  }

  return res.status(200).json({ poll });
};

const getPollResults = async (req, res) => {
  const results = await pollService.getPollResults(req.params.id);

  return res.status(200).json({
    results,
  });
};

const closePoll = async (req, res) => {
  const userId = req.get("user_id");

  const poll = await pollService.closePoll(
    req.params.id,
    userId
  );

  return res.status(200).json({
    message: "Poll closed successfully",
    poll,
  });
};

module.exports = {
  createPoll,
  getPollById,
  getPollResults,
  closePoll,
};
