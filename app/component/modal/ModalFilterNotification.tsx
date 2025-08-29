import {StyleSheet, TouchableOpacity} from 'react-native'
import React, {Dispatch, SetStateAction} from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import ReactNativeModal from 'react-native-modal'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {enumNotification} from 'app/type'
import {LanguageType} from '@smileTech/languages/locales/type'
import {useTranslation} from 'react-i18next'
import AppText from '@smileTech/elements/AppText'
import IconNoSelect from 'assets/icon/IconNoSelect'

type Props = {
  isVisible: boolean
  onClose: () => void
  status: enumNotification[] | undefined
  setStatus: Dispatch<SetStateAction<enumNotification[] | undefined>>
}
const ModalFilterNotification = ({isVisible, onClose, status, setStatus}: Props) => {
  const {top} = useSafeAreaInsets()
  const {t} = useTranslation()
  //todo: làm lại data phần type đang không giống nhau
  const dataSelect = [
    // {
    //   id: enumNotification.STATUS_LOAN,
    //   text: t(LanguageType.transaction),
    // },
    {
      id: enumNotification.STATUS_LOAN,
      text: t(LanguageType.borrowCapital),
    },
    {
      id: enumNotification.REMIND,
      text: t(LanguageType.paymentPeriodically),
    },
    {
      id: enumNotification.NEW_DEVICE,
      text: t(LanguageType.warningLogin),
    },
  ]
  const onPress = (id: enumNotification, isSelect: boolean) => {
    if (isSelect) {
      setStatus(i => i?.filter(x => x !== id))
    } else {
      setStatus(i => [...(i || []), id])
    }
  }

  return (
    <ReactNativeModal
      isVisible={isVisible}
      backdropOpacity={0.1}
      onBackdropPress={onClose}
      useNativeDriver
      statusBarTranslucent
      animationIn="slideInRight"
      animationOut="slideOutRight"
      // animationInTiming={300}
      hideModalContentWhileAnimating
      deviceHeight={AppConstant.HEIGHT + AppConstant.BOTTOM}
      style={styles.container}>
      <AppBlock background="white" shadow padding={[8, 16]} mt={top + 36} mr={60} radius={12}>
        {dataSelect.map(item => {
          const isSelect = status?.includes(item.id) || false
          return (
            <TouchableOpacity onPress={() => onPress(item.id, isSelect)} style={styles.button} key={item.id}>
              {isSelect ? <IconNoSelect focusable /> : <IconNoSelect />}
              <AppText ml={10}>{item.text}</AppText>
            </TouchableOpacity>
          )
        })}
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalFilterNotification

const styles = StyleSheet.create({
  button: {
    paddingVertical: appSize(8),
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    marginTop: 0,
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
  },
})
