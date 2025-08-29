import {Linking, StyleSheet} from 'react-native'
import React, {useEffect} from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import ReactNativeModal from 'react-native-modal'
import {useReadNotification} from 'app/api/notification/listNotification'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import DataUtils from '@smileTech/utils/DataUtils'
import {useDispatch} from 'react-redux'
import {subTotalUnRead, updateNoti} from 'app/redux/listNotificationSlice'
import {enumStatusNotification} from 'app/type'
import IconModal from 'assets/icon/IconModal'
import AppText from '@smileTech/elements/AppText'
import moment from 'moment'
import light from '@smileTech/theme/light'
import {useTranslation} from 'react-i18next'
import {LanguageType} from '@smileTech/languages/locales/type'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
type Props = {
  isVisible: boolean
  onClose: () => void
  //todo: chuyển type
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any
}
const ModalDetailNotification = ({isVisible, onClose, data}: Props) => {
  const {mutate} = useReadNotification()
  const {t} = useTranslation()
  const dispatch = useDispatch()
  const onCall = () => {
    Linking.openURL('tel://1900105951').then()
  }
  useEffect(() => {
    if (data?.id && data?.is_read === enumStatusNotification.unRead) {
      mutate(
        {id: data.id},
        {
          onSuccess(succ) {
            if (DataUtils.successfully(succ)) {
              dispatch(subTotalUnRead())
              dispatch(updateNoti({id: data.id, is_read: enumStatusNotification.Read}))
            }
          },
        },
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.id])

  return (
    <ReactNativeModal
      isVisible={isVisible}
      backdropOpacity={0.1}
      onBackdropPress={onClose}
      useNativeDriver
      statusBarTranslucent
      animationIn="slideInUp"
      animationOut="slideOutDown"
      // animationInTiming={300}
      hideModalContentWhileAnimating
      deviceHeight={AppConstant.HEIGHT + AppConstant.BOTTOM}
      style={styles.container}>
      <AppBlock
        background="white"
        padding={16}
        style={{borderTopLeftRadius: appSize(16), borderTopRightRadius: appSize(16)}}>
        <IconModal style={styles.center} />
        <AppText size={18} weight="600">
          {data.name}
        </AppText>
        <AppText size={10} color={light.black_04}>
          {moment(data.created_date).format('DD/MM/YYYY - HH:mm')}
        </AppText>

        <AppText>{data.content}</AppText>

        <AppText color={light.black_02} mt={12}>
          {t(LanguageType.phoneHelp as never)}
          <AppText color={light.primary_1} size={16} weight={'600'} onPress={onCall}>
            {' '}
            1900 105 951
          </AppText>
        </AppText>
        <AppProcessingButton
          onPress={onClose}
          mt={20}
          width={404}
          height={44}
          primary
          text={t(LanguageType.confirm)}
        />
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalDetailNotification

const styles = StyleSheet.create({
  center: {
    alignSelf: 'center',
  },
  container: {
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    marginTop: 0,
    flex: 1,
    justifyContent: 'flex-end',
  },
})
