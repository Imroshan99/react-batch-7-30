import { useEffect, useState } from "react";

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

      <nav className="navbar navbar-dark px-3 py-3" style={{ background: "#131921" }}>
        <span className="navbar-brand fs-3 fw-bold">Amazon</span>
        <span className="text-white">Delivery to India</span>
        <span className="text-white">🛒</span>
      </nav>

      {/* Secoudry Navbar */}
      <div className="text-white" style={{ background: "#232F3E" }}>
        <span className="me-2">All</span>
        <span className="me-2">Amazon Pay</span>
        <span className="me-2">Today's Deal</span>
        <span className="me-2">Customer Service</span>
        <span className="me-2">Register</span>
        <span className="me-2">Gift Card</span>
      </div>

      {/* heading */}
      <div className="mt-5 text-center ">
        <h2 className="fw-bold" style={{ color: "#a6bb51" }}>
          Our Products
        </h2>
        <hr className="mx-auto border-3 w-25" style={{ borderColor: "#a6bb51" }} />
      </div>

      {spinner && (
        <div className="text-center">
          <div class="spinner-border text-warning " role="status">
            <span class="sr-only"></span>
          </div>
        </div>
      )}

      <div className="container my-4">
        <div className="row g-4">
          {product.map((productData) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3">
              <div className="card h-100 shadow-sm text-center">
                <img
                  className="card-img-top p-3 mx-auto"
                  src={productData.image}
                  style={{ height: "200px", objectFit: "contain" }}
                />
                <div className="card-body">
                  <h6 className="card-title">{productData.title}</h6>
                  <h5 className="fw-bold">{productData.price}</h5>
                  <button
                    className="btn mt-auto"
                    style={{
                      background: "#FFD814",
                      borderColor: "#FFD814",
                      color: "#000",
                      borderRadius: "8px",
                    }}
                  >
                    Add to Cart 🛒
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
export default Amazon;
