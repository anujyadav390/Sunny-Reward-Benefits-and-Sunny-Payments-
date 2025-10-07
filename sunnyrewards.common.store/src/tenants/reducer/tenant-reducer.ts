import { TenantActionTypes, TenantActions } from '../actions/action-types';

const initialState = 
{
  "primaryaccent": "",
  "accent1": "",
  "accent2": ""
}

export const tenantReducer = (state = initialState, action: TenantActions)  => {
  switch (action.type) {
    case TenantActionTypes.LOAD_TENANT_COLORS:
      return {
        ...state,
        getTenantColors: action.payload
      };
    default:
      return state;
  }
};
