import React, { useRef, useState, useEffect } from "react";
import "../DetailView/detail.css";
import DetailsThumb from "../DetailView/DetailsThumb";
import { useHistory } from "react-router-dom";
import { useLocation } from "react-router-dom";
import axios from "axios";

const Detail = () => {
  const images = require.context("../../assets/parkingspaces", true);
  const someVariable = "1.jpg";

  const location = useLocation();
  const id = location.state.id;
  const img = location.state.imgName;
  console.log("id of image space" + img);
  // vendorId = location.state.vendorId;
  const [parkingSpaceData, setparkingSpaceData] = useState({
    parkingspace_id: "",
    parkingspace_name: "",
    parkingspace_address: "",
    pincode: "",
    no_of_slots: "",
    images: "",
  });

  useEffect(() => {
    axios
      .get(`http://localhost:8080/parkingspacelist/${id}`)
      .then((response) => {
        console.log(response.data.data);
        setparkingSpaceData(response.data.data);
        console.log("image = " + parkingSpaceData.images);
      })
      .catch((error) => {
        console.log("failed axios");
      });
  }, [id]);

  useEffect(() => {
    const products = [
      {
        _id: parkingSpaceData.parkingspace_id,
        title: parkingSpaceData.parkingspace_name,
        src: [
          "https://www.upsieutoc.com/images/2020/06/27/img1.jpg",
          "https://www.upsieutoc.com/images/2020/06/27/img2.jpg",
          "https://www.upsieutoc.com/images/2020/06/27/img3.jpg",
          "https://www.upsieutoc.com/images/2020/06/27/img4.jpg",
        ],
        content: `Address : ${parkingSpaceData.parkingspace_address}`,
        pincode: `Pin Code : ${parkingSpaceData.pincode}`,
        no_of_slots: `No of Slots : ${parkingSpaceData.no_of_slots}`,
        price: 50,
        colors: ["red", "black", "crimson", "teal"],
        count: 1,
      },
    ];
    setProducts(products);
  }, [parkingSpaceData]);

  const [products, setProducts] = useState([]);
  const [index, setIndex] = useState(0);
  const history = useHistory();
  const myRef = useRef();

  const handleTab = (index) => {
    setIndex(index);
    const images = myRef.current.children;
    for (let i = 0; i < images.length; i++) {
      images[i].className = images[i].className.replace("active", "");
    }
    images[index].className = "active";
  };

  const handleBookButtonClick = () => {
    history.push({
      pathname: "/slot-booking",
      state: {
        id: parkingSpaceData.parkingspace_id,
        vendor_id: parkingSpaceData.vendor_id,
      },
    });
  };

  return (
    <div className="app">
      {products.map((item) => (
        <div className="details" key={item._id}>
          <div className="big-img">
            <img src={images(`./${img}`)} alt="" />
          </div>

          <div className="box">
            <div className="row">
              <h2>{item.title}</h2>
              <span>Price: ₹. {item.price}</span>
            </div>
            {/* <Colors colors={item.colors} /> */}

            <p>{item.content}</p>
            <p>{item.pincode}</p>
            {/* <p>{item.no_of_slots}</p> */}

            {/* <DetailsThumb images={item.src} tab={handleTab} myRef={myRef} /> */}
            <button
              className="detail-update-dashbord-header-btn"
              onClick={handleBookButtonClick}
            >
              Book
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Detail;
