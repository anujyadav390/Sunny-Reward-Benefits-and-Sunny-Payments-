import React from "react";
import SemiCircleProgressBar from "react-progressbar-semicircle";
import { useSelector } from "react-redux";

const ZeroBalanceHeader = () => {
  const tenantColors = useSelector(
    (state: any) => state.tenantReducer.getTenantColors
  );
  const userData = useSelector(
    (state: any) => state.consumerReducer.getConsumer
  );

  return (
    <React.Fragment>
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
          className="zero-wrapper mx-1"
        >
          <div className="top-heading">
            <div>
              <p
                style={{ color: tenantColors?.accent3 }}
                className="head-start-earn"
              >
                Start earning rewards.
              </p>
            </div>
            <div className="headings-one">
              <p>
                Complete healthy actions to start earning up to <b><sup>$</sup></b><strong>{userData?.consumerWalletDetail?.wallets[0].earnMaximum}</strong> in rewards.
              </p>
            </div>
          </div>

          <div className="d-flex justify-content-center align-items-center semi-circle-second ">
            <SemiCircleProgressBar
              percentage={0}
              showPercentValue
              stroke={tenantColors?.accent1}
              diameter={315}
            />
          </div>
          <div className="chart-text">
            <h2
              style={{ color: tenantColors?.accent3 }}
              className="mb-1"
            >
              <sup>$</sup>
              {userData?.consumerWalletDetail?.wallets[0].leftToEarn}
            </h2>
            <p
              style={{ color: tenantColors?.accent3 }}
              className="d-flex justify-content-center align-items-center "
            >
              Available to earn
            </p>
          </div>
          {/* <div className="space-exit">
                    <div className="space-exit-wrap">
                        <h3 style={{ color: tenantColors?.accent3 }}>
                            <sup>$</sup>0
                        </h3>
                        <h4 style={{ color: tenantColors?.accent3 }}>
                            <sup>$</sup>
                            500
                        </h4>
                    </div>
                </div> */}
          <div className="space-exit">
            <div className="new-chart-content d-flex justify-content-between position-relative">
              <h3 className="d-flex justify-content-center align-items-center">
                <sup>$</sup>0
              </h3>
              <h4 className="d-flex justify-content-center align-items-center">
                <sup>$</sup> {userData?.consumerWalletDetail?.wallets[0].earnMaximum}
              </h4>
            </div>
          </div>
        </section>
      </div>

    </React.Fragment>
  );
};

export default ZeroBalanceHeader;
