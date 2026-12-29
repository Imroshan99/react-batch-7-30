function AmazonOurProduct(props) {
  console.log(props.product.length, " product child component");
  return (
    <>
      {props.product.length > 0 ? (
        <>
          <div className="container my-4">
            <div className="row g-4">
              {props.product?.map((productData) => (
                <div key={productData.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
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
      ) : (
        <p className="text-center text-primary">Product is not Available</p>
      )}
    </>
  );
}

export default AmazonOurProduct;
