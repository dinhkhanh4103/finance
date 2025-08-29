import React from 'react'
import {createNativeStackNavigator} from '@react-navigation/native-stack'
import {ParamsRootNav} from './params'
import {BottomTabBarProps, createBottomTabNavigator} from '@react-navigation/bottom-tabs'
import HomeScreen from 'app/screen/homeScreen/HomeScreen'
import MyTabbar from './MyTabbar'
import CreditScreen from 'app/screen/creditScreen/CreditScreen'
import SearchScreen from 'app/screen/homeScreen/component/SearchScreen'
import NotificationScreen from 'app/screen/notification/NotificationScreen'
import BuyOrSaleCarScreen from 'app/screen/buyOrSaleCar/BuyOrSaleCarScreen'
import SettingScreen from 'app/screen/settingScreen/SettingScreen'
import UserScreen from 'app/screen/userScreen/UserScreen'
import VerifyInfoScreen from 'app/screen/userScreen/VerifyInfoScreen'
import AboutAppScreen from 'app/screen/settingScreen/AboutAppScreen'
import RateCommentScreen from 'app/screen/settingScreen/RateCommentScreen'
import SecurityScreen from 'app/screen/settingScreen/SecurityScreen'
import SupportScreen from 'app/screen/supportScreen/SupportScreen'
import ListQuestionScreen from 'app/screen/supportScreen/ListQuestionScreen'
import QuestionScreen from 'app/screen/supportScreen/QuestionScreen'
import SubmitSupportRequestScreen from 'app/screen/supportScreen/SubmitSupportRequestScreen'
import BankLinkScreen from 'app/screen/bankLinkScreen/BankLinkScreen'
import AddBankAccountScreen from 'app/screen/bankLinkScreen/AddBankAccountScreen'
import BankOTPScreen from 'app/screen/bankLinkScreen/BankOTPScreen'
import BankLinkSuccessScreen from 'app/screen/bankLinkScreen/BankLinkSuccessScreen'
import TransactionPointScreen from 'app/screen/transactionPointScreen/TransactionPointScreen'
import PaymentScreen from 'app/screen/paymentScreen/PaymentScreen'
import PaymentResultScreen from 'app/screen/paymentScreen/PaymentResultScreen'
import TopCarScreen from 'app/screen/buyOrSaleCar/component/TopCarScreen'
import DetailCarScreen from 'app/screen/buyOrSaleCar/component/DetailCarScreen'
import HistoryScreen from 'app/screen/historyScreen/HistoryScreen'
import LoanScreen from 'app/screen/loanScreen/LoanScreen'
import VerifyLoanOnlineScreen from 'app/screen/loanScreen/VerifyLoanOnlineScreen'
import VerifyLoanQuickScreen from 'app/screen/loanScreen/VerifyLoanQuickScreen'
import ResultLoanScreen from 'app/screen/loanScreen/ResultLoanScreen'
import TipsIncreasePointScreen from 'app/screen/tipsIncreasePoint/TipsIncreasePointScreen'
import InfoPointScreen from 'app/screen/creditScreen/InfoPointScreen'
import ChatScreen from 'app/screen/chat/ChatScreen'
import FavoriteScreen from 'app/screen/settingScreen/FavoriteScreen'
import QrScreen from 'app/screen/qrScreen/QrScreen'
import CreateQrScreen from 'app/screen/qrScreen/CreateQrScreen'
import TermConditionScreen from 'app/screen/termScreen/TermConditionScreen'
import TermLoanScreen from 'app/screen/termScreen/TermLoanScreen'
import ProfileMemberScreen from 'app/screen/profileMember/ProfileMemberScreen'
import WarehouseScreen from 'app/screen/chat/component/WarehouseScreen'
import VideoMessage from 'app/screen/chat/component/VideoMessage'
import InvestmentScreen from 'app/screen/loanScreen/investment/InvestmentScreen'
import LoanProfileScreen from 'app/screen/loanScreen/investment/LoanProfileScreen'
import SearchLoanScreen from 'app/screen/loan/SeachLoanScreen'
import SearchLoanInvestScreen from 'app/screen/loan/SearchLoanInvestScreen'
import DetailLoanScreen from 'app/screen/loan/DetailLoanScreen'
import DetailLoanInvestScreen from 'app/screen/loan/DetailLoanInvestScreen'
import BecomeInvestorScreen from 'app/screen/loanScreen/investment/BecomeInvestorScreen'
import LoanInvestScreen from 'app/screen/loanScreen/investment/LoanInvestScreen'

