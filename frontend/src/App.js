import "./App.css";
import Todos from "./templates/Todos";
import Login from "./templates/Login";
import Register from "./templates/Register"
import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom"


function PrivateRoute({children}){
  const token = localStorage.getItem('access_token');
  return token ? children : <Navigate to="/login" />;
}



function App() {
  return (
   <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/todos" element={
          <PrivateRoute>
          <Todos/>
          </PrivateRoute>
          }/>
        <Route path="/" element={<Navigate to="/login"/>}/>
      </Routes>
   </BrowserRouter>
  );
}

export default App;
