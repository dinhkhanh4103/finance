import {StyleSheet} from 'react-native'
import React from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import Video from 'react-native-video'
import {StackScreenProps} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  video: {
    flexGrow: 1,
  },
})

const VideoMessage = ({route}: StackScreenProps<ParamsRootNav, 'VideoMessage'>) => (
  <AppBlock style={styles.container}>
    <Video source={{uri: route.params.link}} style={styles.video} controls={true} />
  </AppBlock>
)

export default VideoMessage
