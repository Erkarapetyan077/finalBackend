
const { Poll, Vote } = require("../models");
const {
  ValidationError,
  NotFoundError,
  ForbiddenError,
} = require("../errors/app.errors");

const createPoll = async (data) => {
  const { question, options, allow_multiple, closes_at, created_by } = data;

  if (!Array.isArray(options) || options.length < 2 || options.length > 10) {
    throw new ValidationError("Poll must have 2-10 options");
  }

  const optionTexts = options.map((option) =>
    option.text.trim().toLowerCase()
  );

  if (new Set(optionTexts).size !== optionTexts.length) {
    throw new ValidationError("Option texts must be unique");
  }

  const poll = await Poll.create({
    question,
    options,
    allow_multiple,
    closes_at,
    created_by,
  });

  return poll;
};

const getPollById = async (id) => {
  const poll = await Poll.findByPk(id);

  return poll;
};

const getPollResults = async (pollId) => {
  const poll = await Poll.findByPk(pollId);

  if (!poll) {
    throw new NotFoundError("Poll not found");
  }

  const votes = await Vote.findAll({
    where: {
      poll_id: pollId,
    },
  });

  const totalVoters = votes.length;

  const results = poll.options.map((option) => {
    const count = votes.filter((vote) =>
      vote.option_ids.includes(option.id)
    ).length;

    const percentage = totalVoters
      ? Number(((count / totalVoters) * 100).toFixed(1))
      : 0;

    return {
      option_id: option.id,
      option_text: option.text,
      votes: count,
      percentage,
    };
  });

  return {
    poll_id: poll.id,
    question: poll.question,
    total_voters: totalVoters,
    results,
  };
};

const closePoll = async (pollId, userId) => {
  const poll = await Poll.findByPk(pollId);

  if (!poll) {
    throw new NotFoundError("Poll not found");
  }

  if (poll.created_by !== userId) {
    throw new ForbiddenError("Only the poll creator can close it");
  }

  poll.is_closed = true;
  await poll.save();

  return poll;
};

module.exports = {
  createPoll,
  getPollById,
  getPollResults,
  closePoll,
};
