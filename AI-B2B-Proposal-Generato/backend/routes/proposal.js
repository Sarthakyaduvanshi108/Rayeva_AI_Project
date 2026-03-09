const express = require("express");
const router = express.Router();
const { generateProposal } = require("../controllers/proposalController");

router.post("/generate-proposal", generateProposal);

module.exports = router;
