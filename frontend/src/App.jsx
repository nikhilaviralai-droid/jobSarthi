import Navbar from './components/Navbar';
import { Route,Routes } from 'react-router-dom';
import Home from './pages/Home';
import  Jobs  from './pages/Jobs';
import Login from './pages/Login';
import Register from './pages/Register';
import JobDetails from './pages/JobDetails';
import ProtectedRoute from './components/ProtectedRoute';
// import Register
import './App.css'

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
         <Route path="/" element={<Home />} />
         {/* <Route path='/jobs' element={<Jobs/>}/> */}
         <Route path='/login' element = {<Login/>}/>
         <Route path="/register" element={<Register />} />
         {/* <Route path="/jobs/:id" element={<JobDetails />} /> */}
         <Route
  path="/jobs"
  element={
    <ProtectedRoute>
      <Jobs />
    </ProtectedRoute>
  }
/>

<Route
  path="/jobs/:id"
  element={
    <ProtectedRoute>
      <JobDetails />
    </ProtectedRoute>
  }
/>
      </Routes>
      {/* <h1>Welcome to Jobsarthi</h1>
      <p>Find fresher jobs, internships and entry-level opportunities in India.</p> */}
    </div>
  );
}
export default App
