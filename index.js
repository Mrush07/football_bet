import express from "express";

const app = express();

// Healthcheck – Render sprawdza endpoint "/"
app.get("/", (req, res) => res.send("OK"));

app.get("/scorers", async (req, res) => {
  try {
    const resp = await fetch("https://api.football-data.org/v4/competitions/SA/scorers", {
      headers: { "X-Auth-Token": process.env.FOOTBALL_API_KEY }
    });

    if (!resp.ok) {
      const text = await resp.text();
      return res.status(resp.status).send(text);
    }

    const data = await resp.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Proxy listening on ${PORT}`));
