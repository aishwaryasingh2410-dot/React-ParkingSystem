import React, { useState } from "react";
import DashboardHeader from "../../components/DashboardHeader/DashboardHeader";
import axios from "axios";
import { useHistory } from "react-router-dom";
import ReactDOM from "react-dom";
import ImageUploading from "react-images-uploading";
import "./AddparkingSpace.css";

function AddParkingSpace() {
  const history = useHistory();

  const [formData, setFormData] = useState({
    vendor_id: "",
    parkingspace_name: "",
    type_of_vehicle: "",
    no_of_slots: "",
    parkingspace_address: "",
    pincode: "",
    images: "",
  });

  const [images, setImages] = useState([]);
  const maxNumber = 69;
  const onChange = (imageList, addUpdateIndex) => {
    // console.log(imageList);

    // console.log(JSON.stringify(imageList, addUpdateIndex));
    setImages(imageList);
    console.log(imageList[0].file.name);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const imageName = images.length > 0 ? images[0].file.name : "";
    const updatedFormData = { ...formData, images: imageName };
    console.log("new  form data" + JSON.stringify(updatedFormData));
    axios
      .post("http://localhost:8080/addParkingSpace", updatedFormData)
      .then((response) => {
        console.log(response.data);
        history.push("/admin-parkingspace");
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <>
      <div className="dashboard-content">
        <DashboardHeader />
        <div className="dashboard-content-container">
          <div className="dashboard-content-header">
            <h2>Add ParkingSpace</h2>
          </div>
          <div>
            <ImageUploading
              multiple
              value={images}
              onChange={onChange}
              maxNumber={maxNumber}
              dataURLKey="data_url"
              acceptType={["jpg"]}
            >
              {({
                imageList,
                onImageUpload,
                onImageRemoveAll,
                onImageUpdate,
                onImageRemove,
                isDragging,
                dragProps,
              }) => (
                // write your building UI
                <div className="upload__image-wrapper">
                  <button
                    style={isDragging ? { color: "red" } : null}
                    onClick={onImageUpload}
                    {...dragProps}
                  >
                    Click or Drop here
                  </button>

                  {imageList.map((image, index) => (
                    <div key={index} className="image-item">
                      <img src={image.data_url} alt="" width="100" />
                      <div className="image-item__btn-wrapper">
                        {/* <button onClick={() => onImageUpdate(index)}>
                          Update
                        </button> */}
                        <button onClick={() => onImageRemove(index)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ImageUploading>
          </div>
          <form onSubmit={handleSubmit}>
            <div>
              Vendor ID :
              <input
                type="number"
                name="vendor_id"
                value={formData.vendor_id}
                onChange={handleChange}
              />
            </div>
            <br />
            <div>
              Parking Space Name :
              <input
                type="text"
                name="parkingspace_name"
                value={formData.parkingspace_name}
                onChange={handleChange}
              />
            </div>
            <br />
            <div>
              Type of Vehicle :
              <input
                type="text"
                name="type_of_vehicle"
                value={formData.type_of_vehicle}
                onChange={handleChange}
              />
            </div>
            <br />

            <div>
              No of Slots :
              <input
                type="number"
                name="no_of_slots"
                value={formData.no_of_slots}
                onChange={handleChange}
              />
            </div>
            <br />
            <div>
              Parking Space Address :
              <input
                type="text"
                name="parkingspace_address"
                value={formData.parkingspace_address}
                onChange={handleChange}
              />
            </div>
            <br />
            <div>
              Pincode :
              <input
                type="number"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
              />
            </div>
            <br />
            <button
              className="parkingspace-update-dashbord-header-btn"
              type="submit"
            >
              Add Parking Space
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default AddParkingSpace;
