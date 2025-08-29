import React, {useState} from 'react'
import {StyleSheet} from 'react-native'
import ReactNativeModal from 'react-native-modal'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'

import IosPicker from 'app/component/picker/IosPicker'
import IconModal from 'assets/icon/IconModal'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'

type Props = {
  isVisible: boolean
  onClose: (index: number) => void
  data: string[]
}
const ModalLoanPurpose = ({isVisible, onClose, data}: Props) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()

  const [selectedIndex, setSelectedIndex] = useState(0)

  const onIndexChange = (index: number) => {
    setSelectedIndex(index)
  }

  const onBackdropPress = () => {
    onClose(selectedIndex)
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
            {t(LanguageType.LoanPurpose as never)}
          </AppText>
        </AppBlock>

        <IosPicker
          data={data}
          onIndexChange={onIndexChange}
          onClose={(index: any) => onClose(index)}
          selectedIndex={selectedIndex}
        />
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalLoanPurpose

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
