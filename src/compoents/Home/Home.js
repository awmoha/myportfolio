import "./Home.css";
import animationData from "../../assets/dev.json";
import Lottie from "react-lottie";

export const Home = () => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };
  return (
    <>
      <section className="row container-about">
        <div className="col-12 col-sm-10 col-md-7 col-lg-8 col-xl-9">
          {/* <span className="purple-text">✋Hello. </span> */}
          <span className="hello">Hello, </span>
          <div className="myText">
            <div>I am Moha, partly Palistinian, partly Swedish.</div>
            <div>
              {" "}
              Living in sunny south Sweden, near the nature and the wonderful
              west coast. I enjoy the peace and harmony out here, it gives me a
              lof of energy and creativity to amplify my ideas. With one foot in
              the warm and spicy middle east, and the other in the landet,{" "}
              <a
                className="lagom"
                title="Lagom is a swedish word meaning 'just the right amount'"
                href="https://en.wikipedia.org/wiki/Lagom"
              >
                {" "}
                Lagom.{" "}
              </a>
              My mission is to bring something new to the table.
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-10 col-md-5 col-lg-4 col-xl-3">
          <div className="img-fluid" data-aos="fade-up">
            <Lottie options={defaultOptions} />
          </div>
        </div>
        <article className="skills col-12 col-sm-10 col-md-5 col-lg-4 col-xl-3">
          <div className="hr">
            <hr></hr>
          </div>
          <strong className="strong">
            Working with:
          </strong>
          <p>HTML5, CSS3, JavaScript, React, Redux</p>
          <p>
            Bootstrap, Sass, SQL, Node.js, express.js, UX-teknik, Agil method,
            C++/C#, Git
          </p>
        </article>
      </section>
    </>
  );
};
