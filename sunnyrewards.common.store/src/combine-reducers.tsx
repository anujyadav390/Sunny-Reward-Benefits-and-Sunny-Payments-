import { combineReducers } from "redux";
import { consumerReducer } from "./rewards/reducer/consumer-reducer";
import { tenantReducer } from "./tenants/reducer/tenant-reducer";

const rootReducer = combineReducers({
  consumerReducer, tenantReducer
});

export default rootReducer;
