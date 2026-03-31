import React, { useState } from "react";
import html2canvas from "html2canvas";
import "./MemeGenerator.css";

function MemeGenerator() {
  const [image, setImage] = useState(null);
  const [topText, setTopText] = useState("");
  const [bottomText, setBottomText] = useState("");
  const [fontSize, setFontSize] = useState(36);
  const [color, setColor] = useState("#ffffff");

  const handleImageUpload = (e) => {
    setImage(URL.createObjectURL(e.target.files[0]));
  };

  const downloadMeme = async () => {
    const memeElement = document.querySelector("#meme");
    const canvas = await html2canvas(memeElement);
    const link = document.createElement("a");
    link.download = "meme.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="app-container">
      <h1 className="title">🔥 Meme Generator 😎</h1>

      <div className="upload-zone">
        <input type="file" onChange={handleImageUpload} />
        <p>Drag & drop or choose an image</p>
      </div>

      <div className="inputs">
        <input
          type="text"
          placeholder="Top text 😆"
          value={topText}
          onChange={(e) => setTopText(e.target.value)}
        />
        <input
          type="text"
          placeholder="Bottom text 😂"
          value={bottomText}
          onChange={(e) => setBottomText(e.target.value)}
        />
      </div>

      <div className="toolbar">
        <label>Font Size:</label>
        <input
          type="number"
          value={fontSize}
          onChange={(e) => setFontSize(e.target.value)}
        />
        <label>Color:</label>
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
      </div>

      {image && (
        <div id="meme" className="meme-card">
          <img src={image} alt="meme" className="meme-image" />
          <h2
            className="meme-text"
            style={{ top: "10px", fontSize: `${fontSize}px`, color }}
          >
            {topText}
          </h2>
          <h2
            className="meme-text"
            style={{ bottom: "10px", fontSize: `${fontSize}px`, color }}
          >
            {bottomText}
          </h2>
        </div>
      )}

      {image && (
        <button onClick={downloadMeme} className="download-btn">
          Save Meme 📥
        </button>
      )}
    </div>
  );
}

export default MemeGenerator;
