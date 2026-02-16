import React, { useState, useEffect } from "react";
import DashboardHeader from "../../components/DashboardHeader/DashboardHeader";
import { useHistory } from "react-router-dom";
import { calculateRange, sliceData } from "../../utils/table-pagination";
import "../Admin/Owners.css";
import axios from "axios";


function Owners() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState([]);
  const [axiosData, setAxiosdata] = useState([]);
  const [owners, setOwners] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const history = useHistory();
  




  useEffect(() => {
    axios
      .get("http://localhost:8080/vendor")
      .then((response) => {
        console.log("data"+response.data.data);
        setAxiosdata(response.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    setPagination(calculateRange(axiosData, 5));
    setOwners(sliceData(axiosData, page, 5));
  }, [axiosData, page]);

  // Search
  const __handleSearch = (event) => {
    debugger;

    console.log(event.target.value);
    setSearch(event.target.value);
    if (event.target.value !== "") {
      
      let search_results = owners.filter(
        (item) =>
          item.vendor_name.toLowerCase().includes(search.toLowerCase()) ||
          item.vendor_phone_no.toLowerCase().includes(search.toLowerCase()) ||
          item.vendor_revenue.toLowerCase().includes(search.toLowerCase())
      );
      setOwners(search_results);
    } else {
      __handleChangePage(1);
    }
  };

  // Change Page
  const __handleChangePage = (new_page) => {
    setPage(new_page);
    setOwners(sliceData(axiosData, new_page, 5));
  };

 
  const navigateToPage = (vendor_id) => {
    const vendor = axiosData.find(
      (vendor) => vendor.vendor_id === vendor_id
    );
    history.push({
      pathname: "/update-owner",
      state: { vendor },
    });
  };

  const removeRecord = (No) => {
    axios
      .delete(`http://localhost:8080/deletevendor/${No}`, {
        data: {
          id: No, // the ID of the data you want to delete
        },
      })
      .then((response) => {
        console.log(response.data); // the response from the server
        axios
          .get("http://localhost:8080/vendor")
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
    history.push("/add-owner");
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
                    </button></div>
        <div className="dashboard-content-header">
          <h2>Owners List</h2>
         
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
            {/* <th>EMAIL</th> */}
            <th>PHONE NUMBER</th>
            <th>REVENUE</th>

            <th>UPDATE</th>
            <th>DELETE</th>
          </thead>

          {owners.length !== 0 ? (
            <tbody>
              {owners.map((order, index) => (
                <tr key={index}>
                  <td>
                    <span>{order.vendor_id}</span>
                  </td>
                  <td>
                    <span>{order.vendor_name}</span>
                  </td>
                  <td>
                    <div>
                      <span>{order.vendor_phone_no}</span>
                    </div>
                  </td>
                  <td>
                    <div>
                      <span>
                        {order.vendor_revenue}
                        {/* {order.last_name} */}
                      </span>
                    </div>
                  </td>
                  <td>
                    <button
                      className="owners-update-dashbord-header-btn"
                      onClick={() => {
                        navigateToPage(order.vendor_id);
                      }}
                    >
                      Update
                    </button>
                  </td>
                  <td>
                    <button
                      className="owners-delete-dashbord-header-btn"
                      onClick={() => {
                        removeRecord(order.vendor_id);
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
        
        {owners.length !== 0 ? (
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

export default Owners;
