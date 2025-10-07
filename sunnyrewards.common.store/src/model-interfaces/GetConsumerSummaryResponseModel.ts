
export interface GetConsumerSummaryResponseModel {
    consumerPersonDetail : ConsumerPersonDetailModel,
    consumerWalletDetail : ConsumerWalletDetailModel
}
export interface GetTaskSummaryResponseModel{
    
}

export interface ConsumerPersonDetailModel {
    FirstName: string,
    LastName: string,
    MemberSince: Date
}

export interface ConsumerWalletDetailModel {
    wallets: WalletModel
}

export interface WalletModel {
      WalletId : number,
      WalletTypeId : number,
      CustomerCode : string,
      SponsorCode : string,
      TenantCode : string,
      WalletCode : string,
      MasterWallet : boolean,
      WalletName : string,
      Active : boolean
      ActiveStartTs : Date,
      ActiveEndTs : Date,
      Balance : number,
      EarnMaximum : number,
      TotalEarned : number,
      LeftToEarn : number,
}

export interface State {
    getConsumer: GetConsumerSummaryResponseModel[],
    getTask: GetTaskSummaryResponseModel[],
    loading: boolean,
    error: string | null 
}




