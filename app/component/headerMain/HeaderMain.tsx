import React, {memo, ReactNode} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import {useTranslation} from 'react-i18next'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'

import AppBlock from '@smileTech/elements/AppBlock'
import light from '@smileTech/theme/light'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import AppImage from '@smileTech/elements/AppImage'
import DataUtils from '@smileTech/utils/DataUtils'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import Notification from './Notification'
import {ParamsRootNav} from 'app/navigation/params'
import {RootState} from 'app/redux/store'
import {useSelector} from 'react-redux'
import {enumIs_authenticated} from 'app/type'

type Props = {
  children?: ReactNode
  linearBackgroundColors?: (string | number)[]
}
const HeaderMain = ({children, linearBackgroundColors}: Props) => {
  const {top} = useSafeAreaInsets()
  const {t} = useTranslation()
  const {userInfo} = useSelector((state: RootState) => state.userInfoSlice)

  const goToUserScreen = () => {
    if (userInfo.is_authenticated === enumIs_authenticated.UNVALIDATE) {
      navigate('VerifyInfoScreen')
    } else {
      navigate('UserScreen')
    }
  }
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()
  const onNavigateSearch = () => navigate('SearchScreen')
  return (
    <AppBlock
      //   height={124}
      // background={light.bgHeaderMain}
      center
      style={styles.container}>
      <LinearGradient
        colors={linearBackgroundColors ?? ['#E9EFFF', '#D0F1FF']}
        style={{width: AppConstant.WIDTH}}>
        <AppBlock pt={top + 16} pb={16} ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
          <TouchableOpacity onPress={goToUserScreen} style={styles.button}>
            <AppBlock row center>
              <AppImage source={DataUtils.getImageUrl(userInfo?.avatar)} height={48} width={48} radius={48} />
              <AppBlock ml={12}>
                <AppText size={14} weight="600" style={styles.mw252} numberOfLines={1} ellipsizeMode={'head'}>
                  {userInfo?.full_name}
                </AppText>
                <AppText mt={4} size={10} style={styles.mw252}>
                  {t(LanguageType.welcomeToBankCs)}
                </AppText>
              </AppBlock>
            </AppBlock>
            <AppBlock row center>
              {/* <TouchableOpacity onPress={onNavigateSearch}>
                <IconSearch />
              </TouchableOpacity> */}
              <Notification />
            </AppBlock>
          </TouchableOpacity>
          {children}
        </AppBlock>
      </LinearGradient>
    </AppBlock>
  )
}

export default memo(HeaderMain)

const styles = StyleSheet.create({
  button: {
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL),
    height: appSize(64),
    borderRadius: appSize(16),
    backgroundColor: light.white40,
    paddingHorizontal: AppConstant.APP_ALIGNMENT_DEFAULT,
    paddingVertical: appSize(8),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  mw252: {
    maxWidth: appSize(252),
  },
  container: {
    overflow: 'hidden',
    borderBottomLeftRadius: appSize(24),
    borderBottomRightRadius: appSize(24),
  },
})
