import {LayoutAnimation, Linking, StyleSheet, TouchableOpacity} from 'react-native'
import React, {Dispatch, SetStateAction, useEffect, useState} from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppImage from '@smileTech/elements/AppImage'
import AppText from '@smileTech/elements/AppText'
import DataUtils, {filterObject} from '@smileTech/utils/DataUtils'
import IconBack from 'assets/icon/IconBack'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {StackScreenProps} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import Icon3Dot from 'assets/icon/Icon3Dot'
import light from '@smileTech/theme/light'
import IconCallActive from 'assets/icon/IconCallActive'
import {GiftedChat, Send} from 'react-native-gifted-chat'
import SayHello from 'app/component/animation/SayHello'
import IconSendChat from 'assets/icon/IconSendChat'
import HandleLoading from 'app/component/modal/HandleLoading'
import {useSelector} from 'react-redux'
import {RootState} from 'app/redux/store'
import {fileChat, giftChatType} from 'app/type'
import useSocketService from '@smileTech/socket/SocketService'
import {LanguageType} from '@smileTech/languages/locales/type'
import {useTranslation} from 'react-i18next'
import ErrorAnimation from 'app/component/animation/ErrorAnimation'
import {useGetInfoChat, useGetMessInRoom, useRemoveChat, useToggleNotificationChat} from 'app/api/chat/chat'
import {Menu, MenuOption, MenuOptions, MenuTrigger} from 'react-native-popup-menu'
import IconSearch from 'assets/icon/IconSearch'
import IconNotification from 'assets/icon/IconNotification'
import IconTrash from 'assets/icon/IconTrash'
import IconImage from 'assets/icon/IconImage'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'
import IconOffNoti from 'assets/icon/IconOffNoti'
import ImageUtils from '@smileTech/utils/ImageUtils'
import {createFileUrl, createImageUrl, createVideo} from '@smileTech/utils/MediaHandle'
import {ImageOrVideo} from 'react-native-image-crop-picker'
import AppInputSearch from '@smileTech/elements/form/AppInputSearch'
import FirstType from 'app/component/button/FirstType'
import {developing} from 'app/component/alert/alertDeveloping'
import DocumentPicker from 'react-native-document-picker'
import IconDownLoad from 'assets/icon/IconDownload'
import ModalConfirm from 'app/component/modal/ModalConfirm'

const ChatScreen = ({navigation, route}: StackScreenProps<ParamsRootNav, 'ChatScreen'>) => {
  const {top} = useSafeAreaInsets()
  const [page, setPage] = useState(1)
  const {t} = useTranslation()

  const {userInfo} = useSelector((state: RootState) => state.userInfoSlice)
  const [messages, setMessages] = useState<giftChatType[]>([] as giftChatType[])

  const [isSearch, setIsSearch] = useState(false)
  const [isShowModal, setIsShowModal] = useState(false)
  const [shouldConnectSocket, setShouldConnectSocket] = useState(false)

  const {message, sendMessage} = useSocketService(shouldConnectSocket)
  const [search, setSearch] = useState<string | null>('')
  const [searchName, setSearchName] = useState('')

  const {roomId} = route.params
  const {data, isLoading} = useGetInfoChat(roomId)

  const {mutate} = useRemoveChat()
  const paramsChat = {
    chat_room_id: roomId,
    page_index: page,
    page_size: 20,
    content: searchName,
  }
  const {
    data: dataListMess,
    isSuccess,
    isError,
    isLoading: isLoadingListMess,
    isRefetching,
    refetch: refetchListMess,
  } = useGetMessInRoom(filterObject(paramsChat))
  const {mutate: MutateNotification} = useToggleNotificationChat()
  const [turnOnNotification, setTurnOnNotification] = useState(data?.data?.is_notification_on_sender === 1)
  const [frontImage, setFrontImage] = useState('')
  const [file, setFile] = useState<fileChat[]>()
  const iconNoti = turnOnNotification ? <IconOffNoti width={24} /> : <IconNotification />
  const textNoti = turnOnNotification ? t(LanguageType.turnOffTheNotice) : t(LanguageType.turnOnTheNotice)

  const loading = isLoadingListMess || isLoading
  const onRemove = () => {
    mutate(
      {id: roomId},
      {
        onSuccess(succ) {
          if (DataUtils.successfully(succ)) {
            showFlashMessageSuccess(succ)
            navigation.goBack()
          } else {
            showFlashMessageError(succ)
          }
        },
        onError(err) {
          showFlashMessageError(err)
        },
      },
    )
  }
  const onToggleConfirmRemove = () => {
    setIsShowModal(i => !i)
  }
  const onToggleNotification = () => {
    setTurnOnNotification(i => !i)
    MutateNotification(
      {id: roomId},
      {
        onSuccess(succ) {
          if (DataUtils.successfully(succ)) {
            showFlashMessageSuccess(succ)
          } else {
            setTurnOnNotification(i => !i)
            showFlashMessageError(succ)
          }
        },
        onError(err) {
          setTurnOnNotification(i => !i)
          showFlashMessageError(err)
        },
      },
    )
  }
  const onToggleSearch = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)

    setIsSearch(i => !i)
  }
  const dataMenu = [
    {
      icon: <IconImage stroke={light.black3} />,
      text: t(LanguageType.fileChat),
      onPress: () => navigation.navigate('WarehouseScreen', {id: roomId}),
    },
    {
      icon: <IconSearch />,
      text: t(LanguageType.searchChat),
      onPress: onToggleSearch,
    },
    {
      icon: iconNoti,
      text: textNoti,
      onPress: onToggleNotification,
    },
    {
      icon: <IconTrash stroke={light.black_01} />,
      text: t(LanguageType.removeChat),
      onPress: onToggleConfirmRemove,
    },
  ]

  const noLoadEarlier = dataListMess?.data?.data !== undefined ? dataListMess?.data?.data?.length < 20 : true

  const onBack = () => {
    navigation.goBack()
  }
  const header = () => (
    <AppBlock
      background="white"
      pt={top + (AppConstant.IS_IOS ? 0 : 10)}
      pl={AppConstant.APP_ALIGNMENT_DEFAULT}
      pb={8}
      row
      center
      space="between"
      style={styles.header}>
      <AppBlock row center>
        <TouchableOpacity onPress={onBack} style={styles.buttonBack}>
          <IconBack />
        </TouchableOpacity>
        <AppBlock row center ml={8}>
          <TouchableOpacity>
            <AppImage
              source={DataUtils.getImageUrl(data?.data?.receiver?.avatar)}
              // source={Images.supporter}
              height={48}
              width={48}
              radius={48}
              style={{borderWidth: appSize(0.1)}}
            />
          </TouchableOpacity>
          <AppBlock ml={12} space="between">
            <AppText style={styles.seen} numberOfLines={1} size={16}>
              {data?.data?.receiver?.full_name}
            </AppText>
            <AppBlock row center mt={4}>
              <AppText size={10} color={light.black_04} ml={4}>
                {t(LanguageType.ReadyAdvise)}
              </AppText>
            </AppBlock>
          </AppBlock>
        </AppBlock>
      </AppBlock>
      <AppBlock row>
        <TouchableOpacity style={styles.ph10} onPress={callToSupport}>
          <IconCallActive />
        </TouchableOpacity>
        <Menu>
          <MenuTrigger style={styles.ph10}>
            <Icon3Dot width={18} style={styles.transform} />
          </MenuTrigger>
          <MenuOptions optionsContainerStyle={{width: appSize(250), borderRadius: appSize(10)}}>
            {dataMenu.map((item, index) => (
              <AppBlock key={index}>
                <MenuOption onSelect={item.onPress}>
                  <AppBlock style={styles.buttonMenu}>
                    {item.icon}
                    <AppText ml={8} size={12} color={light.black_01}>
                      {item.text}
                    </AppText>
                  </AppBlock>
                </MenuOption>
              </AppBlock>
            ))}
          </MenuOptions>
        </Menu>
      </AppBlock>
      <ModalConfirm isVisible={isShowModal} onClose={onToggleConfirmRemove} onConfirm={onRemove}>
        <AppText mt={18} center bold size={15} ph={16}>
          {t(LanguageType.YouSureWantDeleteChat)}
        </AppText>
      </ModalConfirm>
    </AppBlock>
  )
  const emptyChat = () => <SayHello containerStyle={{transform: [{scaleY: -1}]}} />
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderSendButton = (props: any) => (
    <Send {...props} containerStyle={styles.center}>
      <IconSendChat style={{marginRight: AppConstant.APP_ALIGNMENT_DEFAULT}} />
    </Send>
  )
  const loadMoreMessages = () => {
    if (!noLoadEarlier && !isLoadingListMess) {
      setPage(i => i + 1)
    }
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleScroll = (event: any) => {
    const offsetY = event.nativeEvent.contentOffset.y
    if (offsetY === 100) {
      loadMoreMessages() // Tải thêm tin nhắn khi kéo lên đầu danh sách
    }
  }
  const onSend = (mess: giftChatType[]) => {
    const valueEmit1vs1 = {
      sender: userInfo.id,
      receiver: 2,
      chat_room_id: roomId,
      content: mess[0].text,
      // image_url: frontImage,
    }
    // Gửi tin nhắn 1vs1  lên server

    try {
      sendMessage(valueEmit1vs1)
    } catch (error) {
      console.log(error)
    } finally {
      // setFrontImage('')
    }
  }
  const uploadFrontImage = async (res: ImageOrVideo) => {
    const imageUrl = await createImageUrl(res).then(_res => _res?.data?.url)
    setFrontImage(imageUrl)
  }
  const uploadVideo = async (res: ImageOrVideo) => {
    const videoUrl = await createVideo(res).then(_res => _res?.data?.url)
    setFrontImage(videoUrl)
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const uploadFile = async (res: any) => {
    const fileUrl = await createFileUrl(res).then(_res => _res?.data)
    // const tmp = {url: fileUrl, name: res.name, type: res.type, size: res.size}

    setFile([fileUrl])
  }
  const onUpPhoto = () => {
    ImageUtils.getImageGallery({
      callback: res => {
        if (!Array.isArray(res)) {
          uploadFrontImage(res).then()
        }
      },
      options: {
        cropping: true,
        multiple: false,
        mediaType: 'photo',
      },
    })
  }

  const onUpVideo = () => {
    ImageUtils.getImageGallery({
      callback(videoRes: ImageOrVideo[] | ImageOrVideo) {
        if (!Array.isArray(videoRes) && 'duration' in videoRes) {
          uploadVideo(videoRes).then()
        }
      },
      options: {
        multiple: false,
        mediaType: 'video',
      },
    })
  }
  const onUpFile = async () => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const results: any = await DocumentPicker.pickSingle({
        type: [
          DocumentPicker.types.pdf,
          DocumentPicker.types.doc,
          DocumentPicker.types.docx,
          DocumentPicker.types.xls,
          DocumentPicker.types.plainText,
          DocumentPicker.types.ppt,
          DocumentPicker.types.pptx,
        ],
      })
      uploadFile(results).then()
    } catch (err) {
      if (!DocumentPicker.isCancel(err)) {
        showFlashMessageError('unknown error: ' + JSON.stringify(err))
        throw err
      }
    }
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderMessageVideo = (a: any) => {
    const onShowVideo = () => navigation.navigate('VideoMessage', {link: a.currentMessage.video})
    return (
      <TouchableOpacity onPress={onShowVideo}>
        <AppImage
          source={DataUtils.getImageUrl(
            'https://media.istockphoto.com/id/472605657/video/play-button-blue.jpg?s=640x640&k=20&c=JCyZi7XOAEwiGmpM5tTZshDwLIQidiHnCQX5wIYHnc0=',
          )}
          height={200}
          width={200}
        />
      </TouchableOpacity>
    )
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderMessageFile = (a: any) => {
    const link = DataUtils.getImageUrl(a.currentMessage.file.url).uri

    const onOpenLink = async () => {
      Linking.canOpenURL(link)
        .then(supported => {
          if (supported) {
            console.log('cos the mow ; ', link)

            Linking.openURL(link)
          } else {
            console.log('khong the mow ; ', link)

            showFlashMessageError(`Không thể mở liên kết: ${link}`)
          }
        })
        .catch(error => {
          console.error(error)
        })
    }
    const isMe = a.currentMessage.user._id === userInfo.id

    return (
      <TouchableOpacity onPress={onOpenLink} style={styles.buttonFile}>
        <AppBlock width={60} height={60} center middle background={light.black_05} radius={60} mr={12}>
          <IconDownLoad />
        </AppBlock>
        <AppBlock>
          <AppText numberOfLines={1} color={isMe ? light.white : light.black_01}>
            {a.currentMessage.file.name || 'Tên file'}
          </AppText>
          <AppBlock row center>
            <AppText color={isMe ? light.white : light.black_01}>
              {DataUtils.formatFileSize(a.currentMessage.file.size)} -{' '}
            </AppText>
            <AppText numberOfLines={1} color={isMe ? light.white : light.black_01}>
              {DataUtils.getCharacterAfterSlash(a.currentMessage.file.file_type) || 'Loại file'}
            </AppText>
          </AppBlock>
          <AppText mt={6} color={isMe ? light.white : light.primary} bold>
            {t(LanguageType.DownToSee)}
          </AppText>
        </AppBlock>
      </TouchableOpacity>
    )
  }
  // const renderBubble = props => (
  //   <Bubble
  //     {...props}
  //     wrapperStyle={{
  //       right: {
  //         backgroundColor: light.bgcMess, // Đặt nền của tin nhắn thành trong suốt
  //       },
  //     }}
  //   />
  // )
  // const renderMessageText = props => <AppText black>{props.currentMessage.text}</AppText>
  // const renderTime = props => <AppText style={styles.timeText}>{props.currentMessage.createdAt}</AppText>
  const callToSupport = () => {
    Linking.openURL('tel://1900105951').then()
  }

  // Xử lý kết nối Socket khi vào màn hình
  useEffect(() => {
    setShouldConnectSocket(true)
    return () => {
      setShouldConnectSocket(false)
    }
  }, [])
  useEffect(() => {
    if (frontImage) {
      const valueEmit1vs1 = {
        sender: userInfo.id,
        receiver: 2,
        chat_room_id: roomId,
        image_url: frontImage,
      }
      try {
        sendMessage(valueEmit1vs1)
      } catch (error) {
        console.log(error)
      } finally {
        setFrontImage('')
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frontImage])
  useEffect(() => {
    if (file) {
      const valueEmit1vs1 = {
        sender: userInfo.id,
        receiver: 2,
        chat_room_id: roomId,
        document_file: file,
      }
      try {
        sendMessage(valueEmit1vs1)
      } catch (error) {
        console.log(error)
      } finally {
        setFile(undefined)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [file])
  useEffect(() => {
    if (message) {
      setMessages(previousMessages => GiftedChat.append(previousMessages, message))
    }
  }, [message])
  useEffect(() => {
    if (data?.data?.is_notification_on_sender) {
      setTurnOnNotification(data?.data?.is_notification_on_sender === 1)
    }
  }, [data?.data?.is_notification_on_sender])
  useEffect(() => {
    const mSetTimeout = setTimeout(() => {
      if (!search || search === '') {
        setSearchName('')
      } else {
        setSearchName(search)
        setPage(1)
      }
    }, 800)
    return () => {
      clearTimeout(mSetTimeout)
    }
  }, [search])
  useEffect(() => {
    if (dataListMess && dataListMess?.data && dataListMess?.data?.data) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const tmp: giftChatType[] = dataListMess?.data?.data?.map((i: any) => {
        const message2: giftChatType = {
          _id: i.id,
          text: i.content,
          createdAt: i.created_date,
          user: {
            _id: i.user?.id || 1,
            name: i.user?.full_name || '',
          },
        }

        if (i.image_url && !DataUtils.checkMp4(i.image_url)) {
          message2.image = DataUtils.getImageUrl(i.image_url).uri
        } else if (i.image_url && DataUtils.checkMp4(i.image_url)) {
          message2.video = DataUtils.getImageUrl(i.image_url).uri
        }
        if (i?.document_file && i?.document_file[0]) {
          message2.audio = 'true'
          //to do chỗ này cần sửa lại do api chỉ trả về link
          message2.file = i?.document_file[0]
        }

        return message2
      })
      if (page === 1) {
        setMessages(tmp)
      } else {
        setMessages(prevMessages => [...prevMessages, ...tmp])
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataListMess?.data?.data, isSuccess, isError, isRefetching])

  if (!dataListMess?.data?.data && dataListMess?.data?.data?.length === 0) {
    if (isError) {
      return (
        <TouchableOpacity onPress={() => refetchListMess()}>
          <ErrorAnimation />
        </TouchableOpacity>
      )
    }
  }

  return (
    <AppBlock flex background="white">
      {isSearch ? (
        <HeaderSearch onToggleSearch={onToggleSearch} setSearch={setSearch} search={search} top={top} />
      ) : (
        header()
      )}
      <AppBlock flex middle>
        <GiftedChat
          renderChatEmpty={emptyChat}
          loadEarlier={!noLoadEarlier} // Hiển thị nút tải thêm
          onLoadEarlier={loadMoreMessages} // Xử lý sự kiện khi người dùng bấm vào nút tải thêm
          onScroll={handleScroll} // Xử lý sự kiện kéo lên đầu danh sách
          infiniteScroll={true}
          placeholder={t(LanguageType.mess2) as string}
          messages={messages}
          onSend={onSend}
          user={{
            _id: userInfo.id,
          }}
          textInputStyle={{
            paddingTop: appSize(8),
          }}
          renderActions={() => (
            <AppBlock pt={appSize(5)}>
              <FirstType button1={onUpPhoto} button2={onUpVideo} button3={developing} button4={onUpFile} />
            </AppBlock>
          )}
          renderSend={renderSendButton}
          renderMessageVideo={renderMessageVideo}
          renderMessageAudio={renderMessageFile}
          bottomOffset={AppConstant.IS_IOS ? appSize(25) : 0}
          time
          renderAvatar={() => (
            <AppImage
              source={DataUtils.getImageUrl(data?.data?.receiver?.avatar)}
              width={32}
              height={32}
              radius={32}
              style={styles.mr9}
            />
          )}
          // isTyping
          alwaysShowSend
        />
        {AppConstant.IS_IOS ? <AppBlock height={25} /> : null}
      </AppBlock>

      <HandleLoading isVisible={loading} />
    </AppBlock>
  )
}
export default ChatScreen
const HeaderSearch = ({
  onToggleSearch,
  setSearch,
  search,
  top,
}: {
  onToggleSearch: () => void
  setSearch: Dispatch<SetStateAction<string | null>>
  search: string | null
  top: number
}) => (
  <AppBlock
    background="white"
    pt={top + (AppConstant.IS_IOS ? 0 : 10)}
    ph={AppConstant.APP_ALIGNMENT_DEFAULT}
    pb={8}
    row
    center
    space="between"
    style={styles.header}>
    {/* <TouchableOpacity onPress={onToggleSearch} style={styles.buttonBack}>
        <IconBack />
      </TouchableOpacity> */}
    <AppInputSearch containerStyle={{width: appSize(341)}} onChangeText={setSearch} value={search} />
    <TouchableOpacity style={styles.styleClose} onPress={onToggleSearch}>
      <AppText primary size={14} weight="500">
        Đóng
      </AppText>
    </TouchableOpacity>
  </AppBlock>
)
const styles = StyleSheet.create({
  buttonFile: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: appSize(12),
    paddingTop: appSize(10),
  },
  styleClose: {
    paddingVertical: appSize(12),
    paddingHorizontal: appSize(7),
  },
  mr9: {
    marginRight: appSize(9),
  },
  ph10: {
    paddingHorizontal: appSize(AppConstant.APP_ALIGNMENT_DEFAULT),
  },
  buttonMenu: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: appSize(12),
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: light.black6,
  },
  buttonBack: {
    width: appSize(24),
    height: appSize(48),
    justifyContent: 'center',
  },
  transform: {
    transform: [{rotate: '90deg'}],
  },

  seen: {
    maxWidth: appSize(170),
    color: '#1D1D1D',
  },
  center: {
    justifyContent: 'center',
  },
})
