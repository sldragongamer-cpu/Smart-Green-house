let relayState = { relay1: false, relay2: false, relay3: false };

export default function handler(req, res) {
  if (req.method === "GET") {
    res.status(200).json(relayState);
  } else if (req.method === "POST") {
    relayState = req.body;
    res.status(200).json({ status: "updated" });
  }
}
