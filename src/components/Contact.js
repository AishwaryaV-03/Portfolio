// Contact.js
import React from "react";

export default function Contact() {
  return (
    <div className="contact-page">
      <h2>Contact Me</h2>
      <p className="contact-intro">
        Let’s connect! Feel free to reach out for collaborations, opportunities, or just to say hi.
      </p>

      <div className="contact-container">
        {/* Contact Form */}
        <form 
          action="https://formsubmit.co/aishwaryavasu6@gmail.com" 
          method="POST" 
          className="contact-form"
        >
          {/* 🔹 Hidden settings */}
          <input type="hidden" name="_next" value="http://localhost:3000/contact" /> 
          <input type="hidden" name="_captcha" value="false" />

          <label>
            Name
            <input type="text" name="name" placeholder="Your Name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="Your Email" required />
          </label>
          <label>
            Message
            <textarea name="message" placeholder="Your Message" required />
          </label>
          <button type="submit">Send Message</button>
        </form>

        {/* Contact Info */}
        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p>
            Email: <a href="mailto:aishwaryavasu6@gmail.com">aishwaryavasu6@gmail.com</a>
          </p>
          <p>Location: Tirunelveli, Tamilnadu, India</p>
        </div>
      </div>
    </div>
  );
}
