import React, { useState } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
} from "@material-ui/core";
import { SRLWrapper } from "simple-react-lightbox";
import "./ProjectView.css";

function ProjectView(props) {
  const [chosen, setChosen] = useState(true);

  window.onclick = function (event) {
    const modal = document.getElementById("select");
    if (event.target === modal) {
      props.handleChange();
    }
  };

  const options = {
    buttons: {
      backgroundColor: "rgb(88 73 71 / 80%)",
      iconColor: "rgb(255 255 255 / 70%)",
      showAutoplayButton: true,
      showCloseButton: true,
      showDownloadButton: false,
      showFullscreenButton: true,
      showNextButton: true,
      showPrevButton: true,
      showThumbnailsButton: true,
    },
    settings: {
      overlayColor: "rgb(81 76 73)",
      transitionSpeed: 1000,
      transitionTimingFunction: "linear",
    },
    thumbnails: {
      thumbnailsSize: ["120px", "100px"],
      thumbnailsOpacity: 0.4,
    },
    caption: {
      captionColor: "rgba(241, 191, 152, 1)",
    },
    progressBar: {
      size: "4px",
      backgroundColor: "rgba(255, 237, 225, 1)",
      fillColor: "#AF9AB2",
    },
  };

  return (
    <div
      className={props.display ? "project_view" : "project_views_close"}
      id="select"
    >
      <div className="project_view_container">
        <DialogContent>
          <div>
            <div className="project_view_header_1">
              <DialogTitle>
                <div className="project_view_name">{props.title}</div>
              </DialogTitle>
              <div
                className="project_view_close"
                onClick={() => props.handleChange()}
              >
                <i
                  className="fa fa-times"
                  style={{ fontSize: "25px", color: "red" }}
                ></i>
              </div>
            </div>
            <div className="project_view_button">
              <h5
                onClick={() => setChosen(true)}
                className={chosen ? "project_view_button_active" : ""}
              >
                Overview
              </h5>
              <h5
                className={chosen ? "" : "project_view_button_active"}
                onClick={() => setChosen(false)}
              >
                Screenshot
              </h5>
            </div>
          </div>
        </DialogContent>

        <div className="project_view_body">
          <DialogContent>
            {chosen ? (
              <div>
                <div className="project_view_lang">
                  <strong>Code: </strong>
                  <p>{props.lang}</p>
                </div>
                <div className="project_view_desc">
                  <strong>Description:</strong>
                  <p> {props.desc} </p>
                </div>
              </div>
            ) : (
              <SRLWrapper options={options}>
                <div className="project_view_screenshot" id="style-5">
                  {props.list.map((val, index) => (
                    <div className="screenshot_container" key={index}>
                      <a href={val}>
                        <img src={val} alt="" />
                      </a>
                    </div>
                  ))}
                </div>
              </SRLWrapper>
            )}
          </DialogContent>
        </div>
      </div>
    </div>
  );
}

export default ProjectView;
