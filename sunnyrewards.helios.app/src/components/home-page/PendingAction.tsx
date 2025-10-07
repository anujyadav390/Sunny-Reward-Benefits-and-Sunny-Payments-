import React, { useEffect } from "react";
import { useSelector } from "react-redux";

const PendingAction = () => {
  const tenantColors = useSelector(
    (state: any) => state.tenantReducer.getTenantColors
  );
  const userData = useSelector(
    (state: any) => state.consumerReducer.getConsumer
  );
  const getFirstLetter = (name: string) => {
    const firstLetter = name
      .split(" ")
      .map((data) => data[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    return firstLetter;
  };

  useEffect(() => {
    if (userData?.pendingTasks === null) {
      const taskHeaderName = userData?.pendingTasks[0]?.taskDetail.taskHeader;
      getFirstLetter(taskHeaderName);
    }
  }, [userData]);

  const parsePendingAmount = (amount: string) => {
    if (amount !== undefined) {
      const pendingAmount = JSON.parse(amount);
      return pendingAmount?.rewardAmount;
    }
  };

  return (
    <React.Fragment>
      <section>
        {userData?.pendingTasks.length > 0 && (
          <div className="trending">
            <h2>Pending actions</h2>
          </div>
        )}
        {userData?.pendingTasks &&
          userData?.pendingTasks?.map((items: any, index: number) => (
            <div className="part-two mt-0">
              <div className="fifth-left">
                <div
                  className="img-fifth"
                  style={{ backgroundColor: tenantColors?.accent1 }}
                >
                  <span className="">
                    {getFirstLetter(items?.taskDetail.taskHeader)}
                  </span>
                </div>
                <div className="text-fifth ml-2">
                  <h5 className="dotted-text-one">
                    {items?.taskDetail.taskHeader}
                  </h5>
                  <p className="dotted-text-one">
                    {items?.taskDetail.taskDescription}
                  </p>
                </div>
              </div>
              <div
                style={{ backgroundColor: tenantColors?.accent2 }}
                className="text border-green text-center"
              >
                <h4>
                  <sup>$</sup>
                  {parsePendingAmount(items?.taskReward.reward)}
                </h4>
              </div>
            </div>
          ))}
      </section>
    </React.Fragment>
  );
};

export default PendingAction;
