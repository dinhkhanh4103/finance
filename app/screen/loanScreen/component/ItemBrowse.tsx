import {StyleSheet, TouchableOpacity} from 'react-native'
import React, {useState} from 'react'
import AppText from '@smileTech/elements/AppText'
import {appSize} from '@smileTech/config/AppConstant'
import light from '@smileTech/theme/light'
import {ProgressBar} from 'react-native-paper'
import AppBlock from '@smileTech/elements/AppBlock'
import ModalInvestLoan from 'app/component/modal/ModalInvestLoan'

const ItemBrowse = () => {
  const [isShowModal, setIsShowModal] = useState(false)
  const onShowModal = () => {
    setIsShowModal(!isShowModal)
  }
  const onCloseModal = () => {
    setIsShowModal(false)
  }
  return (
    <TouchableOpacity style={styles.wrapItem} onPress={onShowModal}>
      <AppText style={styles.textStyle}>
        Loại vay:{' '}
        <AppText style={styles.textStyle} bold>
          Tiêu dùng
        </AppText>
      </AppText>
      <AppText style={styles.textStyle}>
        ID: <AppText style={styles.textStyle}>LN1001</AppText>
      </AppText>
      <AppText style={styles.textStyle}>
        Amount:{' '}
        <AppText style={styles.textStyle} primary>
          15.000.000
        </AppText>
      </AppText>
      <AppText style={styles.textStyle}>
        Yield: <AppText style={styles.textStyle}>1,5tr</AppText>
      </AppText>
      <AppBlock row center>
        <AppText style={styles.textStyle}>
          % FUNDED:{' '}
          <AppText bold primary>
            1.000.000
          </AppText>
        </AppText>
        <AppBlock mb={5}>
          <AppText style={styles.wrapProgressText}>17%</AppText>
          <ProgressBar
            progress={17 / 100}
            color={light.danger}
            style={{width: appSize(100), marginLeft: appSize(10)}}
          />
          <AppText ml={10} mt={3}>
            cần 12,44 tr
          </AppText>
        </AppBlock>
      </AppBlock>
      <AppText style={styles.textStyle}>
        Thời gian còn lại: <AppText style={styles.textStyle}>6 tháng</AppText>
      </AppText>
      {/* modal */}
      <ModalInvestLoan isVisible={isShowModal} onClose={onCloseModal} />
    </TouchableOpacity>
  )
}

export default ItemBrowse

const styles = StyleSheet.create({
  textStyle: {
    fontSize: 14,
    marginBottom: appSize(5),
  },
  wrapItem: {
    padding: appSize(10),
    borderWidth: 1,
    borderColor: light.borderInput,
    borderRadius: appSize(10),
    marginBottom: appSize(10),
  },
  wrapProgressText: {
    textAlign: 'right',
  },
})
