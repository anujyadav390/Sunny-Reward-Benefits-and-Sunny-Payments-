import React from "react";
import Header from "../components/home-page/Header";
import RecentActivity from "../components/home-page/RecentActivity";
import TransactionCard from "../components/home-page/TransactionCard";
import ActionCard from "../components/home-page/ActionCard";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import ZeroBalanceHeader from "../components/ZeroBalance-page/ZeroBalanceHeader";
import PendingAction from "../components/home-page/PendingAction";
import TaskAction from "../components/home-page/TaskAction";

const HomePage = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const consumerCode = queryParams.get('consumer-code'); // Access specific query parameter
  const props = {
    consumerCode: consumerCode
  }

  const userData = useSelector(
    (state: any) => state.consumerReducer.getConsumer
  );
  return (
    <React.Fragment>
      {
        userData?.consumerWalletDetail?.wallets[0].balance === 0 &&
         userData?.consumerWalletDetail?.recentTransactions?.length <= 0 ? (
          <div>
            <ZeroBalanceHeader />
            <TaskAction />
            <ActionCard />
          </div>
        ) : (
          <div className="description-box">
            <Header {...props} />
            <TaskAction />
            <ActionCard />
            <PendingAction/>
            <RecentActivity {...props} />
            <TransactionCard />
          </div>
        )
      }
    </React.Fragment>
  );
};

export default HomePage;