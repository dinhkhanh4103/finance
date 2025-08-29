import React from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import ReactNativeModal from 'react-native-modal'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {useSelector} from 'react-redux'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'

import {ParamsRootNav} from 'app/navigation/params'
import {RootState} from 'app/redux/store'
import {LoanType} from 'app/screen/loanScreen/loan.type'
import {enumIs_authenticated} from 'app/type'
import IconModal from 'assets/icon/IconModal'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import {showFlashMessageError} from '@smileTech/helpers/messageHelper'
import DataUtils from '@smileTech/utils/DataUtils'
import {useCreateChat} from 'app/api/chat/chat'
import {ParamsCreateOrder} from 'app/api/product/product.type'

type Props = {
  isVisible: boolean
  onClose: () => void
  onChangeStatus?: () => void
  orderData?: ParamsCreateOrder
}
const ModalLoanForm = ({isVisible, onClose, orderData, onChangeStatus}: Props) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()
  const {userInfo} = useSelector((state: RootState) => state.userInfoSlice)
  const {mutate} = useCreateChat()

  const goToOnlineLoan = () => {
    navigate('LoanScreen', {loanType: LoanType.Online, orderData})
    onClose()
  }
  const onBackdropPress = () => {
    onClose()
    onChangeStatus && onChangeStatus()
  }
  const goToQuickLoan = () => {
    if (userInfo.is_authenticated === enumIs_authenticated.UNVALIDATE) {
      navigate('VerifyInfoScreen')
    } else {
      navigate('LoanScreen', {loanType: LoanType.Quick, orderData})
    }
    onClose()
  }
  const goToChatScreen = () => {
    mutate(
      {
        sender: userInfo.id,
        receiver: 2,
      },
      {
        onSuccess(succ) {
          if (DataUtils.successfully(succ)) {
            if (succ?.data?.id) {
              onClose()
              setTimeout(() => {
                navigate('ChatScreen', {roomId: succ.data.id})
              }, 500)
            }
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
  return (
    <ReactNativeModal
      isVisible={isVisible}
      onBackdropPress={onBackdropPress}
      useNativeDriver
      statusBarTranslucent
      animationIn="slideInUp"
      animationOut="slideOutDown"
      animationInTiming={300}
      hideModalContentWhileAnimating
      deviceHeight={AppConstant.HEIGHT}
      style={styles.container}>
      <AppBlock
        background={'white'}
        radius={24}
        width={428}
        padding={AppConstant.APP_ALIGNMENT_DEFAULT}
        pb={bottom + AppConstant.BOTTOM || 10}>
        <AppBlock style={styles.header}>
          <IconModal />
        </AppBlock>

        <AppBlock center mv={16}>
          <AppText weight={'600'} size={18}>
            {t(LanguageType.SelectLoanForm as never)}
          </AppText>
        </AppBlock>

        <AppBlock ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
          <TouchableOpacity onPress={goToQuickLoan}>
            <AppBlock>
              <AppText size={16} weight={'500'} mb={12}>
                {t(LanguageType.QuickLoan as never)}
              </AppText>

              <AppText color={light.black_04} size={14}>{`${t(
                LanguageType.LoanFrom as never,
              )} 1.000.000 - 20.000.000 VNĐ`}</AppText>

              <AppText mt={8} mb={16} color={light.black_04} size={14}>
                {t(LanguageType.QuickLoanNote as never)}
              </AppText>
            </AppBlock>
          </TouchableOpacity>

          <AppBlock height={1} width={404} background={light.black_06} />

          <TouchableOpacity onPress={goToOnlineLoan}>
            <AppBlock mt={16}>
              <AppText size={16} weight={'500'} mb={12}>
                {t(LanguageType.OnlineLoan as never)}
              </AppText>

              <AppText color={light.black_04} size={14}>{`${t(
                LanguageType.LoanFrom as never,
              )} 1.000.000 - 100.000.000 VNĐ`}</AppText>

              <AppText mt={8} mb={16} color={light.black_04} size={14}>
                {t(LanguageType.OnlineLoanNote as never)}
              </AppText>
            </AppBlock>
          </TouchableOpacity>

          <AppBlock height={1} width={404} background={light.black_06} />

          <TouchableOpacity onPress={goToChatScreen}>
            <AppBlock mt={16}>
              <AppText size={16} weight={'500'} mb={12}>
                {t(LanguageType.LoanConsultingSupport as never)}
              </AppText>

              <AppText mb={16} color={light.black_04} size={14}>
                {t(LanguageType.LoanConsultingSupportNote as never)}
              </AppText>
            </AppBlock>
          </TouchableOpacity>
        </AppBlock>
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalLoanForm

const styles = StyleSheet.create({
  container: {
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    marginTop: 0,
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL),
    paddingBottom: appSize(12),
  },
})
