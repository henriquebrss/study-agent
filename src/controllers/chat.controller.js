const { generateStudyResponse } = require("../services/ai.service");

async function sendMessage(req, res) {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        error: "A mensagem é obrigatória."
      });
    }

   const response = await generateStudyResponse(message);

    return res.json({
      message: response
    });
  } catch (error) {
    console.error("Erro no chat:", error);

    return res.status(500).json({
      error: "Erro ao processar a mensagem."
    });
  }
}

module.exports = {
  sendMessage
};