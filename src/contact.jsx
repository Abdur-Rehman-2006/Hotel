import { useFormik } from "formik";
import React from "react";
import * as Yup from "yup";
import "./contact.css"; 
import Footer from "./footer";

export default function Contact() {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Required"),
      email: Yup.string().email("Invalid email").required("Required"),
      phone: Yup.string().required("Required"),
      message: Yup.string().required("Required"),
    }),
    onSubmit: (values) => {
      console.log(values);
    },
  });

  return (
    <div className="contact-container">

   
      <h2 className="contact-title">
        <span className="line left"></span>
        CONTACT US
        <span className="line right"></span>
      </h2>

      <div className="contact-content">

    
        <form className="contact-form" onSubmit={formik.handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="input-box"
            value={formik.values.name}
            onChange={formik.handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="input-box"
            value={formik.values.email}
            onChange={formik.handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            className="input-box"
            value={formik.values.phone}
            onChange={formik.handleChange}
          />

          <textarea
            name="message"
            placeholder="Message"
            className="textarea-box"
            rows="5"
            value={formik.values.message}
            onChange={formik.handleChange}
          ></textarea>

          <button type="submit" className="send-btn">
            SEND
          </button>
        </form>
        <div className="contact-map">
          <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d115802.65357121946!2d67.02366719999999!3d24.90368!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2s!4v1763759670490!5m2!1sen!2s"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade">

          </iframe>
        </div>
      </div>
  
    </div>
  );
}
