import { GetConsumerSummaryResponseModel } from "../../model-interfaces/GetConsumerSummaryResponseModel";
import { ConsumerActionTypes } from "./action-types";
import userService from "../../services/consumerService";

export const LOAD_CONSUMER_REQUEST = 'LOAD_PROJECTS_REQUEST';
export const LOAD_CONSUMER_SUCCESS = 'LOAD_PROJECTS_SUCCESS';

const GetConsumerSuccess = (data: GetConsumerSummaryResponseModel) => ({
  type: ConsumerActionTypes.LOAD_CONSUMER_SUCCESS,
  payload: data,
});

const GetConsumerRequested = () => ({
  type: ConsumerActionTypes.LOAD_CONSUMER_REQUEST
});

export const GetConsumerCodeAction = ( code: string ) => ({
  type: ConsumerActionTypes.GET_CONSUMER_CODE_ACTION,
  payload: code
});

export const GetConsumerSummary = (consumerCode: null) => {

  return async (dispatch:any) => {    
    dispatch(GetConsumerRequested());
    userService
    .getConsumerSummary(consumerCode) 
    .then((res) => res)
    .then(
      (data) => {
        dispatch(GetConsumerSuccess(data.data));
          
        }
      );
  };
};
