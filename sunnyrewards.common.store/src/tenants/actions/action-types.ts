export enum TenantActionTypes {
    LOAD_TENANT_COLORS = 'LOAD_TENANT_COLORS'
}

interface TenantSuccess
{
    type: TenantActionTypes.LOAD_TENANT_COLORS;
    payload: null;
}

export type TenantActions = TenantSuccess;