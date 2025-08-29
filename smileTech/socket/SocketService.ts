import DataLocal from '@smileTech/data/DataLocal'
import DataUtils from '@smileTech/utils/DataUtils'
import ApiUrl from 'app/api/ApiUrl'
import {giftChatType} from 'app/type'
import {useEffect, useRef, useState} from 'react'
import io, {Socket} from 'socket.io-client'

const SOCKET_URL = ApiUrl.host
const RECONNECT_INTERVAL = 5000 // Thời gian tái kết nối (5 giây)

const useSocketService = (shouldConnect: boolean) => {
  const [socket, setSocket] = useState<Socket | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [message, setMessages] = useState<giftChatType[]>([])
  const reconnectTimeoutRef = useRef<number | null>(null)
  const newSocket = io(SOCKET_URL)
  const onMess1 = () => {
    newSocket.on('send-message', resMess => {
      console.log('socket trả về: ', resMess)

      if (!resMess) {
        console.error('resMess is null or undefined.')
        return
      }

      const message: giftChatType = {
        _id: resMess.id,
        text: resMess.content,
        createdAt: resMess.created_date,
        user: {
          _id: resMess.chat_room.sender.id,
          name: resMess.chat_room.sender.name,
          avatar: resMess.chat_room.sender.avatar,
        },
      }

      if (resMess.image_url && resMess.image_url[0] && !DataUtils.checkMp4(resMess.image_url[0].url)) {
        message.image = DataUtils.getImageUrl(resMess.image_url[0].url).uri
      } else if (resMess.image_url && resMess.image_url[0] && DataUtils.checkMp4(resMess.image_url[0].url)) {
        message.video = DataUtils.getImageUrl(resMess.image_url[0].url).uri
      }

      if (resMess.document_file) {
        message.audio = 'true'
        // Gán thông tin tệp tin
        message.file = resMess.document_file[0]
      }

      const tmp = [message]

      setMessages(tmp)
      // console.log('Nhận tin nhắn mới:', message, resMess)
    })
  }

  const connect = () => {
    newSocket.on('connect', () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current)
      }
    })
    onMess1()

    // newSocket.emit('private-message', {
    //   sender: userInfo.id,
    //   receiver: 18,
    //   chat_room_id: 5,
    //   content: 'Zbvxcb',
    // })

    newSocket.on('disconnect', () => {
      if (!reconnectTimeoutRef.current) {
        reconnectTimeoutRef.current = setTimeout(() => {
          setSocket(null)
          connect()
        }, RECONNECT_INTERVAL)
      }
    })
    setSocket(newSocket)
  }

  const disconnect = () => {
    if (socket) {
      socket.disconnect()
      setSocket(null)
      setMessages([])
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current)
      }
    }
  }

  useEffect(() => {
    if (shouldConnect && !socket) {
      connect()
    }
    return () => {
      disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldConnect, socket])

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sendMessage = (value: any) => {
    if (socket) {
      console.log('gửi tin nhắn 1vs1', value, socket)

      socket.emit('private-message', value)
      // setMessages([
      //   {
      //     _id: Math.random(),
      //     text: value.content,
      //     createdAt: new Date(),
      //     user: {
      //       _id: userInfo.id,
      //       name: userInfo.full_name,
      //       avatar: userInfo.avatar,
      //     },

      //     image: DataUtils.getImageUrl(value.image_url).uri,
      //   },
      // ])
    }
  }

  return {message, sendMessage}
}

export default useSocketService
