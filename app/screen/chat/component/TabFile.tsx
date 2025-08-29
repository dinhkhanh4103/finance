import {Linking, StyleSheet, TouchableOpacity} from 'react-native'
import React from 'react'
import {get} from '@smileTech/api/AppNetworking'
import ApiUrl from 'app/api/ApiUrl'
import AppInfinite from '@smileTech/elements/api/AppInfinite'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import {RouteProp} from '@react-navigation/native'
import {StackScreenProps} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import {DatumFile, RespImage} from 'app/api/chat/chat.typs'
import AppBlock from '@smileTech/elements/AppBlock'
import IconDownLoad from 'assets/icon/IconDownload'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'
import {showFlashMessageError} from '@smileTech/helpers/messageHelper'
import DataUtils from '@smileTech/utils/DataUtils'

const TabFile = (
  props: StackScreenProps<ParamsRootNav> & {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    route: RouteProp<any> & {
      id: number
    }
  },
) => {
  const renderItem = ({item}: {item: DatumFile}) => {
    const item2 = Array.isArray(item?.document_file) ? item?.document_file[0] : item?.document_file

    const onOpenLink = async () => {
      const link = DataUtils.getImageUrl(item2?.url).uri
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
      <TouchableOpacity onPress={onOpenLink} style={styles.buttonFile}>
        <IconDownLoad width={50} />
        <AppBlock ml={20}>
          <AppText mb={10} numberOfLines={1}>
            {item2?.name || 'Tên file'}
          </AppText>
          <AppBlock row center>
            <AppText>{DataUtils.formatFileSize(item2?.size)} - </AppText>
            <AppText numberOfLines={1}>
              {DataUtils.getCharacterAfterSlash(item2?.file_type) || 'Loại file'}
            </AppText>
          </AppBlock>
        </AppBlock>
      </TouchableOpacity>
    )
  }

  return (
    <AppBlock flex>
      <AppInfinite
        // listFooterComponent={listFooterComponent}
        renderItem={renderItem}
        queryKey={['tabFile']}
        fetchFunction={({pageParam = 1}): Promise<RespImage> =>
          get({
            url: `${ApiUrl.host}/message/get-messages?chat_room_id=${props.route.id}&page_size=${AppConstant.LIST_SIZE}&page_index=${pageParam}&file=file`,
          })
        }
      />
    </AppBlock>
  )
}

export default TabFile

const styles = StyleSheet.create({
  buttonFile: {
    marginTop: appSize(10),
    padding: appSize(12),
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: light.black_06,
    alignItems: 'center',
  },
})
