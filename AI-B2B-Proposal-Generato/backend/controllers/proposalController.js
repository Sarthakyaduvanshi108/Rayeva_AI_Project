const OpenAI = require("openai");
const Proposal = require("../models/proposal");

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

exports.generateProposal = async (req, res) => {
  try {
    const { budget, requirements } = req.body;

    if (!budget || !requirements) {
      return res.status(400).json({ error: "Budget and requirements are required." });
    }

    const prompt = `
    Generate a sustainable product proposal.
    Budget: ${budget}
    Requirements: ${requirements}
    Output JSON with product mix, budget allocation, cost breakdown, and impact summary.
    `;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const proposal = response.choices?.[0]?.message?.content || "No proposal generated.";

    // Save to DB (optional)
    const newProposal = new Proposal({
      budget,
      requirements,
      proposalJSON: proposal
    });
    await newProposal.save();

    res.json({ proposal });
  } catch (error) {
    console.error("OpenAI API Error:", error);
    res.status(500).json({ error: error.message });
  }
};
