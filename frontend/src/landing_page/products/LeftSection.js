import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6">
          <img src={imageURL} className="img-fluid animate__animated animate__fadeInLeft" />
        </div>
        <div className="col-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDesription}</p>
          <div>
            <a href={tryDemo}>Try Demo</a>
            <a href={learnMore} style={{ marginLeft: "50px" }}>
              Learn More
            </a>
          </div>
          <div className="mt-3">
            <a href={googlePlay}>
              <img src="/images/googlePlayBadge.svg" className="img-fluid animate__animated animate__fadeInUp" />
            </a>
            <a href={appStore}>
              <img
                src="/images/appstoreBadge.svg"
                style={{ marginLeft: "50px" }}
                className="img-fluid animate__animated animate__fadeInUp animate__delay-1s"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
