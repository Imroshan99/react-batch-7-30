import { useState } from "react";

export default function AmazonSecoundryNavbar() {
  const [listMenues, setListOfMenues] = useState([
    "All",
    "Amazon Pay",
    "Today's Deal",
    "Customer Service",
    "Register",
    "Gift Card",
    "Roshan",
    "Kaushal",
    "Kirti",
  ]);
  return (
    <>
      <div className="text-white" style={{ background: "#232F3E" }}>
        {listMenues.map((list, index) => (
          <span className="me-2" key={index}>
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
