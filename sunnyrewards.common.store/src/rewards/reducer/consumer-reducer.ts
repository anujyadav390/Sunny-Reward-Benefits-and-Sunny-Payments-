import { ConsumerActionTypes, ConsumerActions } from '../actions/action-types';

const initialState = {
  getConsumer: [],
  loading: false, 
  consumerCode: "", 
  error: null 
}

export const consumerReducer = (state = initialState, action: ConsumerActions)  => {
  switch (action.type) {
    case ConsumerActionTypes.LOAD_CONSUMER_SUCCESS:
      return {
        ...state,
        getConsumer: action.payload
      };
      case ConsumerActionTypes.LOAD_CONSUMER_REQUEST:
        return {
          loading: true 
      };
      case ConsumerActionTypes.GET_CONSUMER_CODE_ACTION:
        return {
          ...state,
          consumerCode: action.payload
      };

    default:
      return state;
  }
};
