import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

export default function Contact(){
    return (
        <>
        <footer className="bg-dark text-light pt-4 mt-5">
      <div className="container">
        <div className="row text-center text-md-start">

          {/* About */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">About Me</h5>
            <p>
              I am a passionate student learning web development and building
              modern React applications. Always eager to learn new technologies.
            </p>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Contact</h5>
            <p><FaEnvelope /> poosasrimaan@example.com</p>
            <p><FaPhone /> +91 93922 32358</p>
          </div>

          {/* Social Links */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Connect With Me</h5>
            <a href="https://github.com/poosa-srimaan/" target="_blank" rel="noreferrer" className="text-light me-3 fs-4">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/srimaan-poosa/" target="_blank" rel="noreferrer" className="text-light me-3 fs-4">
              <FaLinkedin />
            </a>
          </div>

        </div>

        <hr className="border-light" />

        <div className="text-center pb-3">
          © {new Date().getFullYear()} Your Name | All Rights Reserved
        </div>
      </div>
    </footer>
        </>
    );
}