import React, {ReactNode} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import AppBlock from '@smileTech/elements/AppBlock'
import AppConstant from '@smileTech/config/AppConstant'
import light from '@smileTech/theme/light'
import AppText from '@smileTech/elements/AppText'
import {useGetAllTopic} from 'app/api/support/support'
import AppImage from '@smileTech/elements/AppImage'
import DataUtils from '@smileTech/utils/DataUtils'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'

const ListTopic = () => {
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()
  const {data} = useGetAllTopic()
  const onPress = (id: number) => {
    navigate('ListQuestionScreen', {topicId: id})
  }
  return (
    <AppBlock row space={'between'} wrap>
      {data?.data?.map(item => (
        <TopicButton
          key={item.id}
          text={item.topic_name}
          image_url={item.image_url}
          onPress={() => onPress(item.id)}
        />
      ))}
    </AppBlock>
  )
}

type TopicButtonProps = {
  text: string
  image_url: ReactNode
  onPress: () => void
}

const TopicButton = ({text, image_url, onPress}: TopicButtonProps) => (
  <TouchableOpacity onPress={onPress}>
    <AppBlock
      shadow
      center
      pv={8}
      mb={16}
      radius={4}
      width={AppConstant.WIDTH_MARGIN_HORIZONTAL / 3 - 10}
      background={light.white}>
      <AppImage source={DataUtils.getImageUrl(image_url)} width={24} height={24} style={styles.image} />
      <AppText color={light.black_01} size={12} mt={4}>
        {text}
      </AppText>
    </AppBlock>
  </TouchableOpacity>
)

const styles = StyleSheet.create({
  image: {
    backgroundColor: 'transparent',
  },
})

export default ListTopic
