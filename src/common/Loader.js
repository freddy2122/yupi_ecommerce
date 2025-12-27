/* eslint-disable @next/next/no-img-element */
import React, { Fragment, useEffect, useState } from "react";

const Loader = (props) => {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    setTimeout(function () {
      setIsLoading(false);
    }, 1000);
  }, []);
  const wrapperStyle = {
    position: "fixed",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
    zIndex: 9999,
  };

  const logoStyle = {
    maxWidth: "220px",
    width: "50vw",
    height: "auto",
    display: "block",
    animation: "loaderPulseFade 1.2s ease-in-out infinite",
  };
  return (
    <Fragment>
      {isLoading ? (
        <div className="loader-wrapper" style={wrapperStyle}>
          <div>
            <img src="/Detox-Health-Cap.png" alt="loader" style={logoStyle} />
          </div>
          <style jsx>{`
            @keyframes loaderPulseFade {
              0% {
                opacity: 0.65;
                transform: scale(0.98);
              }
              50% {
                opacity: 1;
                transform: scale(1.03);
              }
              100% {
                opacity: 0.65;
                transform: scale(0.98);
              }
            }
          `}</style>
        </div>
      ) : (
        props.children
      )}
    </Fragment>
  );
};

export default Loader;
