import axios from "axios";

const API =
"http://localhost:5000/api/billing";

export const createOrder = () =>
 axios.post(
  `${API}/create-order`,
  {},
  {
   headers:{
    Authorization:
    `Bearer ${
     localStorage.getItem("token")
    }`
   }
  }
 );

export const verifyPayment =
(data)=>
 axios.post(
 `${API}/verify`,
 data,
 {
  headers:{
   Authorization:
   `Bearer ${
    localStorage.getItem("token")
   }`
  }
 }
);