import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  const [imageUrl, setImageUrl] = useState("/cica.jpeg");
  const [imageWidth, setImageWidth] = useState(300);
  const [borderWidth, setBorderWidth] = useState(5);
  const [borderColor, setBorderColor] = useState("#000000");
  const [darkMode, setDarkMode] = useState(false);
  const [submittedImageUrl, setSubmittedImageUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedImageUrl(imageUrl);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark-mode");
  };

  return (
    <div className="container my-4">
      <h1 className="text-center mb-4">Digitális Képkeret Készítő</h1>
      <form onSubmit={handleSubmit}>
        <div className="row mb-3">
          <div className="col-md-6">
            <label htmlFor="imageUrl" className="form-label">
              Kép URL-je:
            </label>
            <input
              type="text"
              className="form-control"
              id="imageUrl"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="imageWidth" className="form-label">
              Kép szélessége (pixelben):
            </label>
            <input
              type="number"
              className="form-control"
              id="imageWidth"
              value={imageWidth}
              onChange={(e) => setImageWidth(Number(e.target.value))}
              required
            />
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-md-6">
            <label htmlFor="borderWidth" className="form-label">
              Képkeret vastagsága (pixelben):
            </label>
            <input
              type="number"
              className="form-control"
              id="borderWidth"
              value={borderWidth}
              onChange={(e) => setBorderWidth(Number(e.target.value))}
              required
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="borderColor" className="form-label">
              Képkeret színe:
            </label>
            <input
              type="color"
              className="form-control form-control-color"
              id="borderColor"
              value={borderColor}
              onChange={(e) => setBorderColor(e.target.value)}
              title="Válassz egy színt"
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary">
          Mehet
        </button>
        <button className="btn btn-secondary ms-2" onClick={toggleDarkMode}>
          {darkMode ? "Világos mód" : "Sötét mód"}
        </button>
      </form>
      {submittedImageUrl && (
        <div className="text-center my-4">
          <img
            src={submittedImageUrl}
            alt="Képkeret"
            style={{
              width: `${imageWidth}px`,
              border: `${borderWidth}px solid ${borderColor}`,
            }}
          />
        </div>
      )}
      <footer className="text-center mt-4">
        <p>Kovács Gábor Bars, 13E</p>
      </footer>
    </div>
  );
}

export default App;
