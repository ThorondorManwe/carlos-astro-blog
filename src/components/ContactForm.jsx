import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      onChange={() => setSent(false)}
    >
      <label>
        <span className="sr-only">Name</span>
        <input required name="name" autoComplete="name" placeholder="_name *" />
      </label>
      <label>
        <span className="sr-only">Email</span>
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          placeholder="_email *"
        />
      </label>
      <label>
        <span className="sr-only">Message</span>
        <textarea required name="message" placeholder="_message *" rows={4} />
      </label>
      <button className="send" type="submit">
        Send
      </button>
      <p className="form-feedback" role="status">
        {sent
          ? "// Demo message received locally. No email has been sent."
          : ""}
      </p>
    </form>
  );
}