const Tab = createBottomTabNavigator<ParamsRootNav>()
const tabBar = (props: BottomTabBarProps) => <MyTabbar {...props} />
function MyTabs() {
  return (
    <Tab.Navigator screenOptions={{headerShown: false}} tabBar={tabBar} initialRouteName="HomeScreen">
      <Tab.Screen name="HomeScreen" component={HomeScreen} />
      {/* <Tab.Screen name="WalletScreen" component={WalletScreen} /> */}
      <Tab.Screen name="TransactionPointScreen" component={TransactionPointScreen} />
      <Tab.Screen name="CreditScreen" component={CreditScreen} />
      <Tab.Screen name="SettingScreen" component={SettingScreen} />
    </Tab.Navigator>
  )
}
export default function MainNavigator() {
  const Stack = createNativeStackNavigator<ParamsRootNav>()

  return (
    <Stack.Navigator
      // initialRouteName="SupportScreen"
      initialRouteName="MyTabs"
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="MyTabs" component={MyTabs} />
      <Stack.Screen name="SearchScreen" component={SearchScreen} />
      <Stack.Screen name="NotificationScreen" component={NotificationScreen} />
      <Stack.Screen name="BuyOrSaleCarScreen" component={BuyOrSaleCarScreen} />
      <Stack.Screen name="UserScreen" component={UserScreen} />
      <Stack.Screen name="VerifyInfoScreen" component={VerifyInfoScreen} />
      <Stack.Screen name="AboutAppScreen" component={AboutAppScreen} />
      <Stack.Screen name="RateCommentScreen" component={RateCommentScreen} />
      <Stack.Screen name="SecurityScreen" component={SecurityScreen} />
      <Stack.Screen name="SupportScreen" component={SupportScreen} />
      <Stack.Screen name="ListQuestionScreen" component={ListQuestionScreen} />
      <Stack.Screen name="QuestionScreen" component={QuestionScreen} />
      <Stack.Screen name="SubmitSupportRequestScreen" component={SubmitSupportRequestScreen} />
      <Stack.Screen name="BankLinkScreen" component={BankLinkScreen} />
      <Stack.Screen name="AddBankAccountScreen" component={AddBankAccountScreen} />
      <Stack.Screen name="BankOTPScreen" component={BankOTPScreen} />
      <Stack.Screen name="BankLinkSuccessScreen" component={BankLinkSuccessScreen} />
      <Stack.Screen name="TransactionPointScreen" component={TransactionPointScreen} />
      <Stack.Screen name="PaymentScreen" component={PaymentScreen} />
      <Stack.Screen name="PaymentResultScreen" component={PaymentResultScreen} />
      <Stack.Screen name="TopCarScreen" component={TopCarScreen} />
      <Stack.Screen name="DetailCarScreen" component={DetailCarScreen} />
      <Stack.Screen name="HistoryScreen" component={HistoryScreen} />
      <Stack.Screen name="LoanScreen" component={LoanScreen} />
      <Stack.Screen name="VerifyLoanOnlineScreen" component={VerifyLoanOnlineScreen} />
      <Stack.Screen name="VerifyLoanQuickScreen" component={VerifyLoanQuickScreen} />
      <Stack.Screen name="ResultLoanScreen" component={ResultLoanScreen} options={{gestureEnabled: false}} />
      <Stack.Screen name="TipsIncreasePointScreen" component={TipsIncreasePointScreen} />
      <Stack.Screen name="InfoPointScreen" component={InfoPointScreen} />
      <Stack.Screen name="ChatScreen" component={ChatScreen} />
      <Stack.Screen name="FavoriteScreen" component={FavoriteScreen} />
      <Stack.Screen name="QrScreen" component={QrScreen} />
      <Stack.Screen name="CreateQrScreen" component={CreateQrScreen} />
      <Stack.Screen name="TermConditionScreen" component={TermConditionScreen} />
      <Stack.Screen name="TermLoanScreen" component={TermLoanScreen} />
      <Stack.Screen name="ProfileMemberScreen" component={ProfileMemberScreen} />
      <Stack.Screen name="WarehouseScreen" component={WarehouseScreen} />
      <Stack.Screen name="VideoMessage" component={VideoMessage} />
      <Stack.Screen name="InvestmentScreen" component={InvestmentScreen} />
      <Stack.Screen name="LoanProfileScreen" component={LoanProfileScreen} />
      <Stack.Screen name="SearchLoanScreen" component={SearchLoanScreen} />
      <Stack.Screen name="SearchLoanInvestScreen" component={SearchLoanInvestScreen} />
      <Stack.Screen name="DetailLoanScreen" component={DetailLoanScreen} />
      <Stack.Screen name="BecomeInvestorScreen" component={BecomeInvestorScreen} />
      <Stack.Screen name="DetailLoanInvestScreen" component={DetailLoanInvestScreen} />
      <Stack.Screen name="LoanInvestScreen" component={LoanInvestScreen} />
    </Stack.Navigator>
  )
}
