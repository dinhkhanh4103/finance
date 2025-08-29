import React, {useState} from 'react'
import {StyleSheet} from 'react-native'
import {Dropdown} from 'react-native-element-dropdown'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'

import {useGetAllTopic, useSendSupportRequest} from 'app/api/support/support'
import {ResponseListTopic} from 'app/api/support/support.type'
import AppHeader from 'app/component/header/AppHeader'
import {ParamsRootNav} from 'app/navigation/params'
import IconArrowDown from 'assets/icon/IconArrowDown'
import IconInput from 'assets/icon/IconInput'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import AppText from '@smileTech/elements/AppText'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'

const SubmitSupportRequestScreen = () => {
  const navigation = useNavigation<StackNavigationProp<ParamsRootNav>>()
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const [content, setContent] = useState('')
  const [isFocus, setIsFocus] = useState(false)
  const [topicId, setTopicId] = useState(0)

  const {data} = useGetAllTopic()
  const {mutate: _sendRequest, isLoading} = useSendSupportRequest()

  const onFocus = () => {
    setIsFocus(prevState => !prevState)
  }

  const onSelectTopic = (item: ResponseListTopic) => {
    setTopicId(item.id)
  }

  const onSendRequest = () => {
    _sendRequest(
      {category_id: topicId, content_question: content},
      {
        onSuccess(success) {
          if (DataUtils.successfully(success)) {
            showFlashMessageSuccess(success)
            navigation.goBack()
          } else {
            showFlashMessageError(success)
          }
        },
        onError(err) {
          showFlashMessageError(err)
        },
      },
    )
  }

  const disable = topicId === 0 || content === ''

  return (
    <AppBlock style={styles.container}>
      <AppHeader title={t(LanguageType.SubmitSupportRequest as never) as string} />

      <KeyboardAwareScrollView
        keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
        style={styles.scrollView}
        keyboardShouldPersistTaps="handled">
        <AppText size={15}>{t(LanguageType.Topic)}</AppText>
        {data?.data ? (
          <Dropdown
            onFocus={onFocus}
            onBlur={onFocus}
            style={isFocus ? styles.dropdownFocus : styles.dropdown}
            data={data?.data}
            labelField={'topic_name'}
            valueField={'id'}
            onChange={onSelectTopic}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            itemTextStyle={styles.itemTextStyle}
            iconStyle={styles.iconStyle}
            placeholder={t(LanguageType.ChooseTopic)}
            renderRightIcon={() => <IconArrowDown fill={light.black_04} />}
          />
        ) : null}
        <AppBlock mt={16} mb={8} space={'between'} row>
          <AppText color={light.primary_4} size={15}>
            {t(LanguageType.question as never)}
          </AppText>

          <AppText size={12} color={light.black_04}>{`${content.length}/500`}</AppText>
        </AppBlock>

        <AppTextInput
          multiline
          maxLength={500}
          inputStyle={styles.input}
          inputTextStyle={styles.inputTextStyle}
          placeholder={t(LanguageType.InputQuestion)}
          value={content}
          onChangeText={setContent}
          textAlignVertical={'top'}
        />
        <IconInput style={styles.iconInput} />
      </KeyboardAwareScrollView>
      <AppProcessingButton
        mb={bottom + AppConstant.BOTTOM}
        primary
        width={400}
        text={t(LanguageType.SubmitSupportRequest)}
        onPress={onSendRequest}
        processing={isLoading}
        disabled={disable}
      />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: light.white,
  },
  scrollView: {
    paddingHorizontal: AppConstant.APP_ALIGNMENT_DEFAULT,
  },
  input: {
    paddingTop: appSize(16),
    paddingBottom: appSize(16),
    paddingHorizontal: appSize(12),
    borderWidth: 1,
    borderColor: light.black_05,
    borderRadius: appSize(12),
    // marginTop: appSize(8),
    height: appSize(128),
  },
  dropdown: {
    height: appSize(48),
    backgroundColor: 'white',
    borderRadius: appSize(12),
    padding: appSize(16),
    borderWidth: appSize(1),
    borderColor: '#C2C2C2',
    marginTop: appSize(8),
  },
  dropdownFocus: {
    height: appSize(48),
    backgroundColor: 'white',
    borderRadius: appSize(12),
    padding: appSize(16),
    borderWidth: appSize(1),
    borderColor: '#3883C9',
    marginTop: appSize(8),
  },
  placeholderStyle: {
    fontSize: 13,
    color: '#A3A3A3',
  },
  selectedTextStyle: {
    fontSize: 13,
    color: 'rgba(0,0,0,0.8)',
  },
  iconStyle: {
    width: appSize(20),
    height: appSize(20),
  },
  itemTextStyle: {
    color: light.black_01,
  },
  iconInput: {
    position: 'absolute',
    bottom: appSize(5),
    right: appSize(5),
  },
  inputTextStyle: {
    fontSize: 13,
  },
})

export default SubmitSupportRequestScreen
