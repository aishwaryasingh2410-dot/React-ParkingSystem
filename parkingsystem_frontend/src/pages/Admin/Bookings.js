import React, { useState, useEffect } from "react";
import DashboardHeader from "../../components/DashboardHeader/DashboardHeader";
import { useHistory } from "react-router-dom";
import { calculateRange, sliceData } from "../../utils/table-pagination";
import "../Admin/Bookings.css";
import axios from "axios";


function Bookings(){
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState([]);
  const [axiosData, setAxiosdata] = useState([]);
  const [booking, setBooking] = useState([]);
  const [parksingspace, setParkingspace] = useState([]);
  const [customers, setCustomers] = useState([]);
  // const [, setParkingspace] = useState([]);
  // const combinedData = booking.concat(parksingspace, customers);

  const [refresh, setRefresh] = useState(false);
  const history = useHistory();


  const [totalValue, setTotalValue] = useState(0);
  useEffect(() => {
    axios.get("http://localhost:8080/bookingamount")
      .then(response => {
        // Assuming the API returns an object with a 'totalValue' property
        setTotalValue(response.data);
      })
      .catch(error => {
        console.log(error);
      });
  }, []);


  useEffect(() => {
    axios
      .get("http://localhost:8080/booking")
      .then((response) => {
        console.log("data"+response.data);
      console.log(  JSON.stringify(response.data.data));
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
          item.customers.customer_name.toLowerCase().includes(search.toLowerCase()) ||
          item.customers.email.toLowerCase().includes(search.toLowerCase()) ||
          item.customers.phone_no.toLowerCase().includes(search.toLowerCase()) ||
          item.parkingspace.parkingspace_name.toLowerCase().includes(search.toLowerCase()) 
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

//   const navigateToPage =()=>{
//     history.push('/update-booking');
// }

  const removeRecord = (booking_id) => {
    axios
      .delete(`http://localhost:8080/deleteBooking/${booking_id}`, {
        data: {
          id: booking_id, // the ID of the data you want to delete
        },
      })
      .then((response) => {
        console.log(response.data); // the response from the server
        axios
          .get("http://localhost:8080/booking")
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
          <h2>Booking List</h2>
       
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
        <h2>Total Booking Amount: {totalValue.data}</h2>
        <table>
          <thead>
            <th>ID</th>
            <th>CUSTOMER</th>
            <th>EMAIL</th>
            <th>CUSTOMER MOBILE</th>
            <th>PARKING SPACE</th>
            <th>BOOKING DATE</th>
            <th>AMOUNT</th>
            <th>IN TIME</th>
            <th>OUT TIME</th>
            <th>DELETE</th>
          </thead>

          {booking.length !== 0 ? (
            <tbody>
              {booking.map((order, index) => (
                <tr key={index}>
                   <td>
                    <span>{order.booking_id}</span>
                  </td>
                  <td>
                  <div>
                    <span>{order.customers.customer_name}</span>
                    </div>

                  </td>
                  <td>
                    <span>{order.customers.email}</span>
                  </td>
                  <td>
                    <div>
                      <span>{order.customers.phone_no}</span>
                    </div>
                  </td>
                  <td>
                    <div>
                      <span>{order.parkingspace.parkingspace_name}</span>
                    </div>
                  </td><td>
                    <div>
                      <span>{order.date_Booked}</span>
                    </div>
                  </td>
                  <td>
                    <div>
                      <span>{order.amount}</span>
                    </div>
                  </td>
                  <td>
                    <div>
                      <span>{order.in_time}</span>
                    </div>
                  </td><td>
                    <div>
                      <span>{order.out_time}</span>
                    </div>
                  </td>
                  {/* <td>
                    <button
                      className="booking-update-dashbord-header-btn"
                      onClick={() => {
                        navigateToPage(order);
                      }}
                    >
                      Update
                    </button>
                  </td> */}
                  <td>
                    <button
                      className="booking-delete-dashbord-header-btn"
                      onClick={() => {
                        removeRecord(order.booking_id);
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

export default Bookings;