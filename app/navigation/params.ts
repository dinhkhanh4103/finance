import {StackNavigationProp, StackScreenProps} from '@react-navigation/stack'
import {PaymentType} from 'app/api/payment/payment.type'
import {LoanType} from 'app/screen/loanScreen/loan.type'
import {ParamsCreateOrder} from 'app/api/product/product.type'

export type ParamsRootNav = {
  HomeScreen: undefined
  WalletScreen: undefined
  CreditScreen: undefined
  Tab4: undefined
  MyTabs: undefined
  SearchScreen: undefined
  NotificationScreen: undefined
  BuyOrSaleCarScreen: undefined
  UserScreen: undefined
  VerifyInfoScreen: undefined
  AboutAppScreen: undefined
  SecurityScreen: undefined
  RateCommentScreen: undefined
  SupportScreen: undefined
  ListQuestionScreen: {topicId?: number} | undefined
  QuestionScreen: {id: number}
  SubmitSupportRequestScreen: undefined
  BankLinkScreen: undefined
  AddBankAccountScreen: undefined
  BankOTPScreen: undefined
  BankLinkSuccessScreen: undefined
  TransactionPointScreen: undefined
  PaymentScreen: {paymentType: PaymentType}
  PaymentResultScreen: undefined
  TopCarScreen: {type?: number} | undefined
  DetailCarScreen: {id: number}
  HistoryScreen: {tabIndex?: number} | undefined
  LoanScreen: {loanType: LoanType; orderData?: ParamsCreateOrder}
  VerifyLoanOnlineScreen: {money: string; orderData?: ParamsCreateOrder} | undefined
  VerifyLoanQuickScreen:
    | {money: string; loan_purpose: number; form_receiving_money: number; orderData?: ParamsCreateOrder}
    | undefined
  ResultLoanScreen: undefined
  SettingScreen: undefined
  WarehouseScreen: {id: number}
  TipsIncreasePointScreen: undefined
  InfoPointScreen: undefined
  ChatScreen: {roomId: number}
  FavoriteScreen: undefined
  QrScreen: undefined
  CreateQrScreen: undefined
  TermConditionScreen: undefined
  TermLoanScreen: undefined
  ProfileMemberScreen: {id: number}
  VideoMessage: {link: string}
  InvestmentScreen: undefined
  LoanProfileScreen?: {id?: number}
  SearchLoanScreen: undefined
  SearchLoanInvestScreen: undefined
  DetailLoanScreen: {id: number}
  DetailLoanInvestScreen: undefined
  BecomeInvestorScreen: undefined
  LoanInvestScreen: undefined
}
export type AuthParams = {
  LoginScreen: undefined
  OnboardingScreen: undefined
  RegisterScreen: undefined
  InputInfoScreen: {id: number}
  ForgotPasswordScreen: undefined
  NewPasswordScreen: {otp: string}
  OTPScreen: {
    textDetail?: string
    isNewPassword?: boolean
    id?: number
    email?: string
    password?: string
    phone?: string
  }
}
export type AppScreenProps<RouteName extends keyof ParamsRootNav = keyof ParamsRootNav> = StackScreenProps<
  ParamsRootNav,
  RouteName
>

export type AppNavigationProps<RouteName extends keyof ParamsRootNav = keyof ParamsRootNav> =
  StackNavigationProp<ParamsRootNav, RouteName>
