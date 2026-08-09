import { useEffect, useState } from "react";
import axios from "axios";
import CustomerForm from "./CustomerForm";
import socket from "../socket/socket";

function Customers() {

  const [customers,setCustomers] = useState([]);
  const [editingCustomer,setEditingCustomer] = useState(null);

  const token = localStorage.getItem("token");


  const fetchCustomers = async()=>{

    try{

      const res = await axios.get(
        "http://localhost:5000/api/customers",
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );

      setCustomers(res.data);

    }catch(err){
      console.log(err);
    }

  };
  useEffect(() => {
  fetchCustomers();

  const tenantId = localStorage.getItem("tenantId");

  if (tenantId) {
    socket.emit("joinTenant", tenantId);
  }

  socket.on("customerCreated", () => {
    fetchCustomers();
  });

  socket.on("customerUpdated", () => {
    fetchCustomers();
  });

  socket.on("customerDeleted", () => {
    fetchCustomers();
  });

  return () => {
    socket.off("customerCreated");
    socket.off("customerUpdated");
    socket.off("customerDeleted");
  };
}, []);



  const deleteCustomer = async(id)=>{

    if(!window.confirm("Delete customer?"))
      return;


    await axios.delete(
      `http://localhost:5000/api/customers/${id}`,
      {
        headers:{
          Authorization:`Bearer ${token}`
        }
      }
    );


    fetchCustomers();

  };



return (

<div className="p-6">


<h2 className="text-2xl font-bold mb-5">
Customers
</h2>



<CustomerForm

fetchCustomers={fetchCustomers}

editingCustomer={editingCustomer}

setEditingCustomer={setEditingCustomer}

/>



<table className="w-full bg-white shadow rounded-xl">

<thead>

<tr className="bg-slate-900 text-white">

<th className="p-3">
Name
</th>

<th>
Email
</th>

<th>
Phone
</th>

<th>
Stage
</th>

<th>
Action
</th>


</tr>

</thead>


<tbody>


{
customers.map(customer=>(

<tr key={customer._id}
className="border-b">


<td className="p-3">
{customer.name}
</td>


<td>
{customer.email}
</td>


<td>
{customer.phone}
</td>


<td>
{customer.stage}
</td>


<td className="flex gap-2 p-3">


<button

onClick={()=>setEditingCustomer(customer)}

className="bg-blue-500 text-white px-3 py-1 rounded"

>
Edit
</button>



<button

onClick={()=>deleteCustomer(customer._id)}

className="bg-red-500 text-white px-3 py-1 rounded"

>
Delete
</button>



</td>


</tr>

))
}


</tbody>


</table>


</div>

)

}


export default Customers;