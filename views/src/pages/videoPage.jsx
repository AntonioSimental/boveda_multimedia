import Container from "../components/container";
import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX, faFile, faClapperboard, faTrash } from "@fortawesome/free-solid-svg-icons";
import "../styles/videoPage.css";

export default function VideoPage() {
  const [videos, setVideos] = useState([]);
  const [show, setShow] = useState(false);
  const [videoSelected, setVideoSelected] = useState(null);
  const [videoName, setVideoName] = useState("");
  const [loadState, setLoadState] = useState(false);
  const [load, setLoad] = useState(false);
  const [viewState, setViewState] = useState(false);

  const addVideo = async (e) => {
    setLoadState(true);

    const video = e.target.files[0];
    await window.sVideo.saveVideo(video, video.name);

    setLoadState(false);
    setLoad(true);

    setTimeout(() => {
      setLoad(false);
    }, 2000);

    const updatedVideos = await window.sVideo.getVideoList();
    setVideos(updatedVideos);

    e.target.value = null;
  };

  useEffect(() => {
    window.sVideo.getVideoList().then((list) => setVideos(list));
  }, []);

  const handleClick = async (video) => {
    setViewState(true);

    setTimeout(() => {
      setViewState(false);
    }, 10000);

    const base64 = await window.sVideo.getVideo(video.name);

    const byteString = atob(base64.split(",")[1]);
    const arrayBuffer = new Uint8Array(byteString.length);
    for (let i = 0; i < byteString.length; i++) {
      arrayBuffer[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([arrayBuffer], { type: "video/mp4" });
    const url = URL.createObjectURL(blob);

    setVideoSelected(url);
    setVideoName(video.name);
    setShow(true);
  };

  const closeOverlay = () => {
    setViewState(false);

    if (videoSelected) {
      URL.revokeObjectURL(videoSelected);
    }
    setVideoSelected(null);
    setVideoName("");
    setShow(false);
  };

  const deleteVideo = async (video) => {
    const deleteVideo = await window.sVideo.deleteVideo(video);
    const updatedVideos = await window.sVideo.getVideoList();
    setVideos(updatedVideos);
  }

  return (
    <Container>
      <input
        className="add__input"
        id="archivo"
        type="file"
        accept="video/*"
        onChange={addVideo}
      />
      <label className="add__label" htmlFor="archivo">
        <FontAwesomeIcon icon={faFile} />
      </label>

      {videos.map((video, index) => (
        <div key={index} className="container__img">
          <div className="text__container">
            <p className="video__text">Reproducir</p>
            <button
              className="delete__button"
              onClick={() => deleteVideo(video.name)}
            >
              <FontAwesomeIcon icon={faTrash} />
            </button>
          </div>

          <div
            onClick={() => handleClick(video)}
            className="video__placeholder"
          >
            <FontAwesomeIcon icon={faClapperboard} size="2x" />
            <p>{video.name}</p>
          </div>
        </div>
      ))}

      {loadState && (
        <div className="card__loading">
          <p className="loading__text">Subiendo video...</p>
        </div>
      )}

      {load && (
        <div className="card__loading">
          <p className="loading__text">Video subido...</p>
        </div>
      )}

      {viewState && (
        <div className="card__loading">
          <p className="loading__text">Cargando video...</p>
        </div>
      )}

      {show && (
        <div className="overlay__container">
          <button onClick={closeOverlay} className="close__overlay">
            <FontAwesomeIcon icon={faX} />
          </button>
          <video
            controls
            autoPlay
            className="overlay__image"
            src={videoSelected}
          />
        </div>
      )}
    </Container>
  );
}