import React, {useEffect, useRef, useState} from 'react'
import {CameraRoll} from '@react-native-camera-roll/camera-roll'
import {ScrollView, StyleSheet, TouchableOpacity} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import RNShare from 'react-native-share'
import ViewShot from 'react-native-view-shot'
import {useTranslation} from 'react-i18next'

import RNQRGenerator from 'rn-qr-generator'

import AppHeader from 'app/component/header/AppHeader'
import ModalAddContentQr from 'app/component/modal/ModalAddContentQr'
import IconBankCS from 'assets/icon/IconBankCS'
import Images from 'assets/image/Images'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppButton from '@smileTech/elements/AppButton'
import AppImage from '@smileTech/elements/AppImage'
import AppText from '@smileTech/elements/AppText'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import CurrencyFormatter from '@smileTech/utils/CurrencyFormatter'
import DataUtils from '@smileTech/utils/DataUtils'

const CreateQrScreen = () => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const ref = useRef<ViewShot>()

  const [qrImage, setQrImage] = useState('')

  const [money, setMoney] = useState('')
  const [content, setContent] = useState('')
  const [showContentModal, setShowContentModal] = useState(false)

  const openContentModal = () => setShowContentModal(true)
  const closeContentModal = (_money: string, _content: string) => {
    setMoney(_money)
    setContent(_content)
    setShowContentModal(prevState => !prevState)
  }

  useEffect(() => {
    RNQRGenerator.generate({value: '0339160077', width: 200, height: 200, correctionLevel: 'H'}).then(
      response => {
        const {uri} = response
        setQrImage(uri)
      },
    )
  }, [])

  useEffect(() => {
    captureImage()
  }, [qrImage])

  const captureImage = (callback?: (uri: string) => void) => {
    if (ref.current instanceof ViewShot) {
      ref.current.capture?.().then(uri => {
        callback && callback(uri)
      })
    }
  }

  const share = () => {
    captureImage(uri => {
      RNShare.open({url: uri}).then()
    })
  }

  const save = () => {
    captureImage(uri => {
      CameraRoll.save(uri)
        .then(() => showFlashMessageSuccess(t(LanguageType.SaveSuccessfully as never)))
        .catch(() => showFlashMessageError())
    })
  }

  return (
    <AppBlock style={styles.container}>
      <AppHeader title={t(LanguageType.CreateQrCode as never) as string} />

      <ScrollView contentContainerStyle={styles.list}>
        <AppText color={light.black_01} size={15}>
          {t(LanguageType.detailQr as never)}
        </AppText>

        <ViewShot ref={ref}>
          <AppBlock background={light.white} padding={10} center>
            <AppText size={23} weight={'600'} mb={12}>
              Vũ Ngọc Khiêm
            </AppText>
            <AppText size={15} weight={'600'} mb={16}>
              0339160077
            </AppText>

            <IconBankCS width={74} />

            <AppBlock padding={20}>
              {qrImage ? <AppImage source={DataUtils.getImageUrl(qrImage)} width={240} height={240} /> : null}
            </AppBlock>

            <AppBlock row>
              <AppImage source={Images.VietQR} width={54} height={24} />
              <AppBlock width={8} />
              <AppImage source={Images.napas} width={68} height={24} />
            </AppBlock>

            <TouchableOpacity onPress={openContentModal}>
              <AppBlock center mt={16}>
                {money ? (
                  <AppText size={15} weight={'500'} color={light.primary_1}>
                    {CurrencyFormatter(Number(money))}
                  </AppText>
                ) : null}
                {content ? (
                  <AppBlock style={styles.content}>
                    <AppText size={15} weight={'500'} color={light.primary_1}>
                      {content}
                    </AppText>
                  </AppBlock>
                ) : null}
              </AppBlock>
            </TouchableOpacity>
          </AppBlock>
        </ViewShot>

        {!money && !content && (
          <AppButton
            radius={12}
            text={`+ ${t(LanguageType.AddContent as never) as string}`}
            style={styles.addButton}
            textStyle={styles.shareText}
            onPress={openContentModal}
            mt={16}
            default
          />
        )}
      </ScrollView>

      <AppBlock mb={bottom + AppConstant.BOTTOM || 10}>
        <AppButton
          width={404}
          radius={12}
          text={t(LanguageType.Share as never) as string}
          style={styles.shareButton}
          textStyle={styles.shareText}
          onPress={share}
        />
        <AppButton
          width={404}
          radius={12}
          mt={12}
          text={t(LanguageType.SaveToMyDevice as never) as string}
          primary
          textStyle={styles.saveText}
          onPress={save}
        />
      </AppBlock>

      <ModalAddContentQr isVisible={showContentModal} onClose={closeContentModal} />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: light.white,
  },
  list: {
    alignItems: 'center',
    paddingTop: appSize(60),
  },
  shareButton: {
    borderWidth: 1,
    borderColor: light.primary_1,
  },
  shareText: {
    fontSize: 15,
    color: light.primary_1,
    fontWeight: '500',
  },
  saveText: {
    fontSize: 15,
    color: light.white,
    fontWeight: '500',
  },
  addButton: {
    borderWidth: 1,
    borderColor: light.primary_1,
    paddingHorizontal: appSize(16),
    paddingVertical: appSize(12),
  },
  content: {
    borderRadius: appSize(12),
    borderWidth: 1,
    borderColor: light.primary_1,
    paddingVertical: appSize(12),
    paddingHorizontal: appSize(16),
    marginTop: appSize(8),
  },
})

export default CreateQrScreen
