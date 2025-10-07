import { GetConsumerSummaryResponseModel } from "../../model-interfaces/GetConsumerSummaryResponseModel";

export enum ConsumerActionTypes {
    LOAD_CONSUMER_SUCCESS = 'LOAD_CONSUMER_SUCCESS',
    LOAD_CONSUMER_REQUEST = 'LOAD_CONSUMER_REQUEST',
    GET_CONSUMER_CODE_ACTION = 'GET_CONSUMER_CODE_ACTION',
}

interface ConsumerSuccess
{
    type: ConsumerActionTypes.LOAD_CONSUMER_SUCCESS;
    payload: GetConsumerSummaryResponseModel[];
}

 interface ConsumerRequest
{
    type: ConsumerActionTypes.LOAD_CONSUMER_REQUEST;
}
 interface ConsumerCode
{
    type: ConsumerActionTypes.GET_CONSUMER_CODE_ACTION;
}


export type ConsumerActions = ConsumerSuccess | ConsumerRequest | ConsumerCode;