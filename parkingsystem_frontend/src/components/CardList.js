import CardBootstrap from "./CardBootstrap";
import { useState, useEffect } from "react";
import React, { memo } from "react";

const CardList = ({ parkings, btnText, className, routeUrl, component }) => {
  return (
    <div className="card-list">
      {component === "booking"
        ? parkings.map((parking) => (
            <CardBootstrap
              key={parking.booking_id}
              parking={parking}
              idToPass={parking.booking_id}
              btnText={btnText}
              className={className}
              routeUrl={routeUrl}
            />
          ))
        : parkings.map((parking) => (
            <CardBootstrap
              key={parking.parkingspace_id}
              parking={parking}
              idToPass={parking.parkingspace_id}
              btnText={btnText}
              className={className}
              routeUrl={routeUrl}
            />
          ))}
    </div>
  );
};

export default memo(CardList);
