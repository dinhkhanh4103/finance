import React, {useState} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'

import AppBlock from '@smileTech/elements/AppBlock'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import CurrencyFormatter from '@smileTech/utils/CurrencyFormatter'
import {RootState} from 'app/redux/store'
import IconEyeOffOutline from 'assets/icon/IconEyeOffOutline'
import IconEyeOutline from 'assets/icon/IconEyeOutline'
import {useTranslation} from 'react-i18next'
import {useSelector} from 'react-redux'
import {MotiView} from 'moti'
import AppImage from '@smileTech/elements/AppImage'
import Images from 'assets/image/Images'
import IconHistoryPoint from 'assets/icon/IconHistoryPoint'
import IconCommunity from 'assets/icon/IconCommunity'
import IconTipsPoint from 'assets/icon/IconTipsPoint'
import IconInfoPoint from 'assets/icon/IconInfoPoint'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import ImageViewing from 'app/component/imageViewing/ImageViewing'
const HeaderCredit = () => {
  const {t} = useTranslation()
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()

  const goToHistory = () => navigate('HistoryScreen', {tabIndex: 2})
  const goToTipsIncreasePoint = () => navigate('TipsIncreasePointScreen')
  const goToInfoPointScreen = () => navigate('InfoPointScreen')
  const goToSupport = () => navigate('SupportScreen')

  const [showImageView, setShowImageView] = useState(false)
  const [indexImageView, setIndexImageView] = useState(0)

  const images = [Images.BannerCredit]
  const openImageViewing = (index: number) => {
    setIndexImageView(index)
    setShowImageView(true)
  }
  const closeImageViewing = () => setShowImageView(false)
  return (
    <AppBlock flex>
      <MotiView
        from={{opacity: 0, translateX: 0}}
        animate={{opacity: 1, translateX: 0}}
        transition={{delay: 100}}>
        <AppBlock
          width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
          background={light.white}
          radius={16}
          row
          // center
          mh={AppConstant.APP_ALIGNMENT_DEFAULT}
          space="between"
          mv={16}
          padding={[12, 0]}>
          <TouchableOpacity style={styles.center} onPress={goToHistory}>
            <IconHistoryPoint width={48} />
            <AppText mt={8} maxWidth={80} center size={11}>
              {t(LanguageType.HistoryPoint as never)}
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.center} onPress={goToTipsIncreasePoint}>
            <IconTipsPoint width={48} />
            <AppText mt={8} maxWidth={80} center size={11}>
              {t(LanguageType.TipsIncreasePoints as never)}
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.center} onPress={goToInfoPointScreen}>
            <IconInfoPoint width={48} />
            <AppText mt={8} maxWidth={80} center size={11}>
              {t(LanguageType.InfoPoint as never)}
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.center} onPress={goToSupport}>
            <IconCommunity width={48} />
            <AppText mt={8} maxWidth={80} center size={11}>
              {t(LanguageType.Support as never)}
            </AppText>
          </TouchableOpacity>
        </AppBlock>
      </MotiView>
      <MotiView
        from={{opacity: 0, translateX: 0}}
        animate={{opacity: 1, translateX: 0}}
        transition={{delay: 150}}>
        <TouchableOpacity onPress={() => openImageViewing(0)}>
          <AppBlock center>
            <AppImage source={Images.BannerCredit} width={404} height={206} />
          </AppBlock>
        </TouchableOpacity>
      </MotiView>
      <ImageViewing
        images={images}
        imageIndex={indexImageView}
        visible={showImageView}
        onRequestClose={closeImageViewing}
      />
    </AppBlock>
  )
}

export default HeaderCredit
export const ShowNumberBank = () => {
  const {userInfo} = useSelector((state: RootState) => state.userInfoSlice)
  const [isShow, setIsShow] = useState(false)

  const onToggleShow = () => {
    setIsShow(!isShow)
  }
  return (
    <AppBlock>
      <AppText mt={16} mb={8} size={14} weight="600">
        {userInfo.phone || '0948328231'}
      </AppText>
      {isShow ? (
        <TouchableOpacity style={styles.buttonMoney} onPress={onToggleShow}>
          <IconEyeOutline />
          <AppText ml={12} primary size={22} weight="600">
            {CurrencyFormatter(333333333, ' VND')}
          </AppText>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.buttonMoney} onPress={onToggleShow}>
          <IconEyeOffOutline />
          <AppText ml={12} primary size={22} weight="600">
            ** *** *** *** VND
          </AppText>
        </TouchableOpacity>
      )}
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    width: appSize(80),
  },

  buttonMoney: {
    flexDirection: 'row',
    alignItems: 'center',
  },
})
