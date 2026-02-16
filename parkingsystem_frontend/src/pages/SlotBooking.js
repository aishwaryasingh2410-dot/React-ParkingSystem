import React, { useState } from "react";
import {
  MDBCard,
  MDBCardBody,
  MDBCol,
  MDBListGroup,
  MDBListGroupItem,
  MDBRow,
} from "mdb-react-ui-kit";
import "./Styles.css";
import VerticalRectangleButton from "../components/VerticalRectangleButton";
import { useLocation } from "react-router-dom";

function SlotBooking() {
  const defaultClassName = "vertical-rectangle-button";
  const selectedClassName = "vertical-rectangle-button-selected ";
  const [style, setStyle] = useState(defaultClassName);

  const location = useLocation();
  const parkingId = location.state.id;
  const vendor_id = location.state.vendor_id;

  const handleClick = (className) => {
    // setStyle(selectedClassName);
    // console.log(`Button clicked with class name: ${className}`);
  };

  return (
    <center>
      <div className="container" style={{ marginLeft: "300px" }}>
        <div
          style={{ paddingBottom: "20px", paddingTop: "20px" }}
          className="row"
        >
          <div className="col-md-2">
            <VerticalRectangleButton
              text="S1"
              onClick={handleClick}
              styleClass={style}
              id={parkingId}
              vendor_id={vendor_id}
            />
          </div>
          <div className="col-md-2">
            <VerticalRectangleButton
              text="S2"
              onClick={handleClick}
              styleClass={style}
              id={parkingId}
              vendor_id={vendor_id}
            />
          </div>
          <div className="col-md-2">
            <VerticalRectangleButton
              text="S3"
              onClick={handleClick}
              styleClass={style}
              id={parkingId}
              vendor_id={vendor_id}
            />
          </div>
          <div className="col-md-2">
            <VerticalRectangleButton
              text="S4"
              onClick={handleClick}
              styleClass={style}
              id={parkingId}
              vendor_id={vendor_id}
            />
          </div>
          {/* <div class="col-md-2">
            <VerticalRectangleButton
              text="S5"
              onClick={handleClick}
              styleClass={style}
            />
          </div> */}
          <br />
        </div>
        <div className="row">
          <div className="col-md-2">
            <VerticalRectangleButton
              text="S5"
              onClick={handleClick}
              styleClass={style}
              id={parkingId}
              vendor_id={vendor_id}
            />
          </div>
          <div className="col-md-2">
            <VerticalRectangleButton
              text="S6"
              onClick={handleClick}
              styleClass={style}
              id={parkingId}
              vendor_id={vendor_id}
            />
          </div>
          <div className="col-md-2">
            <VerticalRectangleButton
              text="S7"
              onClick={handleClick}
              styleClass={style}
              id={parkingId}
              vendor_id={vendor_id}
            />
          </div>
          <div className="col-md-2">
            <VerticalRectangleButton
              text="S8"
              onClick={handleClick}
              styleClass={style}
              id={parkingId}
              vendor_id={vendor_id}
            />
          </div>
          {/* <div class="col-md-2">
            <VerticalRectangleButton
              text="S9"
              onClick={handleClick}
              styleClass={style}
            />
          </div> */}
        </div>

        <div
          style={{ paddingBottom: "20px", paddingTop: "100px" }}
          className="row"
        >
          <div className="col-md-2">
            <VerticalRectangleButton
              text="S9"
              onClick={handleClick}
              styleClass={style}
              id={parkingId}
              vendor_id={vendor_id}
            />
          </div>
          <div className="col-md-2">
            <VerticalRectangleButton
              text="S10"
              onClick={handleClick}
              styleClass={style}
              id={parkingId}
              vendor_id={vendor_id}
            />
          </div>
          <div className="col-md-2">
            <VerticalRectangleButton
              text="S11"
              onClick={handleClick}
              styleClass={style}
              id={parkingId}
              vendor_id={vendor_id}
            />
          </div>
          <div className="col-md-2">
            <VerticalRectangleButton
              text="S12"
              onClick={handleClick}
              styleClass={style}
              id={parkingId}
              vendor_id={vendor_id}
            />
          </div>
          {/* <div class="col-md-2">
            <VerticalRectangleButton
              text="S14"
              onClick={handleClick}
              styleClass={style}
            />
          </div> */}
        </div>
        <div className="row">
          <div className="col-md-2">
            <VerticalRectangleButton
              text="S13"
              onClick={handleClick}
              styleClass={style}
              id={parkingId}
              vendor_id={vendor_id}
            />
          </div>
          <div className="col-md-2">
            <VerticalRectangleButton
              text="S14"
              onClick={handleClick}
              styleClass={style}
              id={parkingId}
              vendor_id={vendor_id}
            />
          </div>
          <div className="col-md-2">
            <VerticalRectangleButton
              text="S15"
              onClick={handleClick}
              styleClass={style}
              id={parkingId}
              vendor_id={vendor_id}
            />
          </div>
          <div className="col-md-2">
            <VerticalRectangleButton
              text="S16"
              onClick={handleClick}
              styleClass={style}
              id={parkingId}
              vendor_id={vendor_id}
            />
          </div>
          {/* <div class="col-md-2">
            <VerticalRectangleButton />
          </div> */}
        </div>
      </div>
    </center>
  );
}

export default SlotBooking;
