import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { Classcomp } from './class&func/Classcomp';
import { Functionalcomp } from './class&func/Functionalcomp';
import { Usinghook } from './props/Usinghook';
import { Jsxcomp } from './JSX/Jsxcomp';
import {Effectcomp} from './hook/Effectcomp'; 
import Customcomp from './hook/Customcomp';
import Contexcomp from './contex/Contexcomp';
import { Netflixparent } from './props/Netflixparent';
import Refcomp from './hook/Refcomp';
import Statecomp from './hook/Usestate';
import Memocomp from './hook/Memocomp';
import Memoocomp from './hook/Usememocompleted';
import Eventcomp from './events/eventss';
import COnditioncomp from './events/Conditionalcomp';
import Effecttcomp from './events/Map';
import Productcomp from './events/Productsapi';
import Home from './Routing/Home';
import About from './Routing/About';
import Contact from './Routing/Contact';
import Navbar from './Routing/Navbar';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path='/Home' element={<Home />} />
        <Route path='/Contact' element={<Contact/>} />
        <Route path='/About' element={<About/>} />
      </Routes>
 
    </BrowserRouter>
  </>
);
 
