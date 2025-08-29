import React, {useEffect, useState} from 'react'
import {ScrollView, StyleSheet, TouchableOpacity} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {useIsFocused, useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'

import ModalPaymentMethod from 'app/component/modal/ModalPaymentMethod'
import ModalSelectLanguage from 'app/component/modal/ModalSelectLanguage'
import {ParamsRootNav} from 'app/navigation/params'
import UserButton from 'app/screen/settingScreen/components/UserButton'
import IconAboutApp from 'assets/icon/IconAboutApp'
import IconBankLink from 'assets/icon/IconBankLink'
import IconFavourite from 'assets/icon/IconFavourite'
import IconHistory from 'assets/icon/IconHistory'
import IconLanguage from 'assets/icon/IconLanguage'
import IconLoanTerm from 'assets/icon/IconLoanTerm'
import IconLocation from 'assets/icon/IconLocation'
import IconLogout from 'assets/icon/IconLogout'
import IconPayment from 'assets/icon/IconPayment'
import IconRate from 'assets/icon/IconRate'
import IconSecurity from 'assets/icon/IconSecurity'
import IconSupport from 'assets/icon/IconSupport'
import IconTermCondition from 'assets/icon/IconTermCondition'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DataLocal from '@smileTech/data/DataLocal'
import {StatusLogin} from 'app/redux/loginSlice'
import {useDispatch, useSelector} from 'react-redux'
import {RootState} from 'app/redux/store'
import {setDataUser} from 'app/redux/userInfoSlice'
import {useDestroyDevice} from 'app/api/auth/auth'
import DataUtils from '@smileTech/utils/DataUtils'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'
import HandleLoading from 'app/component/modal/HandleLoading'
import {MotiView} from 'moti'
import {useActionSheet} from '@expo/react-native-action-sheet'
import {enumIs_authenticated} from 'app/type'
import IconTrash from 'assets/icon/IconTrash'
import ModalRemoveAccount from 'app/component/modal/ModalRemoveAccount'
import IconInvest from 'assets/icon/IconInvest'
import {useGetInvestors} from 'app/api/invest/CreateInvestors'

const SettingScreen = () => {
  const {top} = useSafeAreaInsets()
  const {t} = useTranslation()
  const dispatch = useDispatch()
  const {mutate, isLoading} = useDestroyDevice()
  const {showActionSheetWithOptions} = useActionSheet()
  const [showModalRemoveAccount, setShowModalRemoveAccount] = useState(false)

  const dataInvest = useGetInvestors()
  const investor = dataInvest.data?.data
  const {userInfo} = useSelector((state: RootState) => state.userInfoSlice)

  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()

  const [showLanguageModal, setShowLanguageModal] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const isVerified = userInfo.is_authenticated === enumIs_authenticated.VERIFIED

  const toggleLanguageModal = () => {
    setShowLanguageModal(prevState => !prevState)
  }

  const togglePaymentModal = () => {
    setShowPaymentModal(prevState => !prevState)
  }

  const goToUserScreen = () => {
    if (userInfo.is_authenticated === enumIs_authenticated.UNVALIDATE) {
      navigate('VerifyInfoScreen')
    } else {
      navigate('UserScreen')
    }
  }
  console.log(userInfo.dob)

  const goToRateComment = () => navigate('RateCommentScreen')
  const goToAboutApp = () => navigate('AboutAppScreen')
  const goToSecurity = () => navigate('SecurityScreen')
  const goToSupport = () => navigate('SupportScreen')
  const goToBankLink = () => navigate('BankLinkScreen')
  const goToTransactionPoint = () => navigate('TransactionPointScreen')
  const goToFavorite = () => navigate('FavoriteScreen')
  const onLogOut = async () => {
    const options = [t(LanguageType.confirm), t(LanguageType.cancel)]
    const destructiveButtonIndex = 0
    const cancelButtonIndex = 1
    showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex,
        destructiveButtonIndex,
      },
      (selectedIndex?: number) => {
        switch (selectedIndex) {
          case destructiveButtonIndex:
            try {
              if (userInfo.user_device_id) {
                mutate(
                  {id: userInfo.user_device_id},
                  {
                    onSuccess(succ) {
                      if (DataUtils.successfully(succ)) {
                        DataLocal.removeAll().then(dispatch(StatusLogin(false)))
                        showFlashMessageSuccess(succ)
                      } else {
                        showFlashMessageError(t(LanguageType.errorNetwork))
                      }
                    },
                    onError() {
                      showFlashMessageError(t(LanguageType.errorNetwork))
                    },
                  },
                )
              }
            } catch (error) {
              showFlashMessageError(t(LanguageType.errorNetwork))
            }
            break

          case cancelButtonIndex:
        }
      },
    )
  }
  const onRemoveAccount = () => {
    setShowModalRemoveAccount(true)
  }
  const onCloseModal = () => setShowModalRemoveAccount(false)

  const goToHistory = () => navigate('HistoryScreen')
  const goToTermConditions = () => navigate('TermConditionScreen')
  const goToTermLoan = () => navigate('TermLoanScreen')
  const goToBecomeInvestor = () => navigate('BecomeInvestorScreen')

  const isFocused = useIsFocused()

  useEffect(() => {
    if (isFocused) {
      dispatch(
        setDataUser({
          ...userInfo,
          showModalVerify: false,
        }),
      )
    } else {
      dispatch(
        setDataUser({
          ...userInfo,
          showModalVerify: userInfo?.is_authenticated === 0,
        }),
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused])
  const data1 = [
    {
      title: t(LanguageType.BankLink as never) as string,
      icon: <IconBankLink width={24} />,
      onPress: goToBankLink,
    },
    {
      title: t(LanguageType.Favourite as never) as string,
      icon: <IconFavourite width={24} />,
      onPress: goToFavorite,
    },
    {
      title: t(LanguageType.RateAndComment as never) as string,
      icon: <IconRate width={24} />,
      onPress: goToRateComment,
    },
    {
      title: t(LanguageType.TransactionPoint as never) as string,
      icon: <IconLocation width={24} />,
      onPress: goToTransactionPoint,
    },
    {
      title: t(LanguageType.Payment as never) as string,
      icon: <IconPayment width={24} />,
      onPress: togglePaymentModal,
    },
    {
      title: t(LanguageType.History as never) as string,
      icon: <IconHistory width={24} />,
      onPress: goToHistory,
    },
    {
      title: t(LanguageType.Investor as never) as string,
      icon: <IconInvest width={24} />,
      onPress: goToBecomeInvestor,
    },
  ]
  const data2 = [
    {
      title: t(LanguageType.AboutApp as never) as string,
      icon: <IconAboutApp width={24} />,
      onPress: goToAboutApp,
    },
    {
      title: t(LanguageType.Security as never) as string,
      icon: <IconSecurity width={24} />,
      onPress: goToSecurity,
    },
    // {
    //   title: t(LanguageType.WalletSetup as never) as string,
    //   icon: <IconWalletSetup width={24} />,
    //   onPress: developing,
    // },
    {
      title: t(LanguageType.Language as never) as string,
      icon: <IconLanguage width={24} />,
      onPress: toggleLanguageModal,
    },
    {
      title: t(LanguageType.ConsultingSupport as never) as string,
      icon: <IconSupport width={24} />,
      onPress: goToSupport,
    },
    {
      title: t(LanguageType.RemoveAccount as never) as string,
      icon: <IconTrash width={24} />,
      onPress: onRemoveAccount,
      textColor: light.danger,
    },
  ]
  const data3 = [
    {
      title: t(LanguageType.TermsAndConditions as never) as string,
      icon: <IconTermCondition width={24} />,
      onPress: goToTermConditions,
    },
    {
      title: t(LanguageType.LoanTerms as never) as string,
      icon: <IconLoanTerm width={24} />,
      onPress: goToTermLoan,
    },
  ]
  return (
    <AppBlock style={styles.container} pt={top}>
      <UserButton onPress={goToUserScreen} isVerified={isVerified} />
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        <Section title={t(LanguageType.Personal as never)} index={0} />
        {data1.map((item, index) => (
          <Button key={index} title={item.title} icon={item.icon} onPress={item.onPress} index={index} />
        ))}
        <Section title={t(LanguageType.Setting as never)} index={7} />

        {data2.map((item, index) => (
          <Button
            key={index}
            title={item.title}
            icon={item.icon}
            onPress={item.onPress}
            index={index + 8}
            textColor={item.textColor}
          />
        ))}
        <Section title={t(LanguageType.Rules as never)} index={14} />

        {data3.map((item, index) => (
          <Button key={index} title={item.title} icon={item.icon} onPress={item.onPress} index={index + 15} />
        ))}
      </ScrollView>
      <MotiView
        from={{opacity: 0, translateY: 10}}
        animate={{opacity: 1, translateY: 0}}
        transition={{delay: 150 + 13 * 90}}>
        <LogoutButton
          title={t(LanguageType.Logout as never) as string}
          icon={<IconLogout width={24} />}
          onPress={onLogOut}
        />
      </MotiView>
      <HandleLoading isVisible={isLoading} />
      <ModalSelectLanguage isVisible={showLanguageModal} onClose={toggleLanguageModal} />
      <ModalPaymentMethod isVisible={showPaymentModal} onClose={togglePaymentModal} />
      {showModalRemoveAccount && (
        <ModalRemoveAccount isVisible={showModalRemoveAccount} onClose={onCloseModal} />
      )}
    </AppBlock>
  )
}

const Section = ({title, index}: {title: string; index?: number}) => (
  <MotiView
    from={{opacity: 0, translateY: 20}}
    animate={{opacity: 1, translateY: 0}}
    transition={{delay: 150 + (index ?? 0) * 90}}>
    <AppBlock background={light.white} pt={24}>
      <AppText weight={'600'} size={16}>
        {title}
      </AppText>
    </AppBlock>
  </MotiView>
)

type ButtonProps = {
  title: string
  textColor?: string
  onPress?: () => void
  icon?: React.ReactNode
  index?: number
}

const Button = ({title, onPress, icon, index, textColor}: ButtonProps) => (
  <MotiView
    from={{opacity: 0, translateY: 20}}
    animate={{opacity: 1, translateY: 0}}
    transition={{delay: 150 + (index ?? 0) * 90}}>
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <AppBlock row center>
        {icon}
        <AppText ml={12} color={textColor ?? undefined}>
          {title}
        </AppText>
      </AppBlock>
    </TouchableOpacity>
  </MotiView>
)

const LogoutButton = ({title, onPress, icon}: ButtonProps) => (
  <TouchableOpacity onPress={onPress}>
    <LinearGradient colors={['#FFCBCB', '#FFF5F5']} useAngle={true} angle={90}>
      <AppBlock row center padding={[12, 16]}>
        {icon}
        <AppText color={light.red_01} ml={12}>
          {title}
        </AppText>
      </AppBlock>
    </LinearGradient>
  </TouchableOpacity>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: light.white,
  },
  list: {
    padding: appSize(AppConstant.APP_ALIGNMENT_DEFAULT),
  },
  button: {
    borderBottomWidth: 1,
    borderBottomColor: light.black_06,
    paddingVertical: appSize(12),
  },
})

export default SettingScreen
