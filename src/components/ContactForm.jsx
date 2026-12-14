import { useState } from "react";

const defaultLabels = {
  nameLabel: "Name",
  namePlaceholder: "_name *",
  emailLabel: "Email",
  emailPlaceholder: "_email *",
  messageLabel: "Message",
  messagePlaceholder: "_message *",
  submitLabel: "Send",
  feedbackSent: "// Demo message received locally. No email has been sent.",
};

export default function ContactForm({ labels = defaultLabels }) {
  const [sent, setSent] = useState(false);
  const copy = { ...defaultLabels, ...labels };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      onChange={() => setSent(false)}
    >
      <label>
        <span className="sr-only">{copy.nameLabel}</span>
        <input
          required
          name="name"
          autoComplete="name"
          placeholder={copy.namePlaceholder}
        />
      </label>
      <label>
        <span className="sr-only">{copy.emailLabel}</span>
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          placeholder={copy.emailPlaceholder}
        />
      </label>
      <label>
        <span className="sr-only">{copy.messageLabel}</span>
        <textarea
          required
          name="message"
          placeholder={copy.messagePlaceholder}
          rows={4}
        />
      </label>
      <button className="send" type="submit">
        {copy.submitLabel}
      </button>
      <p className="form-feedback" role="status">
        {sent ? copy.feedbackSent : ""}
      </p>
    </form>
  );
}
