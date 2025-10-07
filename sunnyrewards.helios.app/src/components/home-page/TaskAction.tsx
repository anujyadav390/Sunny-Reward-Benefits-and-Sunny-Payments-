import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Modal, Form, Button } from "react-bootstrap";

const TaskAction = () => {

  const [showTaskModal, setShowTaskModal] = useState(false);
  const hideTaskModal = () => setShowTaskModal(false)
  const [rewardAmount, setRewardAmount] = useState("");
  const [actionHeaders, setActionHeaders] = useState("");
  const [task, setTaskForModel] = useState({});

  const tenantColors = useSelector(
    (state: any) => state.tenantReducer.getTenantColors
  );
  const userData = useSelector(
    (state: any) => state.consumerReducer.getConsumer
  );
  const getFirstLetter = (name: string) => {
    const firstLetter = name
      .split(" ").map((data) => data[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    return firstLetter;
  };

  useEffect(() => {
    if (userData?.availableTasks !== undefined) {
      const rewardAmountVal = JSON.parse(userData?.availableTasks[0]?.taskReward.reward);
      setRewardAmount(rewardAmountVal?.rewardAmount);

      const taskHeaderName = userData?.availableTasks[0]?.taskDetail.taskHeader;
      setActionHeaders(taskHeaderName);
      getFirstLetter(taskHeaderName);
    }
  }, [userData])

  const showModal = (task: any) => {
    setShowTaskModal(true);
    setTaskForModel(task)
  }

  const parseRewardAmountFeild = (amount: string) => {
    if (amount !== undefined) {
      const rewardAmount = JSON.parse(amount);
      return rewardAmount?.rewardAmount;
    }
  }

  return (
    <div>
      <section>
        <div className="trending">
          <h2>Actions for you</h2>
        </div>

        <div className="main-wrap p-0 p-md-3">
          {userData?.availableTasks?.map((item: any, index: number) => {
            if (index <= 3) {
              return (
                <div className="part-two"
                  onClick={() => { showModal(item) }} key={index}>
                  <div className="fifth-left">
                    <div className="img-fifth" style={{ backgroundColor: tenantColors?.accent1 }}>
                      <span className="">{getFirstLetter(item?.taskDetail.taskHeader)}</span>
                    </div>
                    <div className="text-fifth ml-2">
                      <h5 className="dotted-text-one">
                        {item?.taskDetail.taskHeader}</h5>
                      <p className="dotted-text-one">
                        {item?.taskDetail.taskDescription}
                      </p>
                    </div>
                  </div>
                  <div style={{ backgroundColor: tenantColors?.accent2 }} className="text border-green text-center">
                    <h4>
                      <sup>$</sup>{parseRewardAmountFeild(item?.taskReward?.reward)}
                    </h4>
                  </div>
                </div >
              )
            }
          }
          )}
        </div>
      </section>
      <div className="pricing_action">
        <Modal centered show={showTaskModal} onHide={() => { hideTaskModal() }}>
          <Modal.Header className="ml-auto">
            <label onClick={hideTaskModal} className="close-label">Close</label>
          </Modal.Header >
          <Modal.Body>
            <div className="modal-content-one">
              <h2>{task?.taskDetail?.taskHeader}</h2>
              <div className="scroll">
                <h6>{task?.taskDetail?.taskDescription}</h6>
                <h5>Terms of Service</h5>
                <p>{task?.termsOfService?.termsOfServiceText}</p>
              </div>
            </div>
            <div style={{ backgroundColor: tenantColors?.accent2 }} className="modal-second-content d-flex justify-content-between">
              <div className="earn-one">
                Earn <sup>$</sup>{parseRewardAmountFeild(task?.taskReward?.reward)}
              </div>
              <div  className="earn-btn">
                <button style={{ backgroundColor: tenantColors?.accent1}}>Enroll now</button>
              </div>
            </div>

          </Modal.Body>

        </Modal>
      </div>
    </div>
  );
};

export default TaskAction;
function dispatch(arg0: any) {
  throw new Error("Function not implemented.");
}

