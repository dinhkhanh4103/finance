import React, {useEffect, useState} from 'react'
import {ScrollView, StyleSheet, TouchableOpacity} from 'react-native'
import {useTranslation} from 'react-i18next'
import {useSelector} from 'react-redux'

import RNQRGenerator from 'rn-qr-generator'

import AppHeader from 'app/component/header/AppHeader'
import {RootState} from 'app/redux/store'
import BannerComponent from 'app/screen/buyOrSaleCar/component/BannerComponent'
import IconFacebook from 'assets/icon/IconFacebook'
import IconGoogle from 'assets/icon/IconGoogle'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppImage from '@smileTech/elements/AppImage'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'
import {useSafeAreaInsets} from 'react-native-safe-area-context'

const AboutAppScreen = () => {
  const {bottom} = useSafeAreaInsets()
  const {t} = useTranslation()
  const referralLink = 'https://dinhnguyen-smiletech.github.io/'
  const userInfo = useSelector((state: RootState) => state.userInfoSlice)
  const code_infor = userInfo.userInfo?.self_generated_code || ''
  const code = code_infor?.toString()?.split('').join(' ')
  console.log(userInfo, userInfo.userInfo?.self_generated_code, code)

  const [qrImage, setQrImage] = useState('')

  const copyLink = () => {
    DataUtils.onCopy(referralLink)
  }

  const copyCode = () => {
    DataUtils.onCopy(code_infor)
  }

  useEffect(() => {
    RNQRGenerator.generate({value: referralLink, width: 200, height: 200, correctionLevel: 'H'}).then(
      response => {
        const {uri} = response
        setQrImage(uri)
      },
    )
  }, [])

  return (
    <AppBlock style={styles.container}>
      <AppHeader title={t(LanguageType.AboutApp) as string} />

      <ScrollView contentContainerStyle={styles.scrollView}>
        <BannerComponent />

        <AppBlock>
          <SectionText text={t(LanguageType.ReferralLink) as string} />
          <AppBlock style={styles.referralLinkWrapper}>
            <AppBlock flex>
              <AppText numberOfLines={1}>{referralLink}</AppText>
            </AppBlock>

            <AppBlock height={34} width={2} background={light.black_05} ml={10} />

            <TouchableOpacity onPress={copyLink}>
              <AppBlock padding={8}>
                <AppText color={light.primary_3} weight={'600'}>
                  {t(LanguageType.Copy)}
                </AppText>
              </AppBlock>
            </TouchableOpacity>
          </AppBlock>
        </AppBlock>

        <AppBlock row space={'between'}>
          <AppBlock>
            <SectionText text={t(LanguageType.Share) as string} />

            <AppBlock row>
              <TouchableOpacity>
                <IconGoogle width={80} />
              </TouchableOpacity>
              <AppBlock width={12} />
              <TouchableOpacity>
                <IconFacebook width={80} />
              </TouchableOpacity>
            </AppBlock>

            {code_infor ? (
              <AppBlock>
                <SectionText text={t(LanguageType.introductionCode) as string} />

                <TouchableOpacity onPress={copyCode} style={styles.introductionCodeWrapper}>
                  <AppText size={18} weight={'500'}>
                    {code}
                  </AppText>
                </TouchableOpacity>
              </AppBlock>
            ) : null}
          </AppBlock>

          <AppBlock>
            <SectionText text={t(LanguageType.ScanQRCode) as string} />
            {qrImage ? <AppImage source={DataUtils.getImageUrl(qrImage)} width={114} height={114} /> : null}
          </AppBlock>
        </AppBlock>
      </ScrollView>
      <AppText center mb={AppConstant.BOTTOM + bottom || 20}>
        Version: 2023.11.10.09.4600000
      </AppText>
    </AppBlock>
  )
}

const SectionText = ({text}: {text: string}) => (
  <AppText color={light.primary_4} size={16} weight={'600'} mt={16} mb={12}>
    {text}
  </AppText>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: light.white,
  },
  scrollView: {
    // alignItems: 'center',
    paddingHorizontal: appSize(AppConstant.APP_ALIGNMENT_DEFAULT),
  },
  referralLinkWrapper: {
    borderWidth: 1,
    borderColor: light.primary_2,
    borderRadius: appSize(12),
    paddingHorizontal: appSize(12),
    paddingVertical: appSize(8),
    flexDirection: 'row',
    alignItems: 'center',
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL),
  },
  introductionCodeWrapper: {
    paddingVertical: appSize(12),
    paddingHorizontal: appSize(16),
    borderRadius: appSize(12),
    borderWidth: 1,
    borderColor: light.primary_3,
    alignItems: 'center',
  },
})

export default AboutAppScreen
