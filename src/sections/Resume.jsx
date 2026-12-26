export default function Resume() {
  return (
    <>
      <h2>Resume</h2>
      <p>Download my resume to see my education and experience.</p>
      <a className="button" href={`${import.meta.env.BASE_URL}resume.pdf`} download>
        Download Resume
      </a>
    </>
  );
}
