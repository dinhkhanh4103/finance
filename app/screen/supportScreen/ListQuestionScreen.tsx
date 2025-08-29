import React, {useEffect, useState} from 'react'
import {StyleSheet} from 'react-native'
import {useTranslation} from 'react-i18next'
import {StackScreenProps} from '@react-navigation/stack'

import ApiUrl from 'app/api/ApiUrl'
import {ResponseListQuestion} from 'app/api/support/support.type'
import AppHeader from 'app/component/header/AppHeader'
import {ParamsRootNav} from 'app/navigation/params'
import QuestionItem from 'app/screen/supportScreen/components/QuestionItem'

import {get} from '@smileTech/api/AppNetworking'
import {APIResponseType, PagingResponse} from '@smileTech/api/type'
import AppConstant from '@smileTech/config/AppConstant'
import AppInfinite from '@smileTech/elements/api/AppInfinite'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import AppInputSearch from '@smileTech/elements/form/AppInputSearch'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

const ListQuestionScreen = ({route}: StackScreenProps<ParamsRootNav, 'ListQuestionScreen'>) => {
  const {t} = useTranslation()
  const {params} = route
  const topicId = params?.topicId

  const [search, setSearch] = useState<string | null>('')
  const [searchParams, setSearchParams] = useState('')

  const renderItem = ({item}: {item: ResponseListQuestion}) => <QuestionItem item={item} />

  useEffect(() => {
    const timeout = setTimeout(() => {
      setSearchParams(search || '')
    }, 500)

    return () => clearTimeout(timeout)
  }, [search])

  return (
    <AppBlock style={styles.container}>
      <AppHeader title={t(LanguageType.FAQ as never) as string} />

      <AppBlock ph={AppConstant.APP_ALIGNMENT_DEFAULT} flex>
        <AppInputSearch onChangeText={setSearch} value={search} />
        <AppText color={light.primary_4} weight={'600'} size={16} mt={16} mb={12}>
          {t(LanguageType.question as never)}
        </AppText>

        <AppInfinite
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          queryKey={['list_questions', topicId, searchParams]}
          fetchFunction={({
            pageParam = 1,
          }): Promise<APIResponseType<PagingResponse<ResponseListQuestion[]>>> =>
            get({
              url: `${ApiUrl.host}${ApiUrl.getAllQuestions}?page_size=${AppConstant.LIST_SIZE}&page_index=${pageParam}`,
              params: {
                ...(topicId && {category_id: topicId}),
                content_question: searchParams,
              },
            })
          }
        />
      </AppBlock>
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: light.white,
  },
  list: {
    flexGrow: 1,
  },
})

export default ListQuestionScreen
