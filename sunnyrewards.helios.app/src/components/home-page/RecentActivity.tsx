import React from "react";
import { useSelector } from "react-redux";
import moment from "moment";

const RecentActivity = (props: any) => {
  const userData = useSelector(
    (state: any) => state.consumerReducer.getConsumer
  );

  function getTransactionType(transactionType: string) {
    if (transactionType === "S") {
      return "-";
    } else if (transactionType === "A") {
      return "+";
    }
    return "";
  }

  const getTaskHeader = (item: any) => {
    let taskHeaderName = "";
    if (item?.transactionDetail?.taskRewardCode !== null) {
      let taskRewardCode = item?.transactionDetail?.taskRewardCode;
      if (taskRewardCode !== "") {
        userData?.consumerWalletDetail?.taskRewardDetail?.[taskRewardCode]?.map(
          (row: any, index: number) => {
            if (
              row?.taskDetail?.taskHeader !== "" ||
              row?.taskDetail?.taskHeader !== null
            ) {
              taskHeaderName = row?.taskDetail?.taskHeader;
            }
          }
        );
      }
    } else {
      taskHeaderName = item?.transactionDetail?.redemptionItemDescription;
    }
    return taskHeaderName;
  };
  return (
    <div>
      <section>
        <div className="trending">
          <h2>Recent activity</h2>
        </div>
        {userData?.consumerWalletDetail?.recentTransactions.map(
          (item: any, index: string) => (
            <div key={index} className="part-two-one mt-4">
              <div className="fifth-left">
                <div className="recent">
                  <div className="recent-two"></div>
                </div>

                <div className="date-text ml-2">
                  <h6 className="mb-0 ">
                    {moment(item?.transaction.createTs).format("YYYY-MM-DD")}
                  </h6>
                  <p className="mb-0 date-text-dotted"> {getTaskHeader(item)}</p>
                  {/* <h5>Pending</h5> */}
                </div>
              </div>
              <div className="text-button mb-3 ">
                <h4>
                  <span>
                    {getTransactionType(item?.transaction.transactionType)}
                  </span>
                  <sup>$</sup>
                  {item?.transaction.transactionAmount}
                </h4>
              </div>
            </div>
          )
        )}
      </section>
    </div>
  );
};

export default RecentActivity;
