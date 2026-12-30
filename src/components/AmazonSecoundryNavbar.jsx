import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AmazonSecoundryNavbar() {
  const navigate = useNavigate();
  const [listMenues, setListOfMenues] = useState([
    "All",
    "Amazon",
    "Today's Deal",
    "Customer Service",
    "Register",
    "Gift Card",
    "ABOUT",
    "Kaushal",
    "Kirti",
  ]);
  function handleRedirect(value) {
    console.log(value.toLowerCase(), "vvvvvvvv");
    if (value.toLowerCase() == "about") {
      navigate("/About");
    } else if (value == "Amazon") {
      navigate("/Amazon");
    }
  }
  return (
    <>
      <div className="text-white" style={{ background: "#232F3E" }}>
        {listMenues.map((list, index) => (
          <span onClick={() => handleRedirect(list)} className="me-2" key={index}>
            {list}
          </span>
        ))}
        {/* <span className="me-2">All</span>
        <span className="me-2">Amazon Pay</span>
        <span className="me-2">Today's Deal</span>
        <span className="me-2">Customer Service</span>
        <span className="me-2">Register</span>
        <span className="me-2">Gift Card</span> */}
      </div>
    </>
  );
}
