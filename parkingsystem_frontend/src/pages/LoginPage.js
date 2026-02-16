import React, { useState, useEffect } from "react";
import { Link, useHistory } from "react-router-dom";
import axios from "axios";

import "../App.css";

export default function SignInPage() {
  const [user, setUser] = useState({ UserName: "", Password: "" });
  const [message, setMessage] = useState("");
  var emailFromResponse = "";
  var passwordFromResponse = "";
  var userId;

  var history = useHistory();

  function handleChange(e) {
    console.log(e);
    var copyOfcurrentUserInState = { ...user };
    copyOfcurrentUserInState[e.target.name] = e.target.value;
    console.log(copyOfcurrentUserInState);
    setUser(copyOfcurrentUserInState);
  }

  useEffect(() => {
    const data = {
      email: user.UserName,
      password: user.Password,
    };
    debugger;
    const url = "http://localhost:8080/customerLogin";
    axios
      .post(url, data, {
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        debugger;
        console.log("Response:", response.data);
        emailFromResponse = response.data.data.email;
        passwordFromResponse = response.data.data.password;
        userId = response.data.data.customer_id;
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  }, [user]);

  function signIn() {
    console.log("signin");
    if (
      user.UserName == emailFromResponse &&
      user.Password == passwordFromResponse
    ) {
      debugger;
      sessionStorage.setItem("isloggedin", "true");
      sessionStorage.setItem("userName", user.UserName);
      sessionStorage.setItem("userId", userId);
      history.push("/home");
    } else {
      alert("Login failed. Please check your username and password.");
    }
  }

  return (
    <div style={{ position: "relative", minHeight: "100px" }}>
      <div className="text-center m-5-auto">
        <h2>Sign in to us</h2>
        <form>
          <p>
            <label>Email address</label>
            <br />
            <input
              type="text"
              name="UserName"
              value={user.UserName}
              onChange={handleChange}
              required
            />
          </p>
          <p>
            <label>Password</label>
            {/* <Link to="/forget-password">
              <label className="right-label">Forget password?</label>
            </Link> */}
            <br />
            <input
              type="password"
              name="Password"
              onChange={handleChange}
              value={user.Password}
              required
            />
          </p>
          <p>
            <button id="sub_btn" type="submit" onClick={signIn}>
              Login
            </button>
          </p>
        </form>
        <footer>
          <p>
            First time? <Link to="/register">Create an account</Link>.
          </p>
          <p>
            <Link to="/">Back to Homepage</Link>.
          </p>
        </footer>
      </div>
      <div style={{ width: "200px", height: "200px" }}></div>
    </div>
  );
}
