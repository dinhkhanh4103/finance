import React, {useState} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import {useTranslation} from 'react-i18next'

import moment from 'moment'
import {MotiView} from 'moti'

import ApiUrl from 'app/api/ApiUrl'
import {useCancelLoan} from 'app/api/loan/loan'
import {ResponseLoanHistory} from 'app/api/loan/loan.type'
import ModalConfirm from 'app/component/modal/ModalConfirm'
import ModalFilterHistoryLoan from 'app/component/modal/ModalFilterHistoryLoan'
import ModalLoanDetail from 'app/component/modal/ModalLoanDetail'
import HistoryLoanItem from 'app/screen/historyScreen/components/HistoryLoan.Item'
import IconFilter from 'assets/icon/IconFilter'

import {get} from '@smileTech/api/AppNetworking'
import {APIResponseType, PagingResponse} from '@smileTech/api/type'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppInfinite from '@smileTech/elements/api/AppInfinite'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DataUtils, {filterObject} from '@smileTech/utils/DataUtils'

export type QueryHistoryLoan = {
  time_loan?: string
  loan_amount?: string
  status?: string
}

const HistoryLoanTab = () => {
  const {t} = useTranslation()
  const [showDetail, setShowDetail] = useState(false)
  const [showCancelModal, setShowCancelModal] = useState(false)
  const [showFilterModal, setShowFilterModal] = useState(false)
  const [selectedItemId, setSelectedItemId] = useState(0)
  const [refetch, setRefetch] = useState<number>()
  // const [timeExpires, setTimeExpires] = useState('')
  const [paramsPrev, setParamsPrev] = useState<QueryHistoryLoan>({})

  const params: QueryHistoryLoan = {
    ...{
      // time_expires: timeExpires,
    },
    ...paramsPrev,
  }

  const {mutate: cancelLoan} = useCancelLoan()

  const renderItem = ({item, index}: {item: ResponseLoanHistory; index: number}) => (
    <MotiView
      from={{opacity: 0, translateY: 50}}
      animate={{opacity: 1, translateY: 0}}
      transition={{delay: 50 + index * 50}}>
      <TouchableOpacity onPress={() => openDetailModal(item.id)}>
        <HistoryLoanItem item={item} />
      </TouchableOpacity>
    </MotiView>
  )

  const toggleFilterModal = () => setShowFilterModal(prevState => !prevState)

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
    cancelLoan(selectedItemId, {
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

  // const selectTimeExpires = (time: string) => {
  //   setTimeExpires(timeExpires === time ? '' : time)
  // }

  return (
    <AppBlock style={styles.container} ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
      <AppBlock row center space={'between'}>
        <AppText size={15} weight={'500'} mb={8}>
          {t(LanguageType.RecentTransactions)}
        </AppText>
        <AppBlock row center>
          {/*<FilterButton*/}
          {/*  title={`1 ${t(LanguageType.Weeks)}`}*/}
          {/*  selected={timeExpires === 'one_week'}*/}
          {/*  onPress={() => selectTimeExpires('one_week')}*/}
          {/*/>*/}
          {/*<FilterButton*/}
          {/*  title={`1 ${t(LanguageType.Month)}`}*/}
          {/*  selected={timeExpires === 'one_month'}*/}
          {/*  onPress={() => selectTimeExpires('one_month')}*/}
          {/*/>*/}
          {/*<FilterButton*/}
          {/*  title={`3 ${t(LanguageType.Month)}`}*/}
          {/*  selected={timeExpires === 'three_month'}*/}
          {/*  onPress={() => selectTimeExpires('three_month')}*/}
          {/*/>*/}
        </AppBlock>
        <TouchableOpacity onPress={toggleFilterModal}>
          <AppBlock padding={12}>
            <IconFilter stroke={light.primary_3} />
          </AppBlock>
        </TouchableOpacity>
      </AppBlock>

      <AppInfinite
        renderItem={renderItem}
        queryKey={['history_loan', refetch, params]}
        fetchFunction={({pageParam = 1}): Promise<APIResponseType<PagingResponse<ResponseLoanHistory>>> =>
          get({
            url: `${ApiUrl.host}${ApiUrl.historyLoans}?page_size=${AppConstant.LIST_SIZE}&page_index=${pageParam}`,
            params: filterObject(params),
          })
        }
      />
      {selectedItemId ? (
        <ModalLoanDetail
          isVisible={showDetail}
          onClose={closeDetailModal}
          id={selectedItemId}
          onCancel={onShowCancelModal}
        />
      ) : null}

      <ModalConfirm isVisible={showCancelModal} onClose={toggleCancelModal} onConfirm={onCancel}>
        <AppBlock center padding={[16, 16, 0, 16]}>
          <AppText size={14} center>
            {t(LanguageType.ConfirmCancelLoan)}
          </AppText>
        </AppBlock>
      </ModalConfirm>

      <ModalFilterHistoryLoan
        isVisible={showFilterModal}
        onClose={toggleFilterModal}
        setParamsPrev={setParamsPrev}
      />
    </AppBlock>
  )
}

// type FilterButtonProps = {
//   title: string
//   onPress?: () => void
//   selected?: boolean
// }
//
// const FilterButton = ({title, onPress, selected}: FilterButtonProps) => (
//   <TouchableOpacity onPress={onPress}>
//     <AppBlock
//       padding={[8, 16]}
//       mr={12}
//       background={'#E6EEFF'}
//       radius={32}
//       style={selected ? styles.selectedButton : {}}>
//       <AppText color={light.primary_3} size={15}>
//         {title}
//       </AppText>
//     </AppBlock>
//   </TouchableOpacity>
// )

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: appSize(16),
  },
  // selectedButton: {
  //   borderWidth: 1,
  //   borderColor: light.primary_3,
  // },
})

export default HistoryLoanTab
