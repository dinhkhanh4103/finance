import React, {useState} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import {Camera, CameraType} from 'react-native-camera-kit'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'

import RNQRGenerator from 'rn-qr-generator'

import AppHeader from 'app/component/header/AppHeader'
import {ParamsRootNav} from 'app/navigation/params'
import IconFlashCamera from 'assets/icon/IconFlashCamera'
import IconQr from 'assets/icon/IconQr'
import IconScan from 'assets/icon/IconScan'
import IconSelectImage from 'assets/icon/IconSelectImage'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import ImageUtils from '@smileTech/utils/ImageUtils'
import IconBorderQr from 'assets/icon/IconBorderQr'
import AppImage from '@smileTech/elements/AppImage'
import Images from 'assets/image/Images'

const QrScreen = () => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()

  const [flashOn, setFlashOn] = useState(true)

  const toggleFlash = () => setFlashOn(prevState => !prevState)

  const selectImage = () => {
    ImageUtils.getImageGallery({
      callback: res => {
        if ('path' in res) {
          detectQr(AppConstant.IS_IOS ? res.sourceURL : res.path)
        }
      },
      options: {
        cropping: false,
        multiple: false,
        mediaType: 'photo',
      },
    })
  }

  const detectQr = (path: string | undefined) => {
    RNQRGenerator.detect({
      uri: path,
    })
      .then(response => {
        const {values} = response // Array of detected QR code values. Empty if nothing found.
        showFlashMessageSuccess(values.toString())
      })
      .catch(() => showFlashMessageError('Error'))
  }

  const onReadCode = () => undefined

  const createQR = () => navigate('CreateQrScreen')

  return (
    <AppBlock style={styles.container}>
      <AppHeader title={t(LanguageType.ScanQRCode as never) as string} />
      <AppBlock flex>
        <Camera
          // ref={ref => (this.camera = ref)}
          cameraType={CameraType.Back} // front/back(default)
          torchMode={flashOn ? 'on' : 'off'}
          style={styles.camera}
          scanBarcode={true}
          onReadCode={onReadCode}
        />
        <AppBlock
          style={[styles.footer, {bottom: bottom + AppConstant.BOTTOM || 10}]}
          ph={AppConstant.APP_ALIGNMENT_DEFAULT}
          // width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
          space={'between'}
          row>
          <TouchableOpacity disabled>
            <AppBlock pv={10} background={'rgba(255, 255, 255, 0.30)'} radius={8} width={80} center>
              <IconScan width={32} />
              <AppText color={light.white} mt={8} numberOfLines={1} size={12}>
                {t(LanguageType.ScanQRCode as never)}
              </AppText>
            </AppBlock>
          </TouchableOpacity>
          <TouchableOpacity onPress={createQR}>
            <AppBlock pv={10} background={'rgba(255, 255, 255, 0.30)'} radius={8} width={80} center>
              <IconQr width={32} />
              <AppText color={light.white} mt={8} numberOfLines={1} size={12}>
                {t(LanguageType.CreateQrCode as never)}
              </AppText>
            </AppBlock>
          </TouchableOpacity>
          <TouchableOpacity onPress={toggleFlash}>
            <AppBlock pv={10} background={'rgba(255, 255, 255, 0.30)'} radius={8} width={80} center>
              <IconFlashCamera width={32} />
              <AppText color={light.white} mt={8} numberOfLines={1} size={12}>
                {flashOn ? t(LanguageType.TurnOffFlash as never) : t(LanguageType.TurnOnFlash as never)}
              </AppText>
            </AppBlock>
          </TouchableOpacity>
          <TouchableOpacity onPress={selectImage}>
            <AppBlock pv={10} background={'rgba(255, 255, 255, 0.30)'} radius={8} width={80} center>
              <IconSelectImage width={32} />
              <AppText color={light.white} mt={8} numberOfLines={1} size={12}>
                {t(LanguageType.SelectImage as never)}
              </AppText>
            </AppBlock>
          </TouchableOpacity>
        </AppBlock>

        {/*TODO: Làm mờ viền ngoài khung scan*/}
        <AppBlock style={styles.background} center middle>
          <IconBorderQr width={262} />
        </AppBlock>

        <AppBlock style={styles.header} center>
          <AppBlock row>
            <AppImage source={Images.VietQR} width={54} height={24} />
            <AppBlock width={8} />
            <AppImage source={Images.napas} width={68} height={24} />
          </AppBlock>

          <AppBlock mt={AppConstant.HEIGHT / 2 - 230} center>
            <AppText color={light.white} size={13}>
              {t(LanguageType.ScanQrOrSelectImage as never)}
            </AppText>
            <AppText color={light.white} size={18} mt={12}>
              BankCS QR
            </AppText>
          </AppBlock>
        </AppBlock>
      </AppBlock>
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  footer: {
    position: 'absolute',
    width: AppConstant.WIDTH,
    zIndex: 2,
  },
  background: {
    position: 'absolute',
    zIndex: 1,
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  header: {
    position: 'absolute',
    zIndex: 2,
    top: appSize(16),
    alignSelf: 'center',
  },
})

export default QrScreen
