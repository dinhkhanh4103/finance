import React from 'react'
import {TouchableOpacity} from 'react-native'
import {AuthParams} from './params'
import {createNativeStackNavigator} from '@react-navigation/native-stack'
import {useNavigation} from '@react-navigation/native'
import IconBack from '../../assets/icon/IconBack'
import LoginScreen from 'app/screen/authScreen/LoginScreen'
import RegisterScreen from 'app/screen/authScreen/RegisterScreen'
import OTPScreen from 'app/screen/authScreen/OTPScreen'
import InputInfoScreen from 'app/screen/authScreen/InputInfoScreen'
import ForgotPasswordScreen from 'app/screen/authScreen/ForgotPasswordScreen'
import NewPasswordScreen from 'app/screen/authScreen/NewPasswordScreen'
import OnboardingScreen from 'app/screen/introScreen/OnboardingScreen'
import DataLocal from '@smileTech/data/DataLocal'

const {Navigator, Screen} = createNativeStackNavigator<AuthParams>()
export function BackIcon() {
  const navigation = useNavigation()

  return (
    <TouchableOpacity onPress={navigation.goBack}>
      <IconBack width={24} />
    </TouchableOpacity>
  )
}

const HeaderLeft = () => <BackIcon />
export default function AuthNavigator() {
  return (
    <Navigator
      screenOptions={{
        headerShown: false,
        headerLeft: HeaderLeft,
        headerTransparent: true,
        headerTitleAlign: 'center',
      }}
      initialRouteName={DataLocal.isShowIntro ? 'OnboardingScreen' : 'LoginScreen'}
      // initialRouteName="RegisterScreen"
    >
      <Screen name="LoginScreen" component={LoginScreen} />
      <Screen name="RegisterScreen" component={RegisterScreen} />
      <Screen name="OTPScreen" component={OTPScreen} />
      <Screen name="InputInfoScreen" component={InputInfoScreen} />
      <Screen name="ForgotPasswordScreen" component={ForgotPasswordScreen} />
      <Screen name="NewPasswordScreen" component={NewPasswordScreen} />
      <Screen name="OnboardingScreen" component={OnboardingScreen} />
    </Navigator>
  )
}
