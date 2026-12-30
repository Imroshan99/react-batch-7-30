import { BrowserRouter, Route, Routes } from "react-router-dom";
import Amazon from "./components/Amazon";
import AmazonPrimaryNavbar from "./components/AmazonPrimaryNavbar";
import Bootstrap from "./components/Bootstrap";
import Greetings from "./components/Greetings";
import About from "./components/About";

function App() {
  return (
    <>
      <>
        <nav className="navbar navbar-dark px-3 py-3" style={{ background: "#131921" }}>
          <span
            style={{ cursor: "pointer" }}
            className="navbar-brand fs-3 fw-bold"
            onClick={() => navigate("/amazon")}
          >
            {"Raju's Saloon"}
          </span>
          <span
            style={{ cursor: "pointer" }}
            className="navbar-brand fs-3 fw-bold"
            onClick={() => navigate("/terms-and-condition")}
          >
            {"Terms and Condition"}
          </span>
        </nav>
        <hr />
      </>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Amazon />} />
          <Route path="/amazon" element={<Amazon />}></Route>
          <Route path="/bootstrap" element={<Bootstrap />} />
          <Route path="/home" element={<h2 className="text-center">HOME PAGE</h2>} />
          <Route path="/about" element={<About />} />
          <Route path="/greeting" element={<Greetings />} />
          <Route
            path="/terms-and-condition"
            element={
              <p>
                We know that you care how information about you is used and shared, and we
                appreciate your trust that we will do so carefully and sensibly. This Privacy Notice
                describes how Amazon Seller Services Private Limited and its affiliates including
                Amazon.com, Inc. (collectively "Amazon") collect and process your personal
                information through Amazon websites, devices, products, services, online marketplace
                and applications that reference this Privacy Notice (together "Amazon Services"). By
                using Amazon Services you agree to our use of your personal information (including
                sensitive personal information) in accordance with this Privacy Notice, as may be
                amended from time to time by us at our discretion. You also agree and consent to us
                collecting, storing, processing, transferring, and sharing your personal information
                (including sensitive personal information) with third parties or service providers
                for the purposes set out in this Privacy Notice. Personal information subject to
                this Privacy Notice will be collected and retained by Amazon, with a registered
                office at 8th floor, Brigade Gateway 26/1 Dr. Rajkumar Road Bangalore Karnataka
                560055 India.
              </p>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
