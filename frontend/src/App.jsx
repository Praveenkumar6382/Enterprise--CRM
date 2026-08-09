import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Leads from "./pages/Leads";
import Customers from "./pages/Customers";
import Pipeline from "./pages/Pipeline";
import Dashboard from "./pages/Dashboard";
import Layout from "./components/Layout";
import Notifications from "./pages/Notifications";
import ActivityLogs from "./pages/ActivityLogs";
import Reports from "./pages/Reports";
import Billing from "./pages/Billing";
import Users from "./pages/Users";
import Task from "./pages/Task";
import AddTask from "./pages/AddTask";
import EditTask from "./pages/EditTask";
import AIAssistant from "./pages/AIAssistant";

function App() {
  // ✅ SAFE USER FETCH
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const role = user?.role; // "Admin" | "Manager" | "Sales"

  return (
    <BrowserRouter>
      <Routes>
        {/* AUTH ROUTES */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* PROTECTED APP ROUTES */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/customers" element={<Customers />} />
         <Route path="/task" element={<Task />} />  
        <Route path="/add-task" element={<AddTask/>}/>
        <Route path="/edit-task/:id" element={<EditTask />} />


          {/* ✅ ADMIN + MANAGER */}
          

          <Route path="/pipeline" element={<Pipeline />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/activities" element={<ActivityLogs />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/ai-assistant" element={<AIAssistant />}
/>

          {/* ✅ ADMIN ONLY */}
          <Route
            path="/billing"
            element={
              role === "Admin" ? <Billing /> : <Navigate to="/dashboard" />
            }
          />

          <Route
            path="/users"
            element={
              role === "Admin" ? <Users /> : <Navigate to="/dashboard" />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
