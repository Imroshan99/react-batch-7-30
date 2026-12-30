import { useEffect, useState } from "react";
import AmazonPrimaryNavbar from "./AmazonPrimaryNavbar";
import AmazonSecoundryNavbar from "./AmazonSecoundryNavbar";
import Spinner from "./Spinner";
import AmazonOurProduct from "./AmazonOurProduct";

import NameForm from "./NameForm.jsx";
function Amazon() {
  const [product, setProduct] = useState([]);
  const [spinner, setSpinner] = useState(true);

  useEffect(() => {
    // API calling
    getProduct();
  }, []); //on component mount, we have to show the products

  function getProduct() {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setSpinner(false);
      });
  }
  return (
    <>
      {/* Primary Navbar */}
      <AmazonPrimaryNavbar title1={"Amazon"} title2={"Bootstrap Project"} title3={"Greeting"} />

      {/* Secoudry Navbar */}
      <AmazonSecoundryNavbar />

      {/* heading */}
      <div className="mt-5 text-center ">
        <h2 className="fw-bold" style={{ color: "#a6bb51" }}>
          Our Products
        </h2>
        <hr className="mx-auto border-3 w-25" style={{ borderColor: "#a6bb51" }} />
      </div>

      {spinner ? <Spinner /> : <AmazonOurProduct product={product} />}

      <NameForm />
    </>
  );
}
export default Amazon;
