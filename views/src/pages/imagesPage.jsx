import Container from "../components/container";
import "../styles/imagesPage.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX, faImages, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useState, useEffect } from "react";

export default function ImagesPage() {
  const [show, showImage] = useState(false);
  const [imageSelected, setImage] = useState(null);
  const [imageName, setImageName] = useState("");
  const [images, setImages] = useState([]);

  useEffect(() => {
    window.electronAPI.getSavedImages().then((paths) => {
      setImages(paths);
    });
  }, []);

  const saveImage = async () => {
    const filePath = await window.electronAPI.selectFile();
    if (!filePath) return;

    await window.electronAPI.saveImage(filePath);

    const updatedImages = await window.electronAPI.getSavedImages();
    setImages(updatedImages);
  };

  const deleteImage = async (image) => {
    const deleteImage = await window.electronAPI.deleteImage(image);
    const updatedImages = await window.electronAPI.getSavedImages();
    setImages(updatedImages);
  };

  return (
    <Container align="center" theme="#444">
      <button type="button" onClick={saveImage} className="add__button">
        <FontAwesomeIcon icon={faImages} />
      </button>

      {images.map((image, index) => (
        <div key={index} className="container__img">
          <div className="text__container">
            <p className="image__name">{image.name}</p>
            <button
              onClick={() => deleteImage(image.name)}
              className="delete__button"
            >
              <FontAwesomeIcon icon={faTrash} />
            </button>
          </div>
          <img
            onClick={() => {
              setImage(image.base64);
              setImageName(image.name);
              showImage(true);
            }}
            className="img"
            src={image.base64}
            alt={image.name}
          />
        </div>
      ))}

      {show && (
        <div className="overlay__container">
          <button onClick={() => showImage(false)} className="close__overlay">
            <FontAwesomeIcon icon={faX} />
          </button>
          <img className="overlay__image" src={imageSelected} alt={imageName} />
        </div>
      )}
    </Container>
  );
}
