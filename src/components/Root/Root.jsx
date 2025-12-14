import React from "react";
import { Outlet, useNavigation } from "react-router";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import Sidebar from "../Sidebar/Sidebar";
import "./Root.css";

const Root = () => {
      let navigation = useNavigation()
    let isnavigating = Boolean(navigation.location)
  
  return (
    <div>
      <Header />
      <div className="flex">
        <Sidebar />
        {
          isnavigating && <span>loading...</span>
        }
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default Root;
