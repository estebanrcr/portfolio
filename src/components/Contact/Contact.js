import React, { useState } from "react";
import "./Contact.css";

function Contact({ currentMessages }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatus("");

    try {
      const response = await fetch("https://formspree.io/f/xovpaovd", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus(currentMessages.contact.status.success);
        setStatusType("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus(currentMessages.contact.status.error);
        setStatusType("error");
      }
    } catch (error) {
      setStatus(currentMessages.contact.status.connectionError);
      setStatusType("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="contact section">
      <h2>{currentMessages.contact.title}</h2>
      <p>{currentMessages.contact.intro}</p>
      <form onSubmit={handleSubmit} className="contact-form">
        <input
          type="text"
          name="name"
          placeholder={currentMessages.contact.placeholders.name}
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder={currentMessages.contact.placeholders.email}
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder={currentMessages.contact.placeholders.message}
          value={formData.message}
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={isSending}>
          {isSending ? currentMessages.contact.buttons.sending : currentMessages.contact.buttons.send}
        </button>
      </form>
      {status && <p className={`form-status ${statusType}`}>{status}</p>}
    </section>
  );
}

export default Contact;