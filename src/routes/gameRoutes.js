const express = require("express");
const router = express.Router();

const GameController = require("../controllers/GameController");

router.post("/start", GameController.start);

router.post("/:gameId/reveal", GameController.reveal);

router.post("/:gameId/cashout", GameController.cashout);

module.exports = router;
