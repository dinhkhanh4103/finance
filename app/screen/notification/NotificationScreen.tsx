import {FlatList, StyleSheet, TouchableOpacity} from 'react-native'
import React, {useEffect, useRef, useState} from 'react'
import AppBlock, {keyExtractor} from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import EmptyNotification from 'app/component/animation/EmptyNotification'
import AppHeader from 'app/component/header/AppHeader'
import {useTranslation} from 'react-i18next'
import IconReadAll from 'assets/icon/IconReadAll'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import {developing} from 'app/component/alert/alertDeveloping'
import IconFilter from 'assets/icon/IconFilter'
import Shimmer from 'react-native-shimmer-kit'
import {useDispatch, useSelector} from 'react-redux'
import {getListNotification, useReadAll} from 'app/api/notification/listNotification'
import {setCurrentPageNoti, setTotalUnRead} from 'app/redux/listNotificationSlice'
import {RootState} from 'app/redux/store'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'
import {enumNotification, enumStatusNotification} from 'app/type'
import ModalFilterNotification from 'app/component/modal/ModalFilterNotification'
import IconNotiPay from 'assets/icon/IconNotiPay'
import IconNotiRemind from 'assets/icon/IconNotiRemid'
import IconNotiLoan from 'assets/icon/IconNotiLoan'
import DataUtils from '@smileTech/utils/DataUtils'
import light from '@smileTech/theme/light'
import HandleLoading from 'app/component/modal/HandleLoading'
import AppButton from '@smileTech/elements/AppButton'
import ModalDetailNotification from 'app/component/modal/ModalDetailNotification'
import {MotiView} from 'moti'
import {DatumNotification} from 'app/api/notification/listNotification.type'
import {StackScreenProps} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'

const NotificationScreen = ({navigation}: StackScreenProps<ParamsRootNav, 'NotificationScreen'>) => {
  const {t} = useTranslation()
  const dispatch = useDispatch()
  const {mutate, isLoading: isLoadingReadAll} = useReadAll()
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState<enumNotification[] | undefined>([])
  const [isVisible, setIsVisible] = useState(false)
  const [detailNotification, setDetailNotification] = useState()
  const [isShowDetail, setIsShowDetail] = useState(false)
  const noLoadMore = useRef(false)

  const {list, currentPage, totalPages} = useSelector((state: RootState) => state.listNotificationSlice)

  if (currentPage === totalPages) {
    noLoadMore.current = true
  }
  const onDefault = () => {
    if (currentPage !== 1) {
      dispatch(setCurrentPageNoti(1))
    }
    dispatch(getListNotification(AppConstant.LIST_SIZE, 1, status))
  }
  const onRefresh = () => {
    setStatus(undefined)
    setIsLoading(true)
    try {
      onDefault()
    } catch (error) {
      showFlashMessageError()
    } finally {
      setTimeout(() => {
        setIsLoading(false)
      }, 1000)
    }
  }
  const onReadAll = () => {
    mutate(
      {id: 5},
      {
        onSuccess(succ) {
          if (DataUtils.successfully(succ)) {
            showFlashMessageSuccess(succ)
            dispatch(setTotalUnRead(0))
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
  const onFilter = () => {
    setIsVisible(i => !i)
  }
  const onSetting = () => {
    developing()
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const showDetail = (i?: any) => {
    i && setDetailNotification(i)
    setIsShowDetail(a => !a)
  }
  const renderRight = (
    <AppBlock row center>
      <TouchableOpacity style={styles.pd8} onPress={onReadAll}>
        <IconReadAll />
      </TouchableOpacity>
      <TouchableOpacity style={styles.pd8} onPress={onFilter}>
        <IconFilter />
      </TouchableOpacity>
      {/* <TouchableOpacity style={styles.pd8} onPress={onSetting}>
        <IconSetting />
      </TouchableOpacity> */}
    </AppBlock>
  )
  const ListEmptyComponent = (
    <AppBlock center middle flex>
      <EmptyNotification />
      <AppText size={18} weight="600">
        {t(LanguageType.emptyNotification)}
      </AppText>
      <AppText black mt={8}>
        {t(LanguageType.updateSv)}
      </AppText>
    </AppBlock>
  )
  const ListFooterComponent =
    currentPage === totalPages || list?.length === 0 ? null : (
      <AppBlock width={351} height={appSize(70)} ph={24} middle style={styles.footerContainer}>
        <Shimmer width={appSize(279)} height={appSize(18)} />
        <Shimmer width={appSize(179)} height={appSize(18)} customStyle={{marginTop: appSize(5)}} />
      </AppBlock>
    )

  const handleNextPage = () => {
    if (currentPage !== totalPages) {
      dispatch(setCurrentPageNoti(currentPage + 1))
      dispatch(getListNotification(AppConstant.LIST_SIZE, currentPage + 1, status))
    }
  }

  const renderNotificationItem = ({item, index}: {item: DatumNotification; index: number}) => {
    const is_read = item.is_read === enumStatusNotification.Read
    const getIcon = () => {
      switch (item.type) {
        case enumNotification.STATUS_LOAN:
          return <IconNotiLoan />

        case enumNotification.NEW_DEVICE:
          return <IconNotiRemind />

        case enumNotification.REMIND:
          return <IconNotiRemind opacity={0.6} />

        default:
          return <IconNotiPay opacity={0.6} />
      }
    }
    const getTitle = () => {
      switch (item.type) {
        case enumNotification.NEW_DEVICE:
          return (
            <AppText
              numberOfLines={1}
              maxWidth={290}
              size={14}
              mb={10}
              bold
              color={is_read ? light.black_05 : light.black_01}>
              {/* {item.name} */}
              {t(LanguageType.warningLogin)}
            </AppText>
          )
        case enumNotification.CHAT:
          return (
            <AppText
              numberOfLines={1}
              maxWidth={290}
              size={14}
              mb={10}
              bold
              color={is_read ? light.black_05 : light.black_01}>
              {/* {item.name} */}
              {t(LanguageType.Message)}
            </AppText>
          )
        case enumNotification.CREATE_LOAN:
          return (
            <AppText
              numberOfLines={1}
              maxWidth={290}
              size={14}
              mb={10}
              bold
              color={is_read ? light.black_05 : light.black_01}>
              {/* {item.name} */}
              {t(LanguageType.Loan)}
            </AppText>
          )
        case enumNotification.REMIND:
          return (
            <AppText
              numberOfLines={1}
              maxWidth={290}
              size={14}
              mb={10}
              bold
              color={is_read ? light.black_05 : light.black_01}>
              {/* {item.name} */}
              {t(LanguageType.remind)}
            </AppText>
          )

        case enumNotification.STATUS_LOAN:
          return (
            <AppText
              numberOfLines={1}
              maxWidth={290}
              size={14}
              mb={10}
              bold
              color={is_read ? light.black_05 : light.black_01}>
              {/* {item.name} */}
              {t(LanguageType.borrowCapital)}
            </AppText>
          )

        default:
          return (
            <AppText
              numberOfLines={1}
              maxWidth={290}
              size={14}
              mb={10}
              bold
              color={is_read ? light.black_05 : light.black_01}>
              {/* {item.name} */}
              {t(LanguageType.Transactions)}
            </AppText>
          )
      }
    }
    return (
      <MotiView
        from={{opacity: 0, translateY: 0}}
        animate={{opacity: 1, translateY: 0}}
        transition={{delay: 120 + index * 90}}>
        <AppButton width={404} default style={styles.buttonNotification} onPress={() => showDetail(item)}>
          {getIcon()}
          <AppBlock ml={8}>
            <AppBlock row space="between" width={364}>
              {getTitle()}

              <AppText size={10} color={is_read ? light.black_05 : light.black_01}>
                {DataUtils.getTimeAgo(item?.created_date)}
              </AppText>
            </AppBlock>
            <AppBlock row space="between" center>
              <AppText maxWidth={350} weight="500" color={is_read ? light.black_05 : light.black_01}>
                {item.name}
              </AppText>
              {item.is_read === 0 && (
                <AppBlock width={12} height={12} background={light.red_01} radius={12} />
              )}
            </AppBlock>
            {/* <AppBlock row mt={12}>
              <TouchableOpacity style={is_read ? styles.subButtonRead : styles.subButton}>
                <AppText weight="500" color={is_read ? light.black_04 : light.white}>
                  {t(LanguageType.pay)}
                </AppText>
              </TouchableOpacity>
            </AppBlock> */}
          </AppBlock>
        </AppButton>
      </MotiView>
    )
  }
  useEffect(() => {
    onDefault()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status])
  return (
    <AppBlock flex background="white">
      <AppHeader title={t(LanguageType.notification)} renderRight={renderRight} />
      <FlatList
        showsVerticalScrollIndicator={false}
        onRefresh={onRefresh}
        refreshing={isLoading}
        keyExtractor={keyExtractor}
        // data={[1, 2, 3]}
        data={list}
        renderItem={renderNotificationItem}
        contentContainerStyle={styles.contentStyle}
        ListEmptyComponent={ListEmptyComponent}
        onEndReached={handleNextPage}
        onEndReachedThreshold={0.2}
        ListFooterComponent={ListFooterComponent}
      />
      {isVisible && (
        <ModalFilterNotification
          isVisible={isVisible}
          onClose={onFilter}
          status={status}
          setStatus={setStatus}
        />
      )}
      {isLoadingReadAll && <HandleLoading isVisible={isLoadingReadAll} />}
      {isShowDetail && detailNotification ? (
        <ModalDetailNotification isVisible={isShowDetail} onClose={showDetail} data={detailNotification} />
      ) : null}
    </AppBlock>
  )
}

export default NotificationScreen

const styles = StyleSheet.create({
  buttonNotification: {
    paddingVertical: appSize(16),
    // paddingHorizontal: appSize(AppConstant.APP_ALIGNMENT_DEFAULT),
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    borderBottomWidth: appSize(1),
    borderBottomColor: light.inputBorder,
    borderRadius: 0,
  },
  // subButton: {
  //   paddingVertical: appSize(10),
  //   paddingHorizontal: appSize(16),
  //   backgroundColor: light.primary,
  //   borderRadius: appSize(12),
  // },
  // subButtonRead: {
  //   paddingVertical: appSize(10),
  //   paddingHorizontal: appSize(16),
  //   backgroundColor: light.black6,
  //   borderRadius: appSize(12),
  // },
  pd8: {
    padding: appSize(8),
  },
  contentStyle: {
    flexGrow: 1,
    paddingHorizontal: AppConstant.APP_ALIGNMENT_DEFAULT,
    paddingBottom: appSize(100),
  },
  footerContainer: {
    borderBottomColor: '#C8C8C8',
    borderBottomWidth: appSize(1),
  },
})
