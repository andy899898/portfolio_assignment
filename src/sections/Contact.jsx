import { profile } from "../data";

export default function Contact() {
  // Opens the visitor's email app, so no backend is needed
  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
    const body = encodeURIComponent(data.get("message"));
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <h2>Contact</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Your name" aria-label="Your name" required />
        <textarea name="message" placeholder="Message" aria-label="Message" rows="4" required />
        <button className="button">Send Email</button>
      </form>
    </>
  );
}
