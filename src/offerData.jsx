import React from "react";
import offerData from "./data";

const OfferData = () => {
  return (
    <>
    {/* <h1>Save More as you order</h1> */}
      <div className="offers-container">
        {offerData.map((offer) => (
          <div className="offer-card" key={offer.id}>

            <img
              src={offer.bannerImage}
              alt={offer.title}
              className="offer-image"
            />

            <h3 className="offer-title">{offer.title}</h3>

            <p className="offer-min">
              Min Order ₹{offer.minOrderValue}
            </p>

            <button className="offer-btn">
              {offer.ctaText}
            </button>
            <br />
            <a className="offer-link" href="#">
              {offer.detailsLink}
            </a>

          </div>
        ))}
      </div>
    </>
  );
};

export default OfferData;

