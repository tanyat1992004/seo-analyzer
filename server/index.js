const express = require("express");
const cors = require("cors");
const axios = require("axios");
const cheerio = require("cheerio");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/analyze", async (req, res) => {
  const { url } = req.body;

  try {
    const { data } = await axios.get(url);
    const $ = cheerio.load(data);

    const result = {
      title: $("title").text(),
      metaDescription: $('meta[name="description"]').attr("content") || "Not Found",
      h1: $("h1").first().text() || "Not Found",
      images: $("img").length,
      links: $("a").length,
    };

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Website analysis failed" });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});