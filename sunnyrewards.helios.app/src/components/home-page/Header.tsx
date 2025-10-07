import React from "react";
import { useDispatch, useSelector } from "react-redux";

import SemiCircleProgressBar from "react-progressbar-semicircle";
import { useNavigate } from "react-router-dom";

const Header = (props: any) => {
  const navigate = useNavigate();

  const userData = useSelector(
    (state: any) => state.consumerReducer.getConsumer
  );

  const tenantColors = useSelector(
    (state: any) => state.tenantReducer.getTenantColors
  );

  function calculateProgress() {
    const totalEarned = userData?.consumerWalletDetail?.wallets[0].totalEarned;
    const min = 0;
    const earnMaximum = userData?.consumerWalletDetail?.wallets[0].earnMaximum;
    const range = earnMaximum - min;
    const valueDistance = totalEarned - 0;
    const progress = (valueDistance / range) * 100;
    return progress;
  }

  const onSpendButtonClicked = () => {
    navigate("/redeem");
  };
  

  return (
    <div className="inner-space">
      <div className="side-right d-flex ">
        <div className="send-button mb-0"></div>
        <div className="icons ml-auto">
          <div className="vector1"></div>
          <div className="vector2"></div>
        </div>
      </div>
      <section
        style={{ backgroundColor: tenantColors?.primaryaccent }}
        className="main-wrapper"
      >
        <div className="parent-main d-flex justify-content-between align-items-center">
          <div className="side-left">
            <p style={{ color: tenantColors?.accent3 }} className="mb-0">
              Available to spend
            </p>

            <h2 style={{ color: tenantColors?.accent3 }}>
              <sup>$</sup>
              {userData?.consumerWalletDetail?.wallets[0].balance}
            </h2>
          </div>
          <div className="send-button">
            <button
              onClick={onSpendButtonClicked}
              style={{ backgroundColor: tenantColors?.accent1 }}
              className="send-btn"
            >
              Spend
            </button>
          </div>
        </div>

        <div className="d-flex justify-content-center align-items-center">
          <SemiCircleProgressBar
            percentage={calculateProgress()}
            showPercentValue
            stroke={tenantColors?.accent1}
            diameter={315}
          />
        </div>
        <div className="chart-text">
          <h2 style={{ color: tenantColors?.accent3 }} className="mb-1">
            <sup>$</sup>
            {userData?.consumerWalletDetail?.wallets[0].leftToEarn}
          </h2>
          <p
            style={{ color: tenantColors?.accent3 }}
            className="d-flex justify-content-center align-items-center"
          >
            Available to earn
          </p>
        </div>
        <div className="space-exit">
          <div className="d-flex justify-content-between position-relative">
            <h3 style={{ color: tenantColors?.accent3 }}>
              <sup>$</sup>0
            </h3>
            <h4 style={{ color: tenantColors?.accent3 }}>
              <sup>$</sup>
              {userData?.consumerWalletDetail?.wallets[0].earnMaximum}
            </h4>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Header;
