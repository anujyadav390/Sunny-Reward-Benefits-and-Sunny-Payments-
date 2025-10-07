import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const FtueAction = () => {
  const navigate = useNavigate();
  const openZeroBalance = () => {
    navigate("/home");
  };
  const tenantColors = useSelector(
    (state: any) => state.tenantReducer.getTenantColors
  );

  return (
    <div className="inner-space-one">
      <div className="export-section-btn ">
        <button
          type="button"
          className=" btn-lg btn-block"
          style={{ backgroundColor: tenantColors?.accent1 }}
          onClick={openZeroBalance}
        >
         Explore actions
        </button>
      </div>
    </div>
  );
};
export default FtueAction;
