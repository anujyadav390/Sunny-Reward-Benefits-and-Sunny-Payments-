import React from "react";
import "./index.css";
import "./assets/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Route, Routes } from "react-router-dom";
import HomePage from "./views/HomePage";
import LaunchPage from "./views/LaunchPage";
import PrizeoutIframe from "./components/prizeout/PrizeoutIframe";
import ZeroBalanceHeader from "./components/ZeroBalance-page/ZeroBalanceHeader";
import FtueAction from "./components/ftue-page/ftue";

const App = () => {
  return (
    <div className="container-fluid p-0">
      <Routes>
        <Route path="/home" element={<HomePage />}></Route>        
        <Route path="/" element={<LaunchPage />}></Route>        
        <Route path="/redeem" element={<PrizeoutIframe/>}></Route>              
        <Route path="/ftue" element={<FtueAction/>}></Route>              
        <Route path="/zeroBalance-header" element={<ZeroBalanceHeader/>}></Route>        
      </Routes>
    </div>
  );
};

export default App;