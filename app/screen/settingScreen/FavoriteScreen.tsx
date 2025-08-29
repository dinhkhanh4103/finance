// import {FlatList} from 'react-native'
// import React, {useCallback, useRef, useState} from 'react'
// import AppBlock, {keyExtractor} from '@smileTech/elements/AppBlock'
// import light from '@smileTech/theme/light'
// import AppHeader from 'app/component/header/AppHeader'
// import {useTranslation} from 'react-i18next'
// import {LanguageType} from '@smileTech/languages/locales/type'
// import ItemFavoriteCar from 'app/component/itemAnimation/ItemFavoriteCar'
// const FavoriteScreen = () => {
//   const {t} = useTranslation()
//   const data = new Array(50).fill(0).map((_, index) => ({title: index, index: index}))
//   const scrollRef = useRef(null)
//   const [tasks, setTasks] = useState(data)

//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   const onDismiss = useCallback((task: any) => {
//     setTasks(x => x.filter(i => i.index !== task.index))
//   }, [])

//   // const viewableItems = useSharedValue<ViewToken[]>([])
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   const renderItem = ({item}: {item: any}) => (
//     // <ItemAnimationSmall index={index} viewableItems={viewableItems}>
//     // {/* <ItemCar Favorite /> */}
//     // {/* </ItemAnimationSmall> */}
//     <ItemFavoriteCar simultaneousHandlers={scrollRef} key={item.index} task={item} onDismiss={onDismiss} />
//   )
//   return (
//     <AppBlock flex background={light.white}>
//       <AppHeader title={t(LanguageType.Favourite)} />
//       <FlatList
//         showsVerticalScrollIndicator={false}
//         keyExtractor={keyExtractor}
//         data={tasks}
//         // onViewableItemsChanged={({viewableItems: vItems}) => {
//         //   viewableItems.value = vItems
//         // }}
//         renderItem={renderItem}
//         ListFooterComponent={<AppBlock height={100} />}
//       />
//     </AppBlock>
//   )
// }

// export default FavoriteScreen

import {StyleSheet, FlatList, TouchableOpacity} from 'react-native'
import React, {useEffect, useState} from 'react'
import Swipable from 'app/component/swipeToDetele/swipable'
import AppBlock, {keyExtractor} from '@smileTech/elements/AppBlock'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import AppHeader from 'app/component/header/AppHeader'
import {t} from 'i18next'
import ItemCar from 'app/component/itemAnimation/ItemCar'
import {useGetAllListLike} from 'app/api/product/product'
import {DatumListLike} from 'app/api/product/product.type'
import {appSize} from '@smileTech/config/AppConstant'
import {MotiView} from 'moti'
import Shimmer from 'react-native-shimmer-kit'
import ErrorAnimation from 'app/component/animation/ErrorAnimation'
import EmptyData from 'app/component/animation/EmptyData'

// const data = [
//   {
//     id: 1,
//     photo:
//       'https://media-exp1.licdn.com/dms/image/C5603AQE-vA--43mj7g/profile-displayphoto-shrink_100_100/0/1550971822403?e=1671667200&v=beta&t=8NURm7MGVCQDksTmb54il9TK_Z9Kgyeop9xG2ztqqD8',
//     title: 'Sayaka Ono',
//     time: '2m ago',
//     avatarColor: '#f51b53',
//     description: 'Hi Dux, How are you today ?',
//   },
//   {
//     id: 2,
//     title: 'Sarina Sajadi',
//     photo:
//       'https://media-exp1.licdn.com/dms/image/C5603AQEwldxEowRyOg/profile-displayphoto-shrink_100_100/0/1641499615043?e=1671667200&v=beta&t=OB43yX8WHlHmMesVW3u1n9FuCVyAYt99IPs6u0NSi6g',
//     time: '30m ago',
//     avatarColor: '#f51b53',
//     description: 'No, don’t be sorry...',
//   },
//   {
//     id: 3,
//     title: 'David Glauber',
//     photo:
//       'https://media-exp1.licdn.com/dms/image/C5603AQGo71PDTejH3A/profile-displayphoto-shrink_100_100/0/1578381122645?e=1671667200&v=beta&t=2InLWvvAB1eJElvEQeuosx-mK3BtBX7XgWwuaYryMlc',
//     time: '1h ago',
//     avatarColor: '#f51b53',
//     description: 'Thank you for the invitation',
//   },
//   {
//     id: 4,
//     title: 'Monarch Wadia',
//     photo:
//       'https://media-exp1.licdn.com/dms/image/C4D03AQGN2KmXvw6CGg/profile-displayphoto-shrink_100_100/0/1637640642044?e=1671667200&v=beta&t=YZcTC-SSGn8OCD5RWvceMMOOnWmYJqafX3tlM1kA83M',
//     time: '2d ago',
//     avatarColor: '#f51b53',
//     description: 'Ah, yes! I remember that',
//   },
//   {
//     id: 5,
//     title: 'Jack Forge',
//     photo:
//       'https://media-exp1.licdn.com/dms/image/C4E03AQFzijW3X3GD_Q/profile-displayphoto-shrink_100_100/0/1616692227562?e=1671667200&v=beta&t=Bwo-H0ovvyRqV_8PR1o3tPpvn8d_s7QHSdVfwJ_zIjA',
//     time: '2d ago',
//     avatarColor: '#f51b53',
//     description: 'Well, I’ll see you later then.',
//   },
//   {
//     id: 6,
//     title: 'Sandrine Debatty',
//     photo:
//       'https://media-exp1.licdn.com/dms/image/C5603AQE4k-eNnp4iBg/profile-displayphoto-shrink_100_100/0/1545414129146?e=1671667200&v=beta&t=a19wm36xVD-0k2QPwXu75C5-QelUTn0N7AdlWQxKc-w',
//     time: '4d ago',
//     avatarColor: '#f51b53',
//     description: 'Hi Dux, How are you today ?',
//   },
//   {
//     id: 6,
//     title: 'Mohamed Hammamy',
//     photo:
//       'https://media-exp1.licdn.com/dms/image/C4D03AQGmB-ts7Z83_A/profile-displayphoto-shrink_100_100/0/1615734277084?e=1671667200&v=beta&t=BpCAB7MKqDLIjgHMW-NmPwjGmdz58tK0eaGJoL81sGQ',
//     time: '4d ago',
//     avatarColor: '#f51b53',
//     description: 'Thanks. See you later',
//   },
// ]

export default function FavoriteScreen() {
  const [selectedIndex, setSelectedIndex] = useState(undefined)
  const {data, isLoading, isError, refetch} = useGetAllListLike()

  const [conversations, setConversations] = useState<DatumListLike[]>()

  const handleDelete = (deleteIndex, id) => {
    const filteredList = conversations?.filter(item => item.product_id !== id)
    setConversations(filteredList)
  }
  const renderItem = ({item, index}: {item: DatumListLike; index: number}) => (
    <Swipable
      key={index}
      index={index}
      id={item.product_id}
      handleDelete={handleDelete}
      setSelectedIndex={setSelectedIndex}
      selectedIndex={selectedIndex}
      totalConversation={conversations?.length}>
      {index === conversations?.length ? (
        <AppBlock width={428} height={123} background={light.white} />
      ) : (
        <ItemCar Favorite item={item.product} />
      )}
    </Swipable>
  )

  useEffect(() => {
    if (data?.data?.data) {
      setConversations(data.data.data)
    }
  }, [data?.data?.data])
  if (!data?.data?.data || data?.data?.data?.length === 0) {
    if (isLoading) {
      return (
        <MotiView
          from={{opacity: 0, translateY: 30}}
          animate={{opacity: 1, translateY: 0}}
          transition={{delay: 260}}>
          <AppBlock style={styles.itemStyle} height={111} width={404}>
            <Shimmer height={appSize(95)} width={appSize(119)} borderRadius={appSize(8)} />
            <AppBlock ml={12} middle>
              <Shimmer height={appSize(18)} width={appSize(250)} borderRadius={appSize(8)} />
              <AppBlock row mt={10} space="between">
                <Shimmer height={appSize(15)} width={appSize(100)} borderRadius={appSize(8)} />
                <Shimmer height={appSize(15)} width={appSize(100)} borderRadius={appSize(8)} />
              </AppBlock>
              <AppBlock row mb={10} mt={2} space="between">
                <Shimmer height={appSize(15)} width={appSize(100)} borderRadius={appSize(8)} />
                <Shimmer height={appSize(15)} width={appSize(100)} borderRadius={appSize(8)} />
              </AppBlock>
              <Shimmer height={appSize(18)} width={appSize(250)} borderRadius={appSize(8)} />
            </AppBlock>
          </AppBlock>
        </MotiView>
      )
    } else if (isError) {
      return (
        <TouchableOpacity onPress={() => refetch()}>
          <ErrorAnimation />
        </TouchableOpacity>
      )
    }
    return (
      <AppBlock flex background={light.white}>
        <AppHeader title={t(LanguageType.Favourite)} />
        <EmptyData />
      </AppBlock>
    )
  }
  const data2: DatumListLike[] = conversations ? [...conversations, {} as DatumListLike] : []
  return (
    <AppBlock flex background={light.white}>
      <AppHeader title={t(LanguageType.Favourite)} />
      <FlatList
        showsVerticalScrollIndicator={false}
        keyExtractor={keyExtractor}
        data={data2}
        renderItem={renderItem}
        ListFooterComponent={<AppBlock height={100} />}
        ListEmptyComponent={<EmptyData />}
      />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  itemStyle: {
    backgroundColor: light.white,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    borderRadius: appSize(12),
    borderWidth: appSize(1),
    borderColor: light.black6,
    paddingHorizontal: appSize(8),
    alignSelf: 'center',
    marginTop: appSize(12),
  },
})
