import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  GetConsumerSummary,
  GetTenantColors, GetConsumerCodeAction
} from "CommonStoreApp/storeActions";

const LaunchPage: React.FC = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  let consumerCode = queryParams.get("consumer-code");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const consumer = useSelector(
    (state: any) => state.consumerReducer.getConsumer
  );

  const redirectOnDemand = () => {
    if (consumer === undefined || consumer === null)
    {
      return;
    }
    if (consumer.consumerWalletDetail?.recentTransactions?.length <= 0)
    {
      let keyName = "ftue-visited";
      let ftueVisited = localStorage.getItem(keyName);
      let setCount = 1;
      if(ftueVisited === undefined || ftueVisited == null)
      {
        localStorage.setItem(keyName, setCount.toString());
        navigate("/ftue");
      }
      else
      {
        setCount = parseInt(ftueVisited);
        setCount++;
        if(setCount > 2)
        {
          navigate("/home");
          return;
        }
        localStorage.setItem(keyName, setCount.toString());
        navigate("/ftue");
      }
    }
    else
    {
      navigate("/home");
    }
  };

  useEffect(() => {
    
    dispatch(GetConsumerSummary(consumerCode));

    dispatch(GetTenantColors(consumerCode));

    dispatch(GetConsumerCodeAction(consumerCode));

    
  }, []);

  useEffect(() => {
    const redirectTimeout = setTimeout(() => {
      redirectOnDemand();
    }, 5000);

    return () => {
      clearTimeout(redirectTimeout);
    };
  }, [consumer]);

  const Button = () => {
    redirectOnDemand();
  };

  return (
    <React.Fragment>
      <div className="">
        <img className="img" />
      </div>
      <div className="btn">
        <button type="button" onClick={Button} className="rewards-button">
          Rewards
        </button>
      </div>
      <div>
        <p className="launch-page-version">v1.0</p>
      </div>
    </React.Fragment>
  );
};
export default LaunchPage;
