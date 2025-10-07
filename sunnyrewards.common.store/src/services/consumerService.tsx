import axios from "axios";

const userService = {
  getConsumerSummary: async (consumerCode: string) => {
    let consumer_Code = consumerCode;
    if(consumer_Code === null || consumer_Code === "null"){
      consumer_Code = consumerCode;
    }
    const bodyContent = {
      consumerId: 0,
      consumerCode: consumer_Code 
    };

    const URL = `${process.env.REACT_APP_BASE_API_URL}/api/v1/bff/consumer-summary`;
    return await axios
      .post(URL, bodyContent,)
      .then((res) => res)
      .catch((err) => err);
  },
};
export default userService;
