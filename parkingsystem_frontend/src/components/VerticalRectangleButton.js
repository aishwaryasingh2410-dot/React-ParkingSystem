import React, { useState } from "react";
import "./VerticalRectangleButton.css";
import { useHistory } from "react-router-dom";

const VerticalRectangleButton = ({
  text,
  onClick,
  styleClass,
  id,
  vendor_id,
}) => {
  const defaultClassName = "vertical-rectangle-button";
  const selectedClassName = "vertical-rectangle-button-selected ";
  const [style, setStyle] = useState(defaultClassName);
  const [currentDate, setCurrentDate] = useState(new Date());

  const history = useHistory();

  const className = styleClass || defaultClassName;

  const handleClick = (text) => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);
    var date = currentDate.toLocaleString();
    console.log(date);
    separateDateAndTime(date, text);
    setStyle(selectedClassName);
  };

  function separateDateAndTime(dateAndTime, text) {
    let dateTimeString = dateAndTime;
    let dateTimeArr = dateTimeString.split(", ");
    let date = dateTimeArr[0];
    let time = dateTimeArr[1];

    console.log(date); // Output: "3/5/2023" create intime and outtime using this
    console.log(time); // Output: "10:29:02 AM" create intime and outtime using this

    var dateNew = new Date("January 1, 1970 " + time); // create a date object with the given time

    dateNew.setHours(dateNew.getHours() + 3); // add 2 hours to the date object

    var newTime = dateNew.toLocaleTimeString("en-US", {
      hour12: true,
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
    }); // format the updated time

    alert(
      " Slot: " +
        text +
        " Date: " +
        date +
        " In Time: " +
        time +
        " Out time " +
        newTime
    );

    history.push({
      pathname: "/payment",
      state: {
        dateOfBooking: date,
        slot: text,
        inTime: time,
        outTime: newTime,
        parkingId: id,
        vendor_id: vendor_id,
      },
    });
  }

  return (
    <button className={style} onClick={() => handleClick(text)}>
      {text}
    </button>
  );
};

export default VerticalRectangleButton;
