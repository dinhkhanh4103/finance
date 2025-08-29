import {StyleSheet, TouchableOpacity} from 'react-native'
import React, {useState} from 'react'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import {useTranslation} from 'react-i18next'
import ReactNativeModal from 'react-native-modal'
import AppBlock from '@smileTech/elements/AppBlock'
import light from '@smileTech/theme/light'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import AnimationDanger from '../animation/AnimationDanger'
import {useDelete} from 'app/api/auth/auth'
import DataLocal from '@smileTech/data/DataLocal'
import {enumTypeLogin} from 'app/type'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import DataUtils, {filterObject} from '@smileTech/utils/DataUtils'
import {showFlashMessageSuccess, showFlashMessageError} from '@smileTech/helpers/messageHelper'
import {StatusLogin} from 'app/redux/loginSlice'
import {useDispatch} from 'react-redux'

type Props = {
  isVisible: boolean
  onClose: () => void
}
const ModalRemoveAccount = ({isVisible, onClose}: Props) => {
  const {t} = useTranslation()
  const dispatch = useDispatch()

  const {mutate, isLoading} = useDelete()
  const [isFocusCurrentPassword, setIsFocusCurrentPassword] = useState(false)
  const [currentPassword, setCurrentPassword] = useState('')
  const [currentPasswordError, setCurrentPasswordError] = useState('')
  const isPassword = DataLocal.auth.typeLogin === enumTypeLogin.EMAIL
  //   const isPassword = DataLocal.auth.typeLogin === enumTypeLogin.EMAIL
  const disabled = isPassword ? currentPassword !== DataLocal.auth?.params?.password : false
  const onFocusCurrentPassword = () => {
    setIsFocusCurrentPassword(true)
    setCurrentPasswordError('')
  }
  const onBlurCurrentPassword = () => {
    setIsFocusCurrentPassword(false)
    setCurrentPasswordError(
      currentPassword === DataLocal.auth?.params?.password ? '' : t(LanguageType.validChangePassword),
    )
  }

  const onSubmit = () => {
    const param = {password: currentPassword}
    mutate(filterObject(param), {
      onSuccess(succ) {
        if (DataUtils.successfully(succ)) {
          showFlashMessageSuccess(succ)
          onClose()
          DataLocal.removeAll().then(dispatch(StatusLogin(false)))
        } else {
          showFlashMessageError(t(LanguageType.errorNetwork))
        }
      },
      onError() {
        showFlashMessageError(t(LanguageType.errorNetwork))
      },
    })
  }

  return (
    <ReactNativeModal
      isVisible={isVisible}
      onBackdropPress={onClose}
      useNativeDriver
      statusBarTranslucent
      animationIn="slideInUp"
      animationOut="slideOutDown"
      animationInTiming={300}
      hideModalContentWhileAnimating
      deviceHeight={AppConstant.HEIGHT + AppConstant.BOTTOM}
      style={styles.container}>
      <TouchableOpacity onPress={onClose} activeOpacity={1}>
        <KeyboardAwareScrollView
          enableOnAndroid={true}
          scrollEnabled={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.root}
          showsVerticalScrollIndicator={false}>
          <AppBlock
            center
            background={light.white}
            width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
            ph={20}
            pb={20}
            radius={24}>
            <AnimationDanger />
            <AppText size={28} bold center black>
              {t(LanguageType.RemoveAccount)}
            </AppText>
            <AppText mt={10} size={16} weight="400" center color={light.black3}>
              {t(LanguageType.DetailRemoveAccount)}
            </AppText>
            {isPassword && (
              <AppTextInput
                onFocus={onFocusCurrentPassword}
                onBlur={onBlurCurrentPassword}
                value={currentPassword}
                onChangeText={setCurrentPassword}
                errorMessage={currentPasswordError}
                errorColor={light.danger}
                secureTextEntry
                containerStyle={styles.mv12}
                inputStyle={isFocusCurrentPassword ? styles.inputFocus : styles.input}
                placeholder={t(LanguageType.InputCurrentPassword)}
              />
            )}
            <AppProcessingButton
              primary
              onPress={onSubmit}
              text={t(LanguageType.confirm) as string}
              width={360}
              height={44}
              mt={10}
              processing={isLoading}
              disabled={disabled}
              textStyle={styles.textButton}
            />
          </AppBlock>
        </KeyboardAwareScrollView>
      </TouchableOpacity>
    </ReactNativeModal>
  )
}

export default ModalRemoveAccount

const styles = StyleSheet.create({
  root: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  mv12: {
    marginVertical: appSize(12),
  },
  container: {
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    marginTop: 0,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textButton: {
    fontSize: 14,
    fontWeight: '700',
  },
  input: {
    backgroundColor: light.white,
    borderRadius: appSize(12),
    height: appSize(44),
    borderWidth: appSize(1),
    borderColor: light.borderInput,
  },
  inputFocus: {
    backgroundColor: light.white,
    borderRadius: appSize(12),
    borderWidth: appSize(1),
    borderColor: light.primary2,
    height: appSize(44),
  },
})
