import { GetConsumerSummaryResponseModel } from "../../model-interfaces/GetConsumerSummaryResponseModel";
import { TenantActionTypes } from "./action-types";
import userService from "../../services/consumerService";


export const LOAD_CONSUMER_REQUEST = 'LOAD_PROJECTS_REQUEST';
export const LOAD_CONSUMER_SUCCESS = 'LOAD_PROJECTS_SUCCESS';
const GetTenantSuccess = (data: any) => ({
  type: TenantActionTypes.LOAD_TENANT_COLORS,
  payload: data,
});

export const GetTenantColors = (tenantCode: null , props : any) => {
  return async (dispatch:any) => {
    if (tenantCode === "cmr-c69905fc68ce4f36851f877bae38f22e") {
      dispatch(GetTenantSuccess({
        "primaryaccent": "#f5f4ef",
        "accent1": "#9cd4c6",
        "accent2": "#293a40",
        "accent3": "#293a40"
      }));
    }
    else if (tenantCode === "cmr-8bad59d5a468476d9f54135e6fb57e32") 
    {
      dispatch(GetTenantSuccess({
        "primaryaccent": "#1E7935",
        "accent1": "#EDF6D0",
        "accent2": "#1E7935",
        "accent3": "#FFFFFF"
      }))
    }
  };
};
