import React, { useState, useEffect } from "react";
import DashboardHeader from "../../components/DashboardHeader/DashboardHeader";
import { useHistory } from "react-router-dom";
import { calculateRange, sliceData } from "../../utils/table-pagination";
import "../Admin/Parkingspace.css";
import UpdateParkingSpace from "./UpdateParkingSpace";
import axios from "axios";

function ParkingSpace() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState([]);
  const [axiosData, setAxiosdata] = useState([]);
  const [parkingspace, setParkingSpace] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const history = useHistory();

  useEffect(() => {
    axios
      .get("http://localhost:8080/parkingspace")
      .then((response) => {
        console.log("data" + response.data.data);
        setAxiosdata(response.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    setPagination(calculateRange(axiosData, 5));
    setParkingSpace(sliceData(axiosData, page, 5));
  }, [axiosData, page]);

  // Search
  const __handleSearch = (event) => {
    debugger;
    console.log(event.target.value);
    setSearch(event.target.value);
    if (event.target.value !== "") {
      console.log(event.target.value);

      let search_results = parkingspace.filter(
        (item) =>
          // console.log(item.parkingspace_name);
          item.parkingspace_name.toLowerCase().includes(search.toLowerCase()) ||
          item.type_of_vehicle.toLowerCase().includes(search.toLowerCase()) ||
          // item.no_of_slots.toLowerCase().includes(search.toLowerCase()) ||
          item.parkingspace_address.toLowerCase().includes(search.toLowerCase())
        //item.pincode.toLowerCase().includes(search.toLowerCase())
      );
      setParkingSpace(search_results);
    } else {
      __handleChangePage(1);
    }
  };

  // Change Page
  const __handleChangePage = (new_page) => {
    setPage(new_page);
    setParkingSpace(sliceData(axiosData, new_page, 5));
  };

  // const navigateToPage = (parkingspace_id) => {
  //   history.push({
  //     pathname: "/update-parkingspace",
  //     state: { parkingspace_id },
  //   });
  // };

  const navigateToPage = (parkingspace_id) => {
    const parkingspace = axiosData.find(
      (parkingspace) => parkingspace.parkingspace_id === parkingspace_id
    );
    history.push({
      pathname: "/update-parkingspace",
      state: { parkingspace },
    });
  };

  const removeRecord = (No) => {
    axios
      .delete(`http://localhost:8080/deleteParkingSpace/${No}`, {
        data: {
          id: No, // the ID of the data you want to delete
        },
      })
      .then((response) => {
        console.log(response.data); // the response from the server
        axios
          .get("http://localhost:8080/parkingspace")
          .then((response) => {
            console.log(response.data.data);
            setAxiosdata(response.data.data);
          })
          .catch((error) => {
            console.log(error);
          });
      })
      .catch((error) => {
        console.error(error); // if an error occurs
      });
  };

  const handleAdd = () => {
    history.push("/add-parkingspace");
  };

  useEffect(() => {}, [refresh]);

  return (
    <div className="dashboard-content">
      <DashboardHeader />

      <div className="dashboard-content-container">
        <div>
          <button
            className="parkingspace-update-dashbord-header-btn"
            onClick={handleAdd}
          >
            Add
          </button>
        </div>
        <div className="dashboard-content-header">
          <h2>ParkingSpace List</h2>
          <div className="dashboard-content-search">
            <input
              type="text"
              value={search}
              placeholder="Search.."
              className="dashboard-content-input"
              onChange={(e) => __handleSearch(e)}
            />
          </div>
        </div>

        <table>
          <thead>
            <th>ID</th>
            <th>NAME</th>
            <th>VEHICLE</th>
            <th>NO OF SLOTS</th>
            <th>ADDRESS</th>
            <th>PINCODE</th>
            <th>UPDATE</th>
            <th>DELETE</th>
          </thead>

          {parkingspace.length !== 0 ? (
            <tbody>
              {parkingspace.map((parkingspace, index) => (
                <tr key={index}>
                  <td>
                    <span>{parkingspace.parkingspace_id}</span>
                  </td>
                  <td>
                    <span>{parkingspace.parkingspace_name}</span>
                  </td>
                  <td>
                    <div>
                      <span>{parkingspace.type_of_vehicle}</span>
                    </div>
                  </td>
                  <td>
                    <div>
                      <span>{parkingspace.no_of_slots}</span>
                    </div>
                  </td>
                  <td>
                    <div>
                      <span>{parkingspace.parkingspace_address}</span>
                    </div>
                  </td>
                  <td>
                    <div>
                      <span>
                        {parkingspace.pincode}
                        {/* {order.last_name} */}
                      </span>
                    </div>
                  </td>
                  <td>
                    <button
                      className="parkingspace-update-dashbord-header-btn"
                      onClick={() => {
                        navigateToPage(parkingspace.parkingspace_id);
                      }}
                    >
                      Update
                    </button>
                  </td>
                  <td>
                    <button
                      className="parkingspace-delete-dashbord-header-btn"
                      onClick={() => {
                        removeRecord(parkingspace.parkingspace_id);
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          ) : null}
        </table>

        {parkingspace.length !== 0 ? (
          <div className="dashboard-content-footer">
            {pagination.map((item, index) => (
              <span
                key={index}
                className={item === page ? "active-pagination" : "pagination"}
                onClick={() => __handleChangePage(item)}
              >
                {item}
              </span>
            ))}
          </div>
        ) : (
          <div className="dashboard-content-footer">
            <span className="empty-table">No data</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default ParkingSpace;

// function navigateToPage(id, name , type, slots, address, pin){
//   const click = {
//     parkingspace_id : id,
//     parkingspace_name : name,
//     type_of_vehicle : type,
//     no_of_slots : slots,
//     pincode : pin,
// };
//   history.push("/update-parkingspace", click);
// };
