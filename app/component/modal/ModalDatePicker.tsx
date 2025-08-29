import {Platform, StyleSheet} from 'react-native'
import React, {useState} from 'react'
import ReactNativeModal from 'react-native-modal'
import DateTimePicker, {DateTimePickerEvent} from '@react-native-community/datetimepicker'
import {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppStyles from '@smileTech/elements/AppStyles'
import light from '@smileTech/theme/light'

const IS_ANDROID = Platform.OS === 'android'

const MODE_PICK_DEFAULT = 'date'

type Props = {
  selectedDate?: Date
  display?: 'spinner' | 'calendar'
  setSelectedDate: (p: Date) => void
  isVisible: boolean
  closeModalDatePicker: () => void
  mode?: 'time' | 'date'
  minimumDate?: Date | undefined // Prop giới hạn thời gian tối thiểu
  maximumDate?: Date | undefined // Prop giới hạn thời gian tối đa
}

const ModalDatePicker = ({
  display = 'spinner',
  selectedDate,
  setSelectedDate,
  isVisible,
  closeModalDatePicker,
  mode,
  minimumDate = undefined, // Mặc định không giới hạn thời gian tối thiểu
  maximumDate = undefined, // Mặc định ngày hôm nay
}: Props) => {
  const modePick = mode || MODE_PICK_DEFAULT
  const [cusSelectedDate, setCusSelectedDate] = useState<Date>(selectedDate || new Date())

  const handleChangeCusSelectedDate = (event: DateTimePickerEvent, pSelectedDate?: Date) => {
    // Xử lý việc lựa chọn thời gian vượt quá giới hạn minimumDate hoặc maximumDate
    const date = pSelectedDate || cusSelectedDate

    // Kiểm tra và xử lý việc lựa chọn thời gian vượt quá giới hạn minimumDate hoặc maximumDate (nếu chúng đã được định nghĩa)
    let adjustedDate = date
    if (minimumDate !== undefined) {
      adjustedDate = date < minimumDate ? minimumDate : date
    }
    if (maximumDate !== undefined) {
      adjustedDate = date > maximumDate ? maximumDate : date
    }

    setCusSelectedDate(adjustedDate)
    setSelectedDate(adjustedDate)
    IS_ANDROID && closeModalDatePicker()
  }

  return IS_ANDROID ? (
    isVisible && (
      <DateTimePicker
        display={display}
        value={cusSelectedDate}
        mode={modePick}
        themeVariant="light"
        locale="en"
        onChange={handleChangeCusSelectedDate}
        is24Hour={true}
        minimumDate={minimumDate} // Giới hạn thời gian tối thiểu
        maximumDate={maximumDate} // Giới hạn thời gian tối đa
        minuteInterval={1}
      />
    )
  ) : (
    <ReactNativeModal
      animationIn="fadeIn"
      animationOut="fadeOut"
      coverScreen
      hideModalContentWhileAnimating
      isVisible={isVisible}
      onBackdropPress={closeModalDatePicker}
      style={AppStyles.noMargin}
      useNativeDriver
      statusBarTranslucent
      animationInTiming={300}>
      <AppBlock style={styles.modalStyles}>
        <DateTimePicker
          value={cusSelectedDate}
          mode={modePick}
          display="spinner"
          locale="en"
          onChange={handleChangeCusSelectedDate}
          themeVariant="light"
          is24Hour={true}
          minimumDate={minimumDate} // Giới hạn thời gian tối thiểu
          maximumDate={maximumDate} // Giới hạn thời gian tối đa
          minuteInterval={1}
        />

        {/* <AppBlock row center space="between" mh={20} mt={8}>
          <TouchableOpacity style={styles.button} onPress={closeModalDatePicker}>
            <AppText bold size={15}>
              Cancel
            </AppText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button1} onPress={closeModalDatePicker}>
            <AppText bold color={light.white} size={15}>
              Chọn
            </AppText>
          </TouchableOpacity>
        </AppBlock> */}
      </AppBlock>
    </ReactNativeModal>
  )
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderColor: light.border,
    borderRadius: appSize(8),
    borderWidth: appSize(1),
    height: appSize(50),
    justifyContent: 'center',
    width: appSize(120),
  },
  button1: {
    alignItems: 'center',
    backgroundColor: light.primary,
    borderRadius: appSize(8),
    height: appSize(50),
    justifyContent: 'center',
    width: appSize(120),
  },
  modalStyles: {
    alignSelf: 'center',
    backgroundColor: light.white,
    borderRadius: 12,
    justifyContent: 'space-between',
    padding: 16,
    width: '92%',
  },
})

export default ModalDatePicker
