import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Events from './pages/Events';
import Dashboard from './pages/Dashboard';
import Bookings from './pages/Bookings';
import ManageEvents from './pages/ManageEvents';
function Page({ children, roles }) { return <ProtectedRoute roles={roles}><Layout>{children}</Layout></ProtectedRoute>; }
export default function App() {
 const { user } = useAuth();
 return <Routes>
  <Route path="/login" element={user?<Navigate to="/" replace/>:<Login/>}/>
  <Route path="/register" element={user?<Navigate to="/" replace/>:<Register/>}/>
  <Route path="/" element={<Page><Events/></Page>}/>
  <Route path="/dashboard" element={<Page><Dashboard/></Page>}/>
  <Route path="/bookings" element={<Page roles={['PARTICIPANT']}><Bookings/></Page>}/>
  <Route path="/manage" element={<Page roles={['ORGANISER','SUPER_ADMIN']}><ManageEvents/></Page>}/>
  <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>;
}
