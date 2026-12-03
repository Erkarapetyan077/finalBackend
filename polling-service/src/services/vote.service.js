const { Poll, Vote } = require("../models");
const {
  ValidationError,
  NotFoundError,
  ConflictError,
} = require("../errors/app.errors");

const validateVoteOptions = (poll, optionIds) => {
  if (!Array.isArray(optionIds) || optionIds.length === 0) {
    throw new ValidationError("At least one option must be selected");
  }

  if (!poll.allow_multiple && optionIds.length !== 1) {
    throw new ValidationError("Only one option is allowed");
  }

  const validOptionIds = poll.options.map((option) => option.id);
  const hasInvalidOption = optionIds.some((id) => !validOptionIds.includes(id));

  if (hasInvalidOption) {
    throw new ValidationError("Invalid option ID");
  }
};

const getOpenPoll = async (pollId) => {
  const poll = await Poll.findByPk(pollId);

  if (!poll) {
    throw new NotFoundError("Poll not found");
  }

  if (
    poll.is_closed ||
    (poll.closes_at && new Date(poll.closes_at) <= new Date())
  ) {
    throw new ConflictError("Poll is closed");
  }

  return poll;
};

const castVote = async (pollId, data) => {
  const { voter_id, option_ids } = data;
  const poll = await getOpenPoll(pollId);

  validateVoteOptions(poll, option_ids);

  const existingVote = await Vote.findOne({
    where: { poll_id: pollId, voter_id },
  });

  if (existingVote) {
    throw new ConflictError("You have already voted");
  }

  return Vote.create({ poll_id: pollId, voter_id, option_ids });
};

const changeVote = async (pollId, voterId, data) => {
  const { option_ids } = data;
  const poll = await getOpenPoll(pollId);

  validateVoteOptions(poll, option_ids);

  const vote = await Vote.findOne({
    where: { poll_id: pollId, voter_id: voterId },
  });

  if (!vote) {
    throw new NotFoundError("Vote not found");
  }

  vote.option_ids = option_ids;
  vote.voted_at = new Date();
  await vote.save();

  return vote;
};

module.exports = {
  castVote,
  changeVote,
};
