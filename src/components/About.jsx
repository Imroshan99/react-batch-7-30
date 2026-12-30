import { useNavigate } from "react-router-dom";

function About() {
  const navigate = useNavigate();
  return (
    <>
      <h2>HII about page</h2>
      <button onClick={() => navigate("/amazon")}>Go to Amazon Project</button>
    </>
  );
}

export default About;
