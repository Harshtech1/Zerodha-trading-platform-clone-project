import React from "react";

function NotFound() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5 animate__animated animate__fadeIn">404 Not Found</h1>
        <p className="animate__animated animate__fadeIn animate__delay-1s">Sorry, the page you are looking for does not exist.</p>
        <button 
          className="btn btn-primary mt-3 animate__animated animate__pulse animate__infinite"
          onClick={() => window.location.href = "/"}
        >
          Go Home
        </button>
      </div>
    </div>
  );
}

export default NotFound;
