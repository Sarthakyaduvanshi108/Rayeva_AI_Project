const mongoose = require("mongoose");

const ProposalSchema = new mongoose.Schema({
  budget: Number,
  requirements: String,
  proposalJSON: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Proposal", ProposalSchema);

