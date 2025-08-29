import React, {ReactNode, useState} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import {Dropdown} from 'react-native-element-dropdown'
import ReactNativeModal from 'react-native-modal'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'

import moment from 'moment'

import IconArrowDown from 'assets/icon/IconArrowDown'
import IconClose from 'assets/icon/IconClose'
import Images from 'assets/image/Images'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppImage from '@smileTech/elements/AppImage'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

type Props = {
  isVisible: boolean
  onClose: () => void
  onConfirm: () => void
  renderBody?: ReactNode
  owner: string
  cardNumber: string
  selectedCardDate: Date
}
const ModalConfirmBankLink = ({
  isVisible,
  onClose,
  onConfirm,
  owner,
  cardNumber,
  selectedCardDate,
}: Props) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()

  const dataMethod = [
    {value: '1', label: 'SMS'},
    {value: '2', label: 'Email'},
  ]
  const [method, setMethod] = useState(dataMethod[0])
  const [isFocusGender, setIsFocusGender] = useState(false)

  const handleConfirm = () => {
    onConfirm()
    onClose()
  }

  const onFocusMethod = () => {
    setIsFocusGender(!isFocusGender)
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onChangeGender = (item: any) => {
    setMethod(item.value)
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
      deviceHeight={AppConstant.HEIGHT}
      style={styles.container}>
      <AppBlock
        background={'white'}
        radius={24}
        width={428}
        ph={AppConstant.APP_ALIGNMENT_DEFAULT}
        pb={bottom + AppConstant.BOTTOM || 10}>
        <AppBlock row space={'between'} center style={styles.header}>
          <AppImage source={Images.OnePay} width={48} height={48} />
          <TouchableOpacity onPress={onClose}>
            <IconClose width={24} />
          </TouchableOpacity>
        </AppBlock>

        <AppBlock mt={16} mb={100}>
          <Item title={t(LanguageType.AccountName as never) as string} value={owner} />
          <Item title={t(LanguageType.CardNumber as never) as string} value={cardNumber} />
          <Item
            title={t(LanguageType.Expires as never) as string}
            value={moment(selectedCardDate).format('DD/MM/YYYY')}
          />

          <AppText color={light.primary_4} size={16} mt={16}>
            {t(LanguageType.SelectAuthMethod as never)}
          </AppText>

          <Dropdown
            onFocus={onFocusMethod}
            onBlur={onFocusMethod}
            style={method ? styles.dropdownFocus : styles.dropdown}
            placeholderStyle={[styles.placeholderStyle]}
            selectedTextStyle={[styles.selectedTextStyle]}
            inputSearchStyle={[styles.inputSearchStyle]}
            itemTextStyle={styles.itemTextStyle}
            iconStyle={styles.iconStyle}
            renderRightIcon={() => <IconArrowDown fill={isFocusGender ? light.primary_3 : light.black_01} />}
            data={dataMethod}
            labelField="label"
            valueField="value"
            placeholder={t('Gender' as never) as string}
            searchPlaceholder={t('Gender' as never) as string}
            value={method}
            onChange={onChangeGender}
            containerStyle={styles.br12}
          />
        </AppBlock>

        <TouchableOpacity onPress={handleConfirm}>
          <AppBlock center pv={12} background={light.primary_1} radius={12}>
            <AppText color={light.white_10} size={16}>
              {t(LanguageType.confirm as never)}
            </AppText>
          </AppBlock>
        </TouchableOpacity>

        <TouchableOpacity onPress={onClose}>
          <AppBlock center pv={12} mt={12} radius={12} style={styles.cancelButton}>
            <AppText color={light.primary_1} size={16}>
              {t(LanguageType.Cancel as never)}
            </AppText>
          </AppBlock>
        </TouchableOpacity>
      </AppBlock>
    </ReactNativeModal>
  )
}

const Item = ({title, value}: {title: string; value: string}) => (
  <AppBlock row center space={'between'} mt={12}>
    <AppText color={light.black_01} size={14}>
      {title}:
    </AppText>
    <AppText color={light.black_01} size={16} weight={'600'}>
      {value}
    </AppText>
  </AppBlock>
)

export default ModalConfirmBankLink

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
  cancelButton: {
    borderWidth: 1,
    borderColor: light.primary_1,
  },
  header: {
    borderBottomWidth: 1,
    borderColor: light.black_06,
  },
  dropdownFocus: {
    height: appSize(50),
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL),
    backgroundColor: 'white',
    borderRadius: appSize(12),
    padding: appSize(16),
    borderWidth: appSize(1),
    borderColor: light.primary_3,
    marginTop: appSize(8),
  },
  dropdown: {
    height: appSize(50),
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL),
    backgroundColor: 'white',
    borderRadius: appSize(12),
    padding: appSize(16),
    borderWidth: appSize(1),
    borderColor: '#C2C2C2',
    marginTop: appSize(8),
  },
  placeholderStyle: {
    fontSize: 14,
    marginLeft: appSize(0),
    color: '#A3A3A3',
  },
  selectedTextStyle: {
    fontSize: 14,
    marginLeft: appSize(0),
    color: light.primary_4,
  },
  inputSearchStyle: {
    height: appSize(40),
    fontSize: 12,
    borderRadius: appSize(12),
  },
  iconStyle: {
    width: appSize(20),
    height: appSize(20),
  },
  itemTextStyle: {
    color: light.black_01,
  },
  br12: {
    borderRadius: appSize(12),
  },
})
