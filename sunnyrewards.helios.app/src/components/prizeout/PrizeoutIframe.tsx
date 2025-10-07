import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";

const PrizeoutIframe = () => {
  const location = useLocation();

  const consumerCode = useSelector(
    (state: any) => state.consumerReducer.consumerCode
  );
  
  const navigate = useNavigate();
  const [frame, setFrame] = useState("");

  useEffect(() => {
    let params = {
      miniWidget: true,
      env: "sandbox",
      session_id: consumerCode,
      partner_id: "11ed00f7-10fb-4f45-b00c-d95a929cab53",
      callbacks: {
        onInit: function () {
          // Any initilization functions
        },
        onClose: function () {
          navigate("/home");
        },
      },
    };
    window.prizeoutSDK.init(params);
  }, []);

  return (
    <div className="main-wrap">
      <div id="mini-widget"></div>
      <div className="prize-wrap"></div>
    </div>
  );
};

export default PrizeoutIframe;
