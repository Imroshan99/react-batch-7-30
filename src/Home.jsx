import React from "react";
import Header from "./Header";

export default function Home() {
  return (
    <>
      <div style={{ backgroundColor: "red", color: "white" }}>
        {" "}
        <h1 className="homePage">Home Page inside Home component</h1>
      </div>

      <Header />
    </>
  );
}
// export default Home;
