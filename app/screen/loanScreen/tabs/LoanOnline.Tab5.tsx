import React, {useEffect, useState} from 'react'
import {FlatList, Linking, StyleSheet, TouchableOpacity} from 'react-native'
import {ImageOrVideo} from 'react-native-image-crop-picker'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {RouteProp} from '@react-navigation/native'
import {StackScreenProps} from '@react-navigation/stack'

import ModalLoanPurpose from 'app/component/modal/ModalLoanPurpose'
import ModalReceiveMoneyForm from 'app/component/modal/ModalReceiveMoneyForm'
import {ParamsRootNav} from 'app/navigation/params'
import ExpandButton from 'app/screen/userScreen/components/ExpandButton'
import IconEmptyImage from 'assets/icon/IconEmptyImage'
import IconQuestionCircle from 'assets/icon/IconQuestionCircle'

import AppConstant from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import AppImage from '@smileTech/elements/AppImage'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'
import ImageUtils from '@smileTech/utils/ImageUtils'
import {createImageUrls} from '@smileTech/utils/MediaHandle'
import ModalMoreInfo from 'app/component/modal/ModalMoreInfo'
import {ParamsCreateOrder} from 'app/api/product/product.type'

const LoanOnlineTab5 = (
  props: StackScreenProps<ParamsRootNav> & {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    route: RouteProp<any> & {
      onTabChange: (i: number, data?: object | null) => void
      money: string
      orderData: ParamsCreateOrder
    }
  },
) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const orderData = props?.route?.orderData

  const [isFocusLoanPurpose, setIsFocusLoanPurpose] = useState(false)
  const [isFocusReceiveMoney, setIsFocusReceiveMoney] = useState(false)

  const dataLoanPurpose = ['Mua xe', 'Vay tiêu dùng']
  const [loanPurposeIndex, setLoanPurposeIndex] = useState(-1)

  const [showFrontInfoModal, setShowFrontInfoModal] = useState(false)
  const toggleFrontInfoModal = () => setShowFrontInfoModal(prev => !prev)

  const openLoanPurposeModal = () => setIsFocusLoanPurpose(true)
  const closeLoanPurposeModal = (value?: number) => {
    if (typeof value === 'number' && value > -1) {
      setLoanPurposeIndex(value)
    }
    setIsFocusLoanPurpose(false)
  }

  const dataReceiveMoney = [
    {
      title: 'Online',
      description: t(LanguageType.ReceiveMoneyOnlineDetail) as string,
    },
    {
      title: t(LanguageType.Direct) as string,
      description: t(LanguageType.ReceiveMoneyDirectDetail) as string,
    },
  ]
  const [receiveMoneyIndex, setReceiveMoneyIndex] = useState(-1)

  const openReceiveMoneyModal = () => setIsFocusReceiveMoney(true)
  const closeReceiveMoneyModal = (index?: number) => {
    setIsFocusReceiveMoney(false)
    if (typeof index === 'number') {
      setReceiveMoneyIndex(index)
    }
  }

  const [imageResidenceProof, setImageResidenceProof] = useState<ImageOrVideo[]>([])

  const renderItemResidenceProof = ({item, index}: {item: ImageOrVideo; index: number}) => {
    if (index === 0) {
      return (
        <>
          {imageResidenceProof.length !== 10 ? (
            <TouchableOpacity onPress={selectImageResidence}>
              <IconEmptyImage />
            </TouchableOpacity>
          ) : null}
        </>
      )
    }
    return (
      <AppBlock mb={8} ml={8}>
        <AppImage
          source={DataUtils.getImageUrl(AppConstant.IS_IOS ? item.sourceURL : item.path)}
          width={80}
          height={80}
          radius={12}
        />
      </AppBlock>
    )
  }

  const selectImageResidence = () => {
    ImageUtils.getImageGallery({
      callback: res => {
        if (Array.isArray(res)) {
          setImageResidenceProof(prevState => [...prevState, ...res])
        }
      },
      options: {
        cropping: true,
        multiple: true,
        mediaType: 'photo',
        maxFiles: 10 - imageResidenceProof.length,
      },
    })
  }

  const [imageFinancialProof, setImageFinancialProof] = useState<ImageOrVideo[]>([])

  const renderItemFinancialProof = ({item, index}: {item: ImageOrVideo; index: number}) => {
    if (index === 0) {
      return (
        <>
          {imageFinancialProof.length !== 10 ? (
            <TouchableOpacity onPress={selectImageFinancial}>
              <IconEmptyImage />
            </TouchableOpacity>
          ) : null}
        </>
      )
    }
    return (
      <AppBlock mb={8} ml={8}>
        <AppImage
          source={DataUtils.getImageUrl(AppConstant.IS_IOS ? item.sourceURL : item.path)}
          width={80}
          height={80}
          radius={12}
        />
      </AppBlock>
    )
  }

  const selectImageFinancial = () => {
    ImageUtils.getImageGallery({
      callback: res => {
        if (Array.isArray(res)) {
          setImageFinancialProof(prevState => [...prevState, ...res])
        }
      },
      options: {
        cropping: true,
        multiple: true,
        mediaType: 'photo',
        maxFiles: 20 - imageFinancialProof.length,
      },
    })
  }

  const onSubmit = async () => {
    const imageResidenceProofUrl = await createImageUrls(imageResidenceProof).then(res =>
      res?.data?.url?.join(';'),
    )
    const imageFinancialProofUrl = await createImageUrls(imageFinancialProof).then(res =>
      res?.data?.url?.join(';'),
    )
    props.route.onTabChange(5, {
      image_proof_of_residence: imageResidenceProofUrl,
      image_financial_documents: imageFinancialProofUrl,
      form_receiving_money: receiveMoneyIndex + 1,
      loan_purpose: loanPurposeIndex + 1,
    })
  }

  const disabled =
    // imageResidenceProof.length === 0 ||
    imageFinancialProof.length === 0 || receiveMoneyIndex === -1 || loanPurposeIndex === -1

  useEffect(() => {
    if (orderData) {
      setLoanPurposeIndex(0)
    }
  }, [orderData])

  return (
    <AppBlock style={styles.container} ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
      <AppText color={light.primary_1} size={18} weight={'600'} mb={8}>
        5/6
      </AppText>
      <AppText color={light.primary_1} size={18} weight={'600'}>
        {t(LanguageType.DocumentProof as never)}
      </AppText>

      <AppBlock flex mt={18}>
        <AppBlock row center>
          <AppText size={16} mr={12}>
            {t(LanguageType.ResidenceProof as never)}
          </AppText>
          <TouchableOpacity onPress={toggleFrontInfoModal}>
            <IconQuestionCircle />
          </TouchableOpacity>
        </AppBlock>

        <AppBlock mv={8}>
          <FlatList
            data={[{} as ImageOrVideo, ...imageResidenceProof]}
            renderItem={renderItemResidenceProof}
            contentContainerStyle={styles.listImage}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
          />
        </AppBlock>

        <AppText color={light.black_04}>{`${t(LanguageType.Max as never)} 10 ${t(
          LanguageType.images as never,
        )}`}</AppText>

        <AppBlock row center mt={14}>
          <AppText size={16} mr={12}>
            {t(LanguageType.FinancialProof as never)}
          </AppText>
          <TouchableOpacity onPress={toggleFrontInfoModal}>
            <IconQuestionCircle />
          </TouchableOpacity>
        </AppBlock>

        <AppBlock mv={8}>
          <FlatList
            data={[{} as ImageOrVideo, ...imageFinancialProof]}
            renderItem={renderItemFinancialProof}
            contentContainerStyle={styles.listImage}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
          />
        </AppBlock>

        <AppText color={light.black_04} mb={10}>
          {`${t(LanguageType.Max)} 20 ${t(LanguageType.images)}`}
        </AppText>

        <ExpandButton
          label={t(LanguageType.LoanPurpose) as string}
          placeholder={t(LanguageType.SelectPurpose) as string}
          isFocus={isFocusLoanPurpose}
          onPress={openLoanPurposeModal}
          value={dataLoanPurpose[loanPurposeIndex]}
          disabled={!!orderData}
        />
        <ExpandButton
          label={t(LanguageType.ReceiveMoneyForm) as string}
          placeholder={t(LanguageType.SelectForm) as string}
          isFocus={isFocusReceiveMoney}
          onPress={openReceiveMoneyModal}
          value={receiveMoneyIndex !== -1 ? dataReceiveMoney[receiveMoneyIndex].title : ''}
        />
      </AppBlock>

      <AppProcessingButton
        width={404}
        primary
        text={t(LanguageType.Continue) as string}
        textStyle={styles.confirmText}
        mb={bottom + AppConstant.BOTTOM || 10}
        onPress={onSubmit}
        // disabled={disabled}
      />

      <ModalLoanPurpose
        isVisible={isFocusLoanPurpose}
        onClose={closeLoanPurposeModal}
        data={dataLoanPurpose}
      />

      <ModalReceiveMoneyForm
        isVisible={isFocusReceiveMoney}
        onClose={closeReceiveMoneyModal}
        data={dataReceiveMoney}
      />

      <ModalMoreInfo
        isVisible={showFrontInfoModal}
        onClose={toggleFrontInfoModal}
        title={t(LanguageType.DocumentProof)}
        renderBody={<MoreInfo />}
      />
    </AppBlock>
  )
}

const MoreInfo = () => {
  const {t} = useTranslation()
  const onCall = () => {
    Linking.openURL('tel://1900105951').then()
  }
  return (
    <AppBlock mt={16} mb={24}>
      <AppText color={light.black_02}>{t(LanguageType.DocumentProofDetail)}</AppText>
      <AppBlock row center style={styles.flexEnd}>
        <AppText color={light.black_02} mt={12}>
          {t(LanguageType.phoneHelp)}
        </AppText>
        <TouchableOpacity onPress={onCall}>
          <AppText color={light.primary_1} size={16} weight={'600'}>
            {' '}
            1900 105 951
          </AppText>
        </TouchableOpacity>
      </AppBlock>
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  confirmText: {
    fontSize: 16,
    fontWeight: '500',
  },
  listImage: {
    // alignItems: 'center',
  },
  flexEnd: {
    alignItems: 'flex-end',
  },
})

export default LoanOnlineTab5
