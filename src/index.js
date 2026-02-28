import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './Common/Header';
import Footer from './Common/Footer';
import Mens from './Pages/Mens';
import About from './Pages/About';
import Women from './Pages/Women';
import EverworldStories from './Pages/EverworldStories';
import Stores from './Pages/Stores';
import CleanerFashion from './Pages/CleanerFashion';
import Outwear from './Pages/Outwear';

// import Api from './API/Api'



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Header/>
     <BrowserRouter >
      <Routes>
        <Route path="/Men" element={<Mens/>} />
        <Route path="/About" element={<About/>} />
        <Route path="/" element={<Women/>} />
        <Route path="/EverworldStories" element={<EverworldStories/>} />
        <Route path="/Stores" element={<Stores/>}/>
        <Route path="/CleanerFashion" element={<CleanerFashion/>}/>
         <Route path="/Men/Outwear" element={<Outwear/>}/>
      </Routes>
    </BrowserRouter>
    <Footer/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
