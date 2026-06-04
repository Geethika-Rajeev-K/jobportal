import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Login from "./pages/Login";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/dashboard/Dashboard";

import ClientList from "./pages/clients/ClientList";
import PartnerList from "./pages/partners/PartnerList";
import JobList from "./pages/jobs/JobList";
import CandidateList from "./pages/candidates/CandidateList";
import ApplicationList from "./pages/applications/ApplicationList";
import PartnerDetails from "./pages/partners/PartnerDetails";
import ClientDetails from "./pages/clients/ClientDetails";
import JobDetails from "./pages/jobs/JobDetails";
import CandidateDetails from "./pages/candidates/CandidateDetails";
import ApplicationDetails from "./pages/applications/ApplicationDetails";
import ProtectedRoute from "./routes/ProtectedRoute";
import AddClient from "./pages/clients/AddClient";
import AddPartner from "./pages/partners/AddPartner";
import EditCandidate from "./pages/candidates/EditCandidate";
import AddJob from "./pages/jobs/AddJob";
import AddCandidate from "./pages/candidates/AddCandidate";
import AddApplication from "./pages/applications/AddApplication";
import EditClient from "./pages/clients/EditClient";
import EditPartner from "./pages/partners/EditPartner";
import EditJob from "./pages/jobs/EditJob";
function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/login"
          element={<Login />}
        />

        <Route element={<MainLayout />}>

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/clients"
            element={<ClientList />}
          />

          <Route
  path="/clients/add"
  element={<AddClient />}
/>

          <Route
  path="/clients/:id"
  element={<ClientDetails />}
/>
<Route
  path="/clients/edit/:id"
  element={<EditClient />}
/>



          <Route
            path="/partners"
            element={<PartnerList />}
          />
          <Route
  path="/partners/:id"
  element={<PartnerDetails />}
/>

<Route
  path="/partners/add"
  element={<AddPartner />}
/>
<Route
  path="/partners/edit/:id"
  element={<EditPartner />}
/>

          <Route
            path="/jobs"
            element={<JobList />}
          />

          <Route
  path="/jobs/:id"
  element={<JobDetails />}
/>
<Route
  path="/jobs/edit/:id"
  element={<EditJob />}
/>

<Route
  path="/jobs/add"
  element={<AddJob />}
/>


          <Route
            path="/candidates"
            element={<CandidateList />}
          />
          <Route
  path="/candidates/add"
  element={<AddCandidate />}
/>

          <Route
  path="/candidates/:id"
  element={<CandidateDetails />}
/>
<Route path="/candidates/edit/:id" element={<EditCandidate />} />




          <Route
            path="/applications"
            element={<ApplicationList />}
          />

          <Route
  path="/applications/:id"
  element={<ApplicationDetails />}
/>
<Route
  path="/applications/add"
  element={<AddApplication />}
/>

</Route>

</Routes>

<ToastContainer
  position="top-right"
  autoClose={3000}
  hideProgressBar={false}
  newestOnTop
  closeOnClick
  pauseOnHover
  theme="colored"
/>

</BrowserRouter>

  );
}

export default App;