import React, {useRef, useState} from 'react'
import {get} from '@smileTech/api/AppNetworking'
import ApiUrl from 'app/api/ApiUrl'
import AppInfinite from '@smileTech/elements/api/AppInfinite'
import AppConstant from '@smileTech/config/AppConstant'
import {RouteProp, useNavigation} from '@react-navigation/native'
import {StackNavigationProp, StackScreenProps} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import {DatumChatImage, RespImage} from 'app/api/chat/chat.typs'
import AppBlock from '@smileTech/elements/AppBlock'
import DataUtils from '@smileTech/utils/DataUtils'
import AppImage from '@smileTech/elements/AppImage'
import ImageViewing from 'app/component/imageViewing'
import {TouchableOpacity} from 'react-native'

const TabImage = (
  props: StackScreenProps<ParamsRootNav> & {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    route: RouteProp<any> & {
      id: number
    }
  },
) => {
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()
  const [showImageView, setShowImageView] = useState(false)
  const [indexImageView, setIndexImageView] = useState(0)
  const dataBack = useRef()
  const openImageViewing = (index: number) => {
    setIndexImageView(index)
    setShowImageView(true)
  }
  const closeImageViewing = () => setShowImageView(false)
  // const listImageBanner = []
  // data?.data !== undefined ? data?.data[0].image_url?.map(img => DataUtils.getImageUrl(img)) : undefined

  const renderItem = ({item, index}: {item: DatumChatImage; index: number}) => (
    <AppBlock mt={10} ph={6}>
      {DataUtils.checkMp4(item.image_url) ? (
        <TouchableOpacity onPress={() => navigate('VideoMessage', {link: item.image_url})}>
          <AppImage
            source={DataUtils.getImageUrl(
              'https://media.istockphoto.com/id/472605657/video/play-button-blue.jpg?s=640x640&k=20&c=JCyZi7XOAEwiGmpM5tTZshDwLIQidiHnCQX5wIYHnc0=',
            )}
            width={130}
            height={130}
            radius={4}
            resizeMode="cover"
          />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity onPress={() => openImageViewing(index)}>
          <AppImage
            width={130}
            height={130}
            radius={4}
            resizeMode="cover"
            source={DataUtils.getImageUrl(item.image_url)}
          />
        </TouchableOpacity>
      )}
    </AppBlock>
  )
  return (
    <AppBlock flex>
      <AppInfinite
        backData={dataBack}
        // listFooterComponent={listFooterComponent}
        renderItem={renderItem}
        queryKey={['tabImage']}
        numColumns={3}
        fetchFunction={({pageParam = 1}): Promise<RespImage> =>
          get({
            url: `${ApiUrl.host}/message/get-messages?chat_room_id=${props.route.id}&page_size=${AppConstant.LIST_SIZE}&page_index=${pageParam}&image=image`,
          })
        }
      />
      {dataBack.current && (
        <ImageViewing
          images={dataBack.current}
          imageIndex={indexImageView}
          visible={showImageView}
          onRequestClose={closeImageViewing}
        />
      )}
    </AppBlock>
  )
}

export default TabImage
