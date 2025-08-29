import React from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'

import {ResponseListQuestion} from 'app/api/support/support.type'
import {ParamsRootNav} from 'app/navigation/params'
import IconArrowRight from 'assets/icon/IconArrowRight'

import {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'

const QuestionItem = ({item}: {item: ResponseListQuestion}) => {
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()
  const onPress = () => {
    if (item) {
      navigate('QuestionScreen', {id: item.id})
    }
  }
  return (
    <TouchableOpacity onPress={onPress}>
      <AppBlock style={styles.container}>
        <AppBlock flex>
          <AppText color={light.black_01} mr={12}>
            {item.content_question}
          </AppText>
        </AppBlock>
        <IconArrowRight width={10} />
      </AppBlock>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: appSize(12),
    borderBottomColor: light.black_06,
    borderBottomWidth: 1,
    alignItems: 'center',
  },
})

export default QuestionItem
