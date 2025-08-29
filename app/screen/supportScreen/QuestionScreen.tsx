import React, {useState} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import {useTranslation} from 'react-i18next'
import {StackScreenProps} from '@react-navigation/stack'

import {useDislikeAnswer, useGetDetailQuestion, useLikeAnswer} from 'app/api/support/support'
import AppHeader from 'app/component/header/AppHeader'
import {ParamsRootNav} from 'app/navigation/params'
import IconNotUseful from 'assets/icon/IconNotUseful'
import IconUseful from 'assets/icon/IconUseful'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {showFlashMessageError} from '@smileTech/helpers/messageHelper'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'
import {enumLike} from 'app/type'

const QuestionScreen = ({route}: StackScreenProps<ParamsRootNav, 'QuestionScreen'>) => {
  const {t} = useTranslation()
  const {data} = useGetDetailQuestion(route.params.id)
  const item = data?.data

  const {mutate: likeAnswer} = useLikeAnswer()
  const {mutate: dislikeAnswer} = useDislikeAnswer()

  const [isLike, setIsLike] = useState(item?.is_like === enumLike.like)
  const [isDislike, setIsDislike] = useState(item?.is_unlike === enumLike.unlike)

  const onLike = () => {
    setIsLike(prevState => !prevState)
    // setIsDislike(i => (i === true ? false : i))

    if (item?.answer_question?.id) {
      likeAnswer(
        {
          answer_question_id: item?.answer_question?.id,
        },
        {
          onSuccess(succ) {
            if (!DataUtils.successfully(succ)) {
              showFlashMessageError(succ)
              setIsLike(prevState => !prevState)
            } else {
              if (isDislike) {
                onDislike()
              }
            }
          },
          onError(err) {
            showFlashMessageError(err)
            setIsLike(prevState => !prevState)
          },
        },
      )
    }
  }

  const onDislike = () => {
    setIsDislike(prevState => !prevState)
    if (item?.answer_question?.id) {
      dislikeAnswer(
        {
          answer_question_id: item?.answer_question?.id,
        },
        {
          onSuccess(succ) {
            if (!DataUtils.successfully(succ)) {
              showFlashMessageError(succ)
              setIsDislike(prevState => !prevState)
            } else {
              if (isLike) {
                onLike()
              }
            }
          },
          onError(err) {
            showFlashMessageError(err)
            setIsDislike(prevState => !prevState)
          },
        },
      )
    }
  }

  return (
    <AppBlock style={styles.container}>
      <AppHeader title={t(LanguageType.question as never) as string} />

      <AppBlock ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
        <AppText size={20} color={light.primary_4} weight={'600'}>
          {item?.category?.topic_name}{' '}
        </AppText>

        <AppText color={light.primary_4} weight={'600'} size={16} mt={16} mb={12}>
          {t(LanguageType.question as never)}
        </AppText>
        <AppBlock style={styles.content}>
          <AppText color={light.black_01} size={14}>
            {item?.content_question}
          </AppText>
        </AppBlock>

        <AppText color={light.primary_4} weight={'600'} size={16} mt={16} mb={12}>
          {t(LanguageType.Answer as never)}
        </AppText>
        <AppBlock style={styles.content}>
          <AppText color={light.black_01} size={14}>
            {item?.answer_question?.content_answer}
          </AppText>
        </AppBlock>

        <AppBlock center mt={16}>
          <AppText color={light.primary_4} size={12} weight={'600'}>
            {t(LanguageType.IsInfoUseful as never)}
          </AppText>

          <AppBlock row mt={12}>
            <TouchableOpacity onPress={onLike}>
              <AppBlock row center>
                <IconUseful width={16} />
                <AppText color={light.primary_1} size={12} ml={8} weight={isLike ? '700' : '400'}>
                  {t(LanguageType.Useful as never)}
                </AppText>
              </AppBlock>
            </TouchableOpacity>

            <AppBlock width={44} />

            <TouchableOpacity onPress={onDislike}>
              <AppBlock row center>
                <IconNotUseful width={16} />
                <AppText color={light.red_01} size={12} ml={8} weight={isDislike ? '700' : '400'}>
                  {t(LanguageType.No as never)}
                </AppText>
              </AppBlock>
            </TouchableOpacity>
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
  content: {
    paddingBottom: appSize(12),
    borderBottomWidth: 1,
    borderBottomColor: light.black_06,
  },
})

export default QuestionScreen
