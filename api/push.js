// api/push.js
let entries = [];

export default function handler(req, res) {
  if (req.method === "POST") {
    const newEntry = req.body;
    if (newEntry) {
      // Marca o timestamp no momento do push
      newEntry.timestamp = Date.now();

      // Adiciona no topo da lista
      entries.unshift(newEntry);

      // Limita para não crescer infinito
      if (entries.length > 100) {
        entries.pop();
      }
    }
    return res.status(200).json({ ok: true });
  }

  if (req.method === "GET") {
    return res.status(200).json({ entries });
  }

  res.status(405).end();
}
