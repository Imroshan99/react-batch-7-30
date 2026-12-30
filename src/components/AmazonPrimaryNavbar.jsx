import { Link, useNavigate } from "react-router-dom";

const AmazonPrimaryNavbar = (props) => {
  const navigate = useNavigate();

  function getGreetingPage() {
    navigate("/greeting");
  }
  return (
    <>
      <nav className="navbar navbar-dark px-3 py-3" style={{ background: "#131921" }}>
        <span
          style={{ cursor: "pointer" }}
          className="navbar-brand fs-3 fw-bold"
          onClick={() => navigate("/amazon")}
        >
          {props.title1}
        </span>
        <span
          style={{ cursor: "pointer" }}
          className="text-white"
          onClick={() => navigate("/bootstrap")}
        >
          {props.title2}
        </span>
        <span style={{ cursor: "pointer" }} className="text-white" onClick={getGreetingPage}>
          {props.title3}
        </span>
        <span
          style={{ cursor: "pointer" }}
          className="text-white"
          onClick={() => navigate("/about")}
        >
          About
        </span>

        <Link to={"/terms-and-condition"} className="text-white">
          Terms and Conditions
        </Link>
        <span className="text-white">🛒</span>
      </nav>
    </>
  );
};
export default AmazonPrimaryNavbar;
