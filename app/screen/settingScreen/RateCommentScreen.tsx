import React, {useState} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'

import AppHeader from 'app/component/header/AppHeader'
import IconStar from 'assets/icon/IconStar'
import IconStarFocused from 'assets/icon/IconStarFocused'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import AppText from '@smileTech/elements/AppText'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import RateAnimation from 'app/component/animation/RateAnimation'
import IconInput from 'assets/icon/IconInput'
import {showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'

const RateCommentScreen = () => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const [ratePoint, setRatePoint] = useState(5)
  const [content, setContent] = useState('')
  const [showFooter, setShowFooter] = useState(true)
  const [processing, setProcessing] = useState(false)

  const selectRate = (point: number) => {
    setRatePoint(point)
  }

  const onFocus = () => {
    setShowFooter(false)
  }

  const onBlur = () => {
    setShowFooter(true)
  }

  const onSubmit = () => {
    setProcessing(true)
    setTimeout(() => {
      showFlashMessageSuccess(t(LanguageType.thanksReview))
      setContent('')
      selectRate(5)
      setProcessing(false)
    }, 800)
    //
  }
  return (
    <AppBlock style={styles.container}>
      <AppHeader title={t(LanguageType.RateAndComment as never) as string} />

      <KeyboardAwareScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scrollView}>
        <RateAnimation />
        <AppText size={12} color={light.primary_1} weight={'500'} justify>
          {t(LanguageType.rateParams as never)}
        </AppText>

        <AppBlock row space={'between'} mv={16}>
          {[1, 2, 3, 4, 5].map((item, index) => (
            <StarButton key={index} onPress={() => selectRate(item)} selected={item <= ratePoint} />
          ))}
        </AppBlock>

        <AppBlock row space={'between'}>
          <AppText size={16} color={light.primary_4}>
            {t(LanguageType.rateContent as never)}
          </AppText>

          <AppText size={12} color={light.black_04}>{`${content.length}/100`}</AppText>
        </AppBlock>
        <AppBlock>
          <AppTextInput
            value={content}
            onChangeText={setContent}
            maxLength={100}
            inputStyle={styles.input}
            placeholder={t(LanguageType.InputContent as never) as string}
            multiline
            onFocus={onFocus}
            onBlur={onBlur}
            textAlignVertical={'top'}
          />
          <IconInput style={styles.iconInput} />
        </AppBlock>
      </KeyboardAwareScrollView>

      {/* {showFooter && ( */}
      <AppProcessingButton
        primary
        width={404}
        text={t(LanguageType.Rate as never) as string}
        textStyle={styles.submitText}
        height={44}
        onPress={onSubmit}
        processing={processing}
        mb={AppConstant.BOTTOM + bottom}
      />
      {/* )} */}
    </AppBlock>
  )
}

const StarButton = ({onPress, selected}: {onPress?: () => void; selected?: boolean}) => (
  <TouchableOpacity onPress={onPress}>
    {selected ? <IconStarFocused width={48} /> : <IconStar width={48} />}
  </TouchableOpacity>
)

const styles = StyleSheet.create({
  iconInput: {
    position: 'absolute',
    bottom: appSize(5),
    right: appSize(5),
  },
  container: {
    flex: 1,
    backgroundColor: light.white,
  },
  submitText: {
    fontWeight: '500',
  },
  scrollView: {
    paddingHorizontal: appSize(AppConstant.APP_ALIGNMENT_DEFAULT),
  },
  input: {
    paddingTop: appSize(8),
    paddingBottom: appSize(16),
    paddingHorizontal: appSize(12),
    borderWidth: 1,
    borderColor: light.black_05,
    // borderRadius: appSize(12),
    borderRadius: appSize(12),
    marginTop: appSize(8),
    height: appSize(128),
  },
})

export default RateCommentScreen
