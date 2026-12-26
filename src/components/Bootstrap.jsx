import { useState } from "react";
import "./Bootstrap.css";
import hero from "../assets/hero.png";
function Bootstrap() {
  return (
    <>
      <div className="container  d-flex align-items-center justify-content-between ">
        <div>Image</div>
        <div className=" d-flex gap-2">
          <button className="btn btn-outline-primary">Track Transfer</button>
          <button className="btn btn-outline-primary">Login</button>
          <button className="btn btn-outline-primary">Register</button>
        </div>
      </div>

      <div className="d-flex mb-2 p-1">
        <div className="w-25 ">
          {" "}
          <img src={hero} width={"10px"} height={"10px"} />
        </div>
        <div className="w-25 bg-danger text-primary"> col 1</div>
        <div className="w-25 bg-success text-warning"> col 1</div>
        <div className="w-25 bg-warning text-danger"> col 1</div>
      </div>

      <div
        className="bg-success d-flex align-items-center  justify-content-center "
        style={{ height: "500px" }}
      >
        <div className="fs-1 text-warning">REACT BOOTCAMP</div>
      </div>
      <h3 className="text-success text-center">Responsiveness</h3>
      <div className="container pt-4">
        <div className="row">
          <div className="col-12 col-sm-6 col-md-3 bg-info"> col 1</div>
          <div className="col-12 col-sm-6 col-md-3 bg-danger"> col 2</div>
          <div className="col-12 col-sm-6 col-md-3 bg-success"> col 3</div>
          <div className="col-12 col-sm-6 col-md-3 bg-warning"> col 4</div>
        </div>
      </div>
      <div className="card p-2 m-2">
        <div className="card-body">
          <h5 className="card-title">Card title</h5>
          <h6 className="card-subtitle mb-2 text-muted">Card subtitle</h6>
          <p className="card-text">
            Some quick example text to build on the card title and make up the bulk of the card's
            content.
          </p>
          <a href="#" className="card-link">
            Card link
          </a>
          <a href="#" className="card-link">
            Another link
          </a>
        </div>
      </div>
    </>
  );
}

export default Bootstrap;
