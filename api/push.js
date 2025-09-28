// api/push.js
let last = null;

export default function handler(req, res) {
  if (req.method === "POST") {
    last = req.body || null;
    return res.status(200).json({ ok: true });
  }
  if (req.method === "GET") {
    return res.status(200).json(last || { entries: [] });
  }
  res.status(405).end();
}
