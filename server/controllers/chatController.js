import { runAgent } from '../services/agentService.js';

export async function sendMessage(req, res, next) {
  try {
    const { message } = req.body;
    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Pesan tidak boleh kosong.' });
    }
    const reply = await runAgent(message.trim());
    res.json(reply);
  } catch (error) {
    next(error);
  }
}
