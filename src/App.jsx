import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);

  const analyzeSEO = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/analyze", {
        url,
      });
      setResult(res.data);
    } catch (err) {
      alert("Analysis failed!");
    }
  };

  return (
    <div className="container">
      <h1>SEO Analyzer</h1>
      <p>Analyze your website SEO in seconds</p>

      <input
        type="text"
        placeholder="Enter Website URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button onClick={analyzeSEO}>Analyze SEO</button>

      {result && (
        <div className="result">
          <h2>SEO Report</h2>
          <p><b>Title:</b> {result.title}</p>
          <p><b>Description:</b> {result.metaDescription}</p>
          <p><b>H1:</b> {result.h1}</p>
          <p><b>Images:</b> {result.images}</p>
          <p><b>Links:</b> {result.links}</p>
        </div>
      )}
    </div>
  );
}

export default App;npm run dev