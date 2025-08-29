import React, {useState} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import {useTranslation} from 'react-i18next'

import moment from 'moment'
import {MotiView} from 'moti'

import ApiUrl from 'app/api/ApiUrl'
import {useCancelOrder} from 'app/api/product/product'
import {ResponseLoanHistory} from 'app/api/loan/loan.type'
import ModalConfirm from 'app/component/modal/ModalConfirm'
import ModalOrderDetail from 'app/component/modal/ModalOrderDetail'
import HistoryOrderItem from 'app/screen/historyScreen/components/HistoryOrder.Item'

import {get} from '@smileTech/api/AppNetworking'
import {APIResponseType, PagingResponse} from '@smileTech/api/type'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppInfinite from '@smileTech/elements/api/AppInfinite'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'
import {LanguageType} from '@smileTech/languages/locales/type'
import DataUtils from '@smileTech/utils/DataUtils'

const HistoryOrderTab = () => {
  const {t} = useTranslation()
  const [showDetail, setShowDetail] = useState(false)
  const [showCancelModal, setShowCancelModal] = useState(false)
  const [selectedItemId, setSelectedItemId] = useState(0)
  const [refetch, setRefetch] = useState<number>()

  const {mutate: cancelOrder} = useCancelOrder()

  const renderItem = ({item, index}: {item: ResponseLoanHistory; index: number}) => (
    <MotiView
      from={{opacity: 0, translateY: 50}}
      animate={{opacity: 1, translateY: 0}}
      transition={{delay: 50 + index * 50}}>
      <TouchableOpacity onPress={() => openDetailModal(item.id)}>
        <HistoryOrderItem item={item} />
      </TouchableOpacity>
    </MotiView>
  )

  const openDetailModal = (id: number) => {
    setShowDetail(true)
    setSelectedItemId(id)
  }

  const closeDetailModal = () => setShowDetail(false)

  const toggleCancelModal = () => setShowCancelModal(prevState => !prevState)

  const onShowCancelModal = () => {
    closeDetailModal()

    setTimeout(() => {
      toggleCancelModal()
    }, 1000)
  }

  const onCancel = () => {
    cancelOrder(selectedItemId, {
      onSuccess(res) {
        if (DataUtils.successfully(res)) {
          showFlashMessageSuccess(res)
          setRefetch(moment().unix())
        } else {
          showFlashMessageError(res)
        }
      },
      onError(err) {
        showFlashMessageError(err)
      },
    })
  }

  return (
    <AppBlock style={styles.container} ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
      <AppInfinite
        renderItem={renderItem}
        queryKey={['history_loan', refetch]}
        fetchFunction={({pageParam = 1}): Promise<APIResponseType<PagingResponse<ResponseLoanHistory>>> =>
          get({
            url: `${ApiUrl.host}${ApiUrl.getHistoryOrder}?page_size=${AppConstant.LIST_SIZE}&page_index=${pageParam}`,
          })
        }
      />
      {selectedItemId ? (
        <ModalOrderDetail
          isVisible={showDetail}
          onClose={closeDetailModal}
          id={selectedItemId}
          onCancel={onShowCancelModal}
        />
      ) : null}

      <ModalConfirm isVisible={showCancelModal} onClose={toggleCancelModal} onConfirm={onCancel}>
        <AppBlock center padding={[16, 16, 0, 16]}>
          <AppText size={14} center>
            {t(LanguageType.ConfirmCancelOrder)}
          </AppText>
        </AppBlock>
      </ModalConfirm>
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: appSize(16),
  },
})

export default HistoryOrderTab
