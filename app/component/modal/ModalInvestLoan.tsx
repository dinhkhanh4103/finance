import React from 'react'
import {ScrollView, StyleSheet, TouchableOpacity} from 'react-native'
import ReactNativeModal from 'react-native-modal'
import {useTranslation} from 'react-i18next'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import AppButton from '@smileTech/elements/AppButton'

type Props = {
  isVisible: boolean
  onClose: () => void
}
const ModalInvestLoan = ({isVisible, onClose}: Props) => {
  const {t} = useTranslation()
  const headerTable = ['ID', 'Loại vay', 'Số lượng cần', 'Số tiền đầu tư']
  const rowTable = [
    {
      id: 'LN101',
      category: 'Tiêu dùng',
      amout: '12,44 tr',
      input: <AppTextInput inputStyle={{width: appSize(100), height: appSize(20)}} />,
    },
  ]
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
      <AppBlock background={'white'} radius={24} width={364} padding={20}>
        <AppBlock row center space="between" mb={10}>
          <AppText bold size={16} center>
            Lệnh đầu tư
          </AppText>
          <AppBlock row center>
            <AppText>
              Số dư khả dụng:{' '}
              <AppText bold primary size={14}>
                139 tr
              </AppText>
            </AppText>
            <TouchableOpacity>
              <AppText ml={5} color={light.backdrop}>
                + Thêm
              </AppText>
            </TouchableOpacity>
          </AppBlock>
        </AppBlock>
        {/* table */}
        <AppBlock row space="between" mv={20} mb={12}>
          {headerTable.map((item, index) => (
            <AppBlock key={index}>
              <AppText style={styles.lableTable}>{item}</AppText>
            </AppBlock>
          ))}
        </AppBlock>
        {/* table row*/}
        <ScrollView>
          {rowTable.map((item, index) => (
            <AppBlock key={index} row center space="between">
              <AppText style={styles.lableTable}>{item?.id}</AppText>
              <AppText style={styles.lableTable}>{item?.category}</AppText>
              <AppText style={styles.lableTable}>{item?.amout}</AppText>
              {item?.input}
            </AppBlock>
          ))}
        </ScrollView>
        <AppButton text="Đầu tư" primary height={40} width={100} mt={30} />
        <AppBlock />
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalInvestLoan

const styles = StyleSheet.create({
  container: {
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    marginTop: 0,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lableTable: {width: appSize(76), alignSelf: 'flex-start'},
})
