import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <img
          src="/images/homeHero.png"
          alt="Hero Image"
          className="mb-5 img-fluid animate__animated animate__fadeInDown"
        />
        <h1 className="mt-5 animate__animated animate__fadeInUp">Invest in everything</h1>
        <p className="animate__animated animate__fadeInUp animate__delay-1s">
          Online platform to invest in stocks, derivatives, mutual funds, and
          more
        </p>
        <Link
          className="p-2 btn btn-primary fs-5 mb-5 animate__animated animate__pulse animate__infinite"
          style={{ width: "20%", margin: "0 auto" }}
          to="/signup"
        >
          Signup Now
        </Link>
      </div>
    </div>
  );
}

export default Hero;
