import React, { useState, useEffect } from "react";
import DashboardHeader from "../../components/DashboardHeader/DashboardHeader";
import { useHistory } from "react-router-dom";
import { calculateRange, sliceData } from "../../utils/table-pagination";
import "../Admin/Customers.css";
import axios from "axios";

function Customers() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState([]);
  const [axiosData, setAxiosdata] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const history = useHistory();

  useEffect(() => {
    axios
      .get("http://localhost:8080/customers")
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
    setCustomers(sliceData(axiosData, page, 5));
  }, [axiosData, page]);

  // Search
  const __handleSearch = (event) => {
    console.log(event.target.value);
    setSearch(event.target.value);
    if (event.target.value !== "") {
      let search_results = customers.filter(
        (item) =>
          item.customer_name.toLowerCase().includes(search.toLowerCase()) ||
          item.email.toLowerCase().includes(search.toLowerCase()) ||
          item.phone_no.toLowerCase().includes(search.toLowerCase())
      );
      setCustomers(search_results);
    } else {
      __handleChangePage(1);
    }
  };

  // Change Page
  const __handleChangePage = (new_page) => {
    setPage(new_page);
    setCustomers(sliceData(axiosData, new_page, 5));
  };

  const removeRecord = (customer_id) => {
    axios
      .delete(`http://localhost:8080/deleteCustomer/${customer_id}`, {
        data: {
          id: customer_id, // the ID of the data you want to delete
        },
      })
      .then((response) => {
        console.log(response.data); // the response from the server
        axios
          .get("http://localhost:8080/customers")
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

  useEffect(() => {}, [refresh]);

  return (
    <div className="dashboard-content">
      <DashboardHeader />

      <div className="dashboard-content-container">
        <div className="dashboard-content-header">
          <h2>Customers List</h2>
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
            <th>EMAIL</th>
            <th>PHONE NUMBER</th>
            {/* <th>UPDATE</th> */}
            <th>DELETE</th>
          </thead>

          {customers.length !== 0 ? (
            <tbody>
              {customers.map((order, index) => (
                <tr key={index}>
                  <td>
                    <span>{order.customer_id}</span>
                  </td>
                  <td>
                    <span>{order.customer_name}</span>
                  </td>
                  <td>
                    <div>
                      <span>{order.email}</span>
                    </div>
                  </td>
                  <td>
                    <div>
                      <span>
                        {order.phone_no}
                        {/* {order.last_name} */}
                      </span>
                    </div>
                  </td>
                  {/* <td>
                    <button
                      className="customer-update-dashbord-header-btn"
                      onClick={() => {
                        navigateToPage(order);
                      }}
                    >
                      Update
                    </button>
                  </td> */}
                  <td>
                    <button
                      className="customer-delete-dashbord-header-btn"
                      onClick={() => {
                        removeRecord(order.customer_id);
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

        {customers.length !== 0 ? (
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

export default Customers;
