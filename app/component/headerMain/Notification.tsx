import {StyleSheet, TouchableOpacity} from 'react-native'
import React, {useEffect} from 'react'
import IconNotification from 'assets/icon/IconNotification'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import {getListNotification} from 'app/api/notification/listNotification'
import {useDispatch, useSelector} from 'react-redux'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'
import {RootState} from 'app/redux/store'

const Notification = () => {
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()
  const dispatch = useDispatch()
  const {totalUnRead} = useSelector((state: RootState) => state.listNotificationSlice)

  const onDetail = () => navigate('NotificationScreen')

  useEffect(() => {
    dispatch(getListNotification(AppConstant.LIST_SIZE, 1))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <TouchableOpacity onPress={onDetail} style={styles.ml12}>
      {totalUnRead ? (
        <AppBlock style={styles.totalNoti}>
          <AppText size={10} height={17} white mt={AppConstant.IS_ANDROID ? 0 : 1}>
            {totalUnRead > 99 ? 99 : totalUnRead}
          </AppText>
        </AppBlock>
      ) : null}
      <IconNotification />
    </TouchableOpacity>
  )
}

export default Notification

const styles = StyleSheet.create({
  ml12: {
    marginLeft: appSize(12),
  },
  totalNoti: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: light.danger,
    position: 'absolute',
    zIndex: 1,
    elevation: 1,
    right: appSize(-3),
    top: appSize(-5),
    borderRadius: appSize(6),
    borderWidth: appSize(2),
    borderColor: light.white,
    width: appSize(20),
    height: appSize(20),
    paddingTop: 0,
  },
})
