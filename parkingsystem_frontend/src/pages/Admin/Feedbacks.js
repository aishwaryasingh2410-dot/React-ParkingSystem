import React, { useState, useEffect } from "react";
import DashboardHeader from "../../components/DashboardHeader/DashboardHeader";
import { useHistory } from "react-router-dom";
import { calculateRange, sliceData } from "../../utils/table-pagination";
import "../Admin/Feedback.css";
import axios from "axios";


function Feedbacks() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState([]);
  const [axiosData, setAxiosdata] = useState([]);
  const [booking, setBooking] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const history = useHistory();


  useEffect(() => {
    axios
      .get("http://localhost:8080/booking/feedbacks")
      .then((response) => {
        debugger;
        console.log("data"+response.data.data);
        setAxiosdata(response.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    setPagination(calculateRange(axiosData, 5));
    setBooking(sliceData(axiosData, page, 5));
  }, [axiosData, page]);

  // Search
  const __handleSearch = (event) => {
    console.log(event.target.value);
    setSearch(event.target.value);
    if (event.target.value !== "") {
      let search_results = booking.filter(
        (item) =>
          item.toLowerCase().includes(search.toLowerCase())    
      );
      setBooking(search_results);
    } else {
      __handleChangePage(1);
    }
  };

  // Change Page
  const __handleChangePage = (new_page) => {
    setPage(new_page);
    setBooking(sliceData(axiosData, new_page, 5));
  };



  useEffect(() => {}, [refresh]);

  return (
    <div className="dashboard-content">
      <DashboardHeader />

      <div className="dashboard-content-container">
        <div className="dashboard-content-header">
          <h2>Feedbacks List</h2>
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
           
            <th>FEEDBACKS</th>
           
          </thead>
          {booking.length !== 0 ? (
            <tbody>
              {booking.map((order, index) => (
                <tr key={index}>
                  <td>
                    <span>{order}</span>
                  </td>
                  
                </tr>
              ))}
            </tbody>
          ) : null}
        </table>

        {booking.length !== 0 ? (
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

export default Feedbacks;
