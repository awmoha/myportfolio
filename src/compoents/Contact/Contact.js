import React from "react";
import { Element } from "react-scroll";
import "./Contact.css";
import Footer from "../Footer/Footer";
import firebase from "../../FirebaseConfig";
import myBild from "./moha.awad.png";
function Contact() {
  const contactForm = firebase.database().ref("contactMessages");

  const contactFormSubmit = () => {
    var name = getElementVal("nameField");
    var email = getElementVal("emailField");
    var msg = getElementVal("msgContact");

    saveMessages(name, email, msg);
    resetForm("contact_form");

    //Display Alert
    document.querySelector(".alert").classList.add("moveIn");
    document.querySelector(".alert").style.display = "flex";

    setTimeout(() => {
      document.querySelector(".alert").style.display = "none";
    }, 4000);
  };

  const resetForm = (id) => {
    document.getElementById(id).reset();
  };

  const saveMessages = (name, email, msg) => {
    var newContactFormRef = contactForm.push();
    newContactFormRef.set({
      name: name,
      email: email,
      msg: msg,
    });
  };
  const getElementVal = (id) => {
    return document.getElementById(id).value;
  };
  return (
    <Element id="contact">
      <section
        className="row img_contact col-12 col-sm-7 col-md-12 col-lg-12 "
        data-aos="fade-up"
      >
        <h3 className="col-12">Contact</h3>
        <strong className="col-12">Mohammad Awad</strong>
        <img
          src={myBild}
          width="250"
          height="400"
          alt="Mohammad Awad"
          className="moha_img"
          mt-5
        />

        <span className="lookingStrong col-12 mt-5">
          Looking för internship
        </span>
        <div className="hr_contact  mt-3">
          <hr></hr>
        </div>
        <div className="col-12">
          <Footer />
        </div>
      </section>

      <div
        class="container mt-5 col-10 col-sm-7 col-md-6 col-lg-5 col-xl-6"
        data-aos="fade-up"
      >
        <h3 class="text-center pt-4">Contact me</h3>
        <br />
        <div class="row">
          <div class="col-sm-8 col-md-10 m-5 ">
            <form
              id="contact_form"
              className="contact_form"
              onSubmit={(e) => e.preventDefault()}
            >
              <label>Your name</label>
              <input class="form-control" required name="name" id="nameField" />
              <br />
              <label>Your email</label>
              <input
                class="form-control"
                required
                name="email"
                id="emailField"
              />
              <br />
              <label>Your message</label>
              <textarea
                id="msgContact"
                class="form-control"
                name="text"
                required
                p
              ></textarea>
              <br />
              <div className="row d-flex justify-content-center align-content-center">
                <button
                  class=" p-3  btn btn-primary"
                  type="submit"
                  onClick={contactFormSubmit}
                >Send</button>
                <br />
                <br />
              </div>
            </form>
          </div>
        </div>
      </div>
    </Element>
  );
}

export default Contact;
