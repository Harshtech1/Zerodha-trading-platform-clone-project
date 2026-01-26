import React from "react";
import { Link } from "react-router-dom";

function OpenAccount() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5 animate__animated animate__fadeInUp">Open a Zerodha account</h1>
        <p className="animate__animated animate__fadeInUp animate__delay-1s">
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
          F&O trades.
        </p>
        <Link
          className="p-2 btn btn-primary fs-5 mb-5 animate__animated animate__pulse animate__infinite"
          style={{ width: "20%", margin: "0 auto" }}
          to="/signup"
        >
          Sign up Now
        </Link>
      </div>
    </div>
  );
}

export default OpenAccount;
