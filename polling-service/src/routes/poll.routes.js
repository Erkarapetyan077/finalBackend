
const express = require("express");
const router = express.Router();

const {
  createPoll,
  getPollById,
  getPollResults,
  closePoll,
} = require("../controllers/poll.controller");

const {
  castVote,
  changeVote,
} = require("../controllers/vote.controller");

router.post("/", createPoll);
router.get("/:id", getPollById);
router.get("/:id/results", getPollResults);
router.post("/:id/votes", castVote);
router.put("/:id/votes/:voter_id", changeVote);
router.post("/:id/close", closePoll);

module.exports = router;
