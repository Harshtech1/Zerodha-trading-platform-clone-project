import React from "react";

function Signup() {
  return (
    <div className="container p-5">
      <div className="row text-center">
        <img
          src="/images/signup.png"
          alt="Signup"
          className="mb-5 img-fluid animate__animated animate__zoomIn"
        />
        <h1 className="mt-5 animate__animated animate__fadeInUp">Open a Zerodha account</h1>
        <p className="mt-3 animate__animated animate__fadeInUp animate__delay-1s">
          Modern platforms and apps, ₹0 investments in stocks and mutual funds, and ₹20 intraday and F&O trades.
        </p>
        <button
          className="p-2 btn btn-primary fs-5 mb-5 animate__animated animate__heartBeat animate__infinite"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Sign up for free
        </button>
      </div>
    </div>
  );
}

export default Signup;