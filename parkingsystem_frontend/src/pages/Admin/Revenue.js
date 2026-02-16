import React, { useState, useEffect } from "react";
import DashboardHeader from "../../components/DashboardHeader/DashboardHeader";
import "../Admin/Totalrevenue.css";
import axios from "axios";


function Revenue() {
 
  // const [axiosData, setAxiosdata] = useState([]);
  // const [refresh, setRefresh] = useState(false);


  const [totalValue, setTotalValue] = useState(0);

  useEffect(() => {
    axios.get("http://localhost:8080/totalrevenue")
      .then(response => {
        // Assuming the API returns an object with a 'totalValue' property
        setTotalValue(response.data);
      })
      .catch(error => {
        console.log(error);
      });
  }, []);



  // const [data, setData] = useState([]);
  // const [totalValue, setTotalValue] = useState(0);
  // useEffect(() => {
  //   axios.get("http://localhost:4000/revenue")
  //     .then(response => {
  //       setData(response.data);
  //     })
  //     .catch(error => {
  //       console.log(error);
  //     });
  // }, []);

  // useEffect(() => {
  //   let total = 0;
  //   data.forEach(item => {
  //     total += item.value;
  //   });
  //   setTotalValue(total);
  // }, [data]);



  // useEffect(() => {
  //   axios
  //     .get("http://localhost:4000/totalrevenue")
  //     .then((response) => {
  //       console.log("data"+response.data.data);
  //       setAxiosdata(response.data.data);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, []);

  // useEffect(() => {}, [refresh]);


///////////********************************************************* */




  return (
    <div className="dashboard-content">
      <DashboardHeader />

      <div className="dashboard-content-container">
        <div className="dashboard-content-header">
          <h2>ParkingSpace List</h2>
          {/* <div className="dashboard-content-search">
          </div> */}
        </div>

        <div className="dashboard-content-input">
          {/* setAxiosdata(response.data.data); */}
          </div>
          <h1>Total Value: {totalValue.data}</h1>

      </div>
    </div>
  );
}

export default Revenue;
