import React, { useState } from "react";
import {
  Dialog,
  makeStyles,
  CardActions,
  CardContent,
  Typography,
  Box,
} from "@material-ui/core";
import ProjectView from "./ProjectView";

const useStyles = makeStyles((theme) => ({
  customDialogMobil: {
    "& .MuiPaper-root": {
      backgroundColor: "black",
      maxWidth: "500px",
      width: "100%",
      padding: "20px",
    },
  },
  a: {
    color: "white",
  },
  mt4: {
    marginTop: theme.spacing(4),
  },
  mt2: {
    marginTop: theme.spacing(2),
  },
}));
const ProjectUI = (props) => {
  const classes = useStyles();

  const [view, setView] = useState(false);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [lang, setLang] = useState("");
  const [github, setGithub] = useState("");
  const [path, setPath] = useState("");
  const [list, setList] = useState([]);

  function setData(title, lang, github, desc, path, list) {
    setTitle(title);
    setLang(lang);
    setGithub(github);
    setDesc(desc);
    setPath(path);
    setList(list);
    handleChange();
  }
  function handleChange() {
    setView(!view);
  }
  const [showDataText, setShowDataText] = useState(false);
  const handleClickOpenText = () => {
    setShowDataText(true);
  };
  const handleClickCloseText = () => {
    setShowDataText(false);
  };
  return (
    <>
      <Dialog
        open={showDataText}
        onClose={handleClickCloseText}
        className={classes.customDialogMobil}
      >
        {view ? (
          <ProjectView
            display={view}
            handleChange={handleChange}
            title={title}
            lang={lang}
            github={github}
            desc={desc}
            path={path}
            list={list}
            handleClickCloseText={handleClickCloseText}
          />
        ) : (
          ""
        )}
      </Dialog>
      <div
        data-aos="fade-up"
        class="project_width"
        onClick={() =>
          setData(
            props.title,
            props.lang,
            props.github,
            props.desc,
            props.path,
            props.list
          )
        }
      >
        <div className="my-grid-container" onClick={handleClickOpenText}>
          <CardActions className="project_box" onClick={handleClickOpenText}>
            <Box
              className="project_img"
              style={{ height: "350px", cursor: "pointer" }}
              onClick={handleClickOpenText}
            >
              <img
                src={props.img}
                alt={props.title}
                style={{ objectFit: "cover", height: "100%", width: "100%" }}
                onClick={handleClickOpenText}
              />
            </Box>
          </CardActions>
          <CardContent>
            <Typography className="project_title" variant="h6">
              {props.title}
            </Typography>
          </CardContent>
        </div>
      </div>
    </>
  );
};

export default ProjectUI;
