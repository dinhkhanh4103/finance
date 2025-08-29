import {View, Text, StyleSheet} from 'react-native'
import React from 'react'
type Props = {title: string; description: string}
const Chat = ({title, description}: Props) => (
  <View style={style.row}>
    {/* <Image source={{uri: photo}} style={style.photo} /> */}
    <View style={style.mailText}>
      <View style={style.root}>
        <Text style={[style.title, style.bold]}>{title}</Text>
        <Text style={style.subTitle}>time</Text>
      </View>

      <Text style={[style.subTitle]} numberOfLines={1}>
        {description}
      </Text>
    </View>
  </View>
)

export default Chat

const style = StyleSheet.create({
  root: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: 'white',
    overflow: 'hidden',
    height: '100%',
  },
  mailText: {
    marginLeft: 15,
    width: '80%',
  },
  bold: {
    fontWeight: 'bold',
  },
  title: {
    fontSize: 16,
    marginBottom: 5,
  },
  subTitle: {
    fontSize: 13,
    color: 'gray',
  },
})
