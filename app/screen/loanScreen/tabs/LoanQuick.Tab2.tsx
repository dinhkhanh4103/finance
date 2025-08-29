import React from 'react'
import {ScrollView, StyleSheet} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {useSelector} from 'react-redux'
import {RouteProp} from '@react-navigation/native'
import {StackScreenProps} from '@react-navigation/stack'

import {ParamsRootNav} from 'app/navigation/params'
import {RootState} from 'app/redux/store'

import AppConstant from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import AppImage from '@smileTech/elements/AppImage'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'

const LoanQuickTab2 = (
  props: StackScreenProps<ParamsRootNav> & {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    route: RouteProp<any> & {
      onTabChange: (i: number, data?: object | null) => void
    }
  },
) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const {userInfo} = useSelector((state: RootState) => state.userInfoSlice)

  // const [frontImage, setFrontImage] = useState<ImageOrVideo>()
  // const [backImage, setBackImage] = useState<ImageOrVideo>()

  // const onSelectFront = () => {
  //   ImageUtils.getImageCamera({
  //     callback: res => {
  //       setFrontImage(res)
  //     },
  //     cropping: true,
  //   })
  // }
  // const onSelectBack = () => {
  //   ImageUtils.getImageCamera({
  //     callback: res => {
  //       setBackImage(res)
  //     },
  //     cropping: true,
  //   })
  // }

  const onSubmit = () => props.route.onTabChange(2, null)

  return (
    <AppBlock style={styles.container} ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
      <AppText color={light.primary_1} size={18} weight={'600'} mb={8}>
        2/3
      </AppText>
      <AppText color={light.primary_1} size={18} weight={'600'}>
        {t(LanguageType.CaptureCCCDchip as never)}
      </AppText>

      <ScrollView>
        <AppBlock pt={28}>
          {/*<TouchableOpacity onPress={onSelectFront}>*/}
          <AppBlock>
            {/*{frontImage ? (*/}
            <AppImage
              source={DataUtils.getImageUrl(userInfo.front_photo)}
              width={404}
              height={250}
              radius={12}
            />
            {/*) : (*/}
            {/*  <AppBlock*/}
            {/*    width={404}*/}
            {/*    height={250}*/}
            {/*    background={light.black_07}*/}
            {/*    style={styles.backgroundImage}*/}
            {/*    radius={12}*/}
            {/*    center*/}
            {/*    middle>*/}
            {/*    <AppText color={light.black_00} size={16} weight={'600'}>*/}
            {/*      {t(LanguageType.FrontCCCD as never)}*/}
            {/*    </AppText>*/}
            {/*  </AppBlock>*/}
            {/*)}*/}
          </AppBlock>
          {/*</TouchableOpacity>*/}

          <AppBlock height={16} />

          {/*<TouchableOpacity onPress={onSelectBack}>*/}
          <AppBlock>
            {/*{backImage ? (*/}
            <AppImage
              source={DataUtils.getImageUrl(userInfo.back_side_photo)}
              width={404}
              height={250}
              radius={12}
            />
            {/*) : (*/}
            {/*  <AppBlock*/}
            {/*    width={404}*/}
            {/*    height={250}*/}
            {/*    background={light.black_07}*/}
            {/*    style={styles.backgroundImage}*/}
            {/*    radius={12}*/}
            {/*    center*/}
            {/*    middle>*/}
            {/*    <AppText color={light.black_00} size={16} weight={'600'}>*/}
            {/*      {t(LanguageType.BackCCCD as never)}*/}
            {/*    </AppText>*/}
            {/*  </AppBlock>*/}
            {/*)}*/}
          </AppBlock>
          {/*</TouchableOpacity>*/}
        </AppBlock>
      </ScrollView>

      <AppProcessingButton
        width={404}
        primary
        mb={bottom + AppConstant.BOTTOM || 10}
        text={t(LanguageType.Send as never) as string}
        textStyle={styles.submitText}
        onPress={onSubmit}
        mt={10}
      />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  submitText: {
    fontSize: 16,
    fontWeight: '600',
  },
})

export default LoanQuickTab2
