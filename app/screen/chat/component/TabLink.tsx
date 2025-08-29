import {Linking, StyleSheet, TouchableOpacity} from 'react-native'
import React from 'react'
import {get} from '@smileTech/api/AppNetworking'
import ApiUrl from 'app/api/ApiUrl'
import AppInfinite from '@smileTech/elements/api/AppInfinite'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import {RouteProp} from '@react-navigation/native'
import {StackScreenProps} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import {RespImage} from 'app/api/chat/chat.typs'
import AppBlock from '@smileTech/elements/AppBlock'
import DataUtils from '@smileTech/utils/DataUtils'
import AppImage from '@smileTech/elements/AppImage'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'
import {showFlashMessageError} from '@smileTech/helpers/messageHelper'

const TabLink = (
  props: StackScreenProps<ParamsRootNav> & {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    route: RouteProp<any> & {
      id: number
    }
  },
) => {
  const renderItem = ({item}: {item: string}) => {
    const onOpenLink = async () => {
      const link = DataUtils.getImageUrl(item).uri
      Linking.canOpenURL(link)
        .then(supported => {
          if (supported) {
            Linking.openURL(link)
          } else {
            showFlashMessageError(`Không thể mở liên kết: ${link}`)
          }
        })
        .catch(error => {
          console.error(error)
          showFlashMessageError(`Không thể mở liên kết: ${link}`)
        })
    }

    return (
      <TouchableOpacity style={styles.hidden} onPress={onOpenLink}>
        <AppImage
          width={72}
          height={72}
          source={DataUtils.getImageUrl(
            'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png',
          )}
        />
        <AppBlock ml={10}>
          <AppText maxWidth={300} numberOfLines={3}>
            {item}
          </AppText>
        </AppBlock>
      </TouchableOpacity>
    )
  }
  return (
    <AppBlock flex>
      <AppInfinite
        // listFooterComponent={listFooterComponent}
        renderItem={renderItem}
        queryKey={['tabLink']}
        fetchFunction={({pageParam = 1}): Promise<RespImage> =>
          get({
            url: `${ApiUrl.host}/message/get-messages?chat_room_id=${props.route.id}&page_size=${AppConstant.LIST_SIZE}&page_index=${pageParam}&link=link`,
          })
        }
      />
    </AppBlock>
  )
}

export default TabLink

const styles = StyleSheet.create({
  hidden: {
    overflow: 'hidden',
    marginTop: appSize(10),
    flexDirection: 'row',
    borderRadius: appSize(16),
    backgroundColor: light.black_07,
    width: appSize(396),
    height: appSize(72),
    marginHorizontal: appSize(16),
    alignItems: 'center',
  },
})
