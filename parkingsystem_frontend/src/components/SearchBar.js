import React from "react";
import { MDBCol, MDBIcon } from "mdbreact";

const SearchBar = ({ onChangeHandler, placeholder, className }) => {
  return (
    <center>
      <MDBCol md="6">
        <div className="input-group md-form form-sm form-1 pl-0">
          <div className="input-group-prepend">
            <span
              className="input-group-text purple lighten-3"
              id="basic-text1"
            >
              <MDBIcon icon="search" size="lg" />
            </span>
          </div>
          <input
            className="form-control my-0 py-1"
            type="text"
            placeholder={placeholder}
            onChange={onChangeHandler}
            aria-label="Search"
          />
        </div>
      </MDBCol>
    </center>
  );
};

export default SearchBar;
