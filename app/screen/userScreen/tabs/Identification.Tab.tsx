import React, {useState} from 'react'
import {Linking, StyleSheet, TouchableOpacity} from 'react-native'
import {Dropdown} from 'react-native-element-dropdown'
import {ImageOrVideo} from 'react-native-image-crop-picker'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {RouteProp} from '@react-navigation/native'
import {StackScreenProps} from '@react-navigation/stack'

import moment from 'moment/moment'

import ModalDatePicker from 'app/component/modal/ModalDatePicker'
import ModalMoreInfo from 'app/component/modal/ModalMoreInfo'
import ModalSubmit from 'app/component/modal/ModalSubmit'
import {ParamsRootNav} from 'app/navigation/params'
import ExpandButton from 'app/screen/userScreen/components/ExpandButton'
import {enumCCCD} from 'app/type'
import IconArrowDown from 'assets/icon/IconArrowDown'
import IconEmptyImage from 'assets/icon/IconEmptyImage'
import IconQuestionCircle from 'assets/icon/IconQuestionCircle'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import AppImage from '@smileTech/elements/AppImage'
import AppText from '@smileTech/elements/AppText'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'
import ImageUtils from '@smileTech/utils/ImageUtils'
import {createImageUrl} from '@smileTech/utils/MediaHandle'

const IdentificationTab = (
  props: StackScreenProps<ParamsRootNav> & {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    route: RouteProp<any> & {
      onTabChange: (i: number, data?: object | null) => void
    }
  },
) => {
  const {bottom} = useSafeAreaInsets()
  const {t} = useTranslation()

  const [showSubmitModal, setShowSubmitModal] = useState(false)
  const [showFrontInfoModal, setShowFrontInfoModal] = useState(false)
  const [showBackInfoModal, setShowBackInfoModal] = useState(false)
  const [showFooter, setShowFooter] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [isFocusWard, setIsFocusWard] = useState(false)
  const [documentType, setDocumentType] = useState()
  const [idNumber, setIdNumber] = useState('')
  const [issuedBy, setIssuedBy] = useState('')

  const [errorNumberId, setErrorNumberId] = useState('')

  const dataCCCD = [
    {
      label: 'Căn Cước Công dân',
      value: enumCCCD.CCCD.toString(),
    },
    {
      label: 'Chứng Minh Nhân Dân',
      value: enumCCCD.CMTND.toString(),
    },
  ]
  const toggleSubmitModal = () => {
    setProcessing(true)
    setTimeout(() => {
      setProcessing(false)
      setShowSubmitModal(prevState => !prevState)
    }, 500)
  }

  const toggleFrontInfoModal = () => {
    setShowFrontInfoModal(prevState => !prevState)
  }
  const toggleBackInfoModal = () => {
    setShowBackInfoModal(prevState => !prevState)
  }

  const [isFocusNumberId, setIsFocusNumberId] = useState(false)
  const onFocusNumberId = () => {
    setShowFooter(false)
    setIsFocusNumberId(true)
    setErrorNumberId('')
  }

  const onBlurNumberId = () => {
    setShowFooter(true)
    setIsFocusNumberId(false)
    if (!DataUtils.containsOnlyDigits(idNumber)) {
      setErrorNumberId(t(LanguageType.EnterNumberOnly))
    } else if (
      documentType === enumCCCD.CMTND.toString() &&
      idNumber.length !== 9 &&
      idNumber.length !== 12
    ) {
      setErrorNumberId(t(LanguageType.validateCMND))
    } else if (documentType === enumCCCD.CCCD.toString() && idNumber.length !== 12) {
      setErrorNumberId(t(LanguageType.validateCCCD))
    } else {
      setErrorNumberId('')
    }
  }

  const [isFocusIssuedBy, setIsFocusIssuedBy] = useState(false)
  const [errorIssuedBy, setErrorIssuedBy] = useState('')
  const onFocusIssuedBy = () => {
    setShowFooter(false)
    setIsFocusIssuedBy(true)
    setErrorIssuedBy('')
  }

  const onBlurIssuedBy = () => {
    setShowFooter(true)
    setIsFocusIssuedBy(false)
    setErrorIssuedBy(DataUtils.validateAddress(issuedBy) ? '' : t(LanguageType.validateAddress))
  }

  const [isVisiblePickTime, setIsVisiblePickTime] = useState(false)
  const [selectedLicenseDay, setSelectedLicenseDay] = useState<Date>(new Date())

  const onTogglePickTime = () => {
    setIsVisiblePickTime(!isVisiblePickTime)
  }

  const onFocusWard = () => {
    setIsFocusWard(!isFocusWard)
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onChange = (item: any) => {
    setDocumentType(item.value)
    setIdNumber('')
    setErrorNumberId('')
  }

  const [frontImage, setFrontImage] = useState('')
  const selectImageFront = () => {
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

  const uploadFrontImage = async (res: ImageOrVideo) => {
    const imageUrl = await createImageUrl(res).then(_res => _res?.data?.url)
    setFrontImage(imageUrl)
  }

  const [backImage, setBackImage] = useState('')
  const selectImageBack = () => {
    ImageUtils.getImageGallery({
      callback: res => {
        if (!Array.isArray(res)) {
          uploadBackImage(res).then()
        }
      },
      options: {
        cropping: true,
        multiple: false,
        mediaType: 'photo',
      },
    })
  }

  const uploadBackImage = async (res: ImageOrVideo) => {
    const imageUrl = await createImageUrl(res).then(_res => _res?.data?.url)
    setBackImage(imageUrl)
  }

  const disabled =
    !idNumber || !frontImage || !backImage || !issuedBy || !documentType || !!errorNumberId || !!errorIssuedBy
  const onSubmit = () => {
    props.route.onTabChange(2, {
      type_certificate_identify: Number(documentType),
      certificate_identify: idNumber,
      issued_by: issuedBy,
      date_range: moment(selectedLicenseDay).format('YYYY-MM-DD'),
      front_photo: frontImage,
      back_side_photo: backImage,
    })
  }
  return (
    <AppBlock style={styles.container}>
      <AppBlock flex>
        <AppText size={20} weight={'600'} color={light.primary_1} mb={8}>
          2/2
        </AppText>
        <AppText size={20} weight={'600'} color={light.primary_1} mb={8}>
          {t(LanguageType.PersonalDocumentInformation as never) as string}
        </AppText>

        <KeyboardAwareScrollView
          keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          {/* <ExpandButton
            label={t(LanguageType.DocumentType as never) as string}
            placeholder={t(LanguageType.SelectDocumentType as never) as string}
          /> */}
          <AppText size={16} color={light.primary_4}>
            {t(LanguageType.DocumentType)}
          </AppText>
          <Dropdown
            onFocus={onFocusWard}
            onBlur={onFocusWard}
            style={isFocusWard ? styles.dropdownFocus : styles.dropdown}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={dataCCCD}
            // search
            // maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder={t('SelectDocumentType') as string}
            searchPlaceholder={t('search') as string}
            value={documentType}
            onChange={onChange}
            renderRightIcon={() => <IconArrowDown width={24} />}
          />
          <AppTextInput
            label={t(LanguageType.NumberDocumentId as never) as string}
            labelStyle={styles.label}
            inputStyle={isFocusNumberId ? styles.inputFocus : styles.input}
            inputTextStyle={styles.inputTextStyle}
            onFocus={onFocusNumberId}
            onBlur={onBlurNumberId}
            value={idNumber}
            onChangeText={setIdNumber}
            placeholder={t(LanguageType.InputNumberDocumentId)}
            errorMessage={errorNumberId}
            keyboardType={'number-pad'}
          />

          <AppBlock row mt={14}>
            <AppText size={16} color={light.primary_4} mr={12}>
              {t(LanguageType.FrontPhoto as never)}
            </AppText>
            <TouchableOpacity onPress={toggleFrontInfoModal}>
              <IconQuestionCircle width={24} />
            </TouchableOpacity>
          </AppBlock>
          <AppBlock mt={8}>
            <TouchableOpacity onPress={selectImageFront}>
              {frontImage ? (
                <AppImage source={DataUtils.getImageUrl(frontImage)} width={80} height={80} radius={12} />
              ) : (
                <IconEmptyImage width={80} />
              )}
            </TouchableOpacity>
          </AppBlock>

          <AppBlock row mt={14}>
            <AppText size={16} color={light.primary_4} mr={12}>
              {t(LanguageType.BackPhoto as never)}
            </AppText>
            <TouchableOpacity onPress={toggleBackInfoModal}>
              <IconQuestionCircle width={24} />
            </TouchableOpacity>
          </AppBlock>
          <AppBlock mv={8}>
            <TouchableOpacity onPress={selectImageBack}>
              {backImage ? (
                <AppImage source={DataUtils.getImageUrl(backImage)} width={80} height={80} radius={12} />
              ) : (
                <IconEmptyImage width={80} />
              )}
            </TouchableOpacity>
          </AppBlock>

          <ExpandButton
            label={t(LanguageType.LicenseDate as never) as string}
            placeholder={t(LanguageType.SelectDay as never) as string}
            value={moment(selectedLicenseDay).format('DD/MM/YYYY')}
            onPress={onTogglePickTime}
          />
          <AppTextInput
            label={t(LanguageType.IssuedBy as never) as string}
            labelStyle={styles.label}
            inputStyle={isFocusIssuedBy ? styles.inputFocus : styles.input}
            inputTextStyle={styles.inputTextStyle}
            onFocus={onFocusIssuedBy}
            onBlur={onBlurIssuedBy}
            placeholder={t(LanguageType.InputAgency as never) as string}
            value={issuedBy}
            onChangeText={setIssuedBy}
            errorMessage={errorIssuedBy}
          />
        </KeyboardAwareScrollView>
      </AppBlock>

      <AppProcessingButton
        mt={30}
        processing={processing}
        primary
        width={404}
        text={t(LanguageType.confirm as never) as string}
        textStyle={styles.submitText}
        height={44}
        onPress={toggleSubmitModal}
        mb={AppConstant.BOTTOM + bottom}
        disabled={disabled}
      />

      <ModalSubmit
        isVisible={showSubmitModal}
        onClose={toggleSubmitModal}
        title={t(LanguageType.ConfirmParams as never) as string}
        onSubmit={onSubmit}
      />
      <ModalMoreInfo
        isVisible={showFrontInfoModal}
        onClose={toggleFrontInfoModal}
        title={t(LanguageType.FrontPhoto as never) as string}
        renderBody={<FrontInfo />}
      />
      <ModalMoreInfo
        isVisible={showBackInfoModal}
        onClose={toggleBackInfoModal}
        title={t(LanguageType.BackPhoto as never) as string}
        renderBody={<BackInfo />}
      />
      {isVisiblePickTime && (
        <ModalDatePicker
          selectedDate={selectedLicenseDay}
          setSelectedDate={setSelectedLicenseDay}
          isVisible={isVisiblePickTime}
          closeModalDatePicker={onTogglePickTime}
          maximumDate={new Date()}
        />
      )}
    </AppBlock>
  )
}

const FrontInfo = () => {
  const {t} = useTranslation()
  const onCall = () => {
    Linking.openURL('tel://1900105951').then()
  }
  return (
    <AppBlock mt={16} mb={24}>
      <AppText color={light.black_02}>{t(LanguageType.FrontPhotoInfo)}</AppText>
      <AppBlock row center style={styles.flexEnd}>
        <AppText color={light.black_02} mt={12}>
          {t(LanguageType.phoneHelp as never)}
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

const BackInfo = () => {
  const {t} = useTranslation()
  const onCall = () => {
    Linking.openURL('tel://1900105951').then()
  }
  return (
    <AppBlock mt={16} mb={24}>
      <AppText color={light.black_02}>{t(LanguageType.BackPhotoInfo)}</AppText>
      <AppBlock row center style={styles.flexEnd}>
        <AppText color={light.black_02} mt={12}>
          {t(LanguageType.phoneHelp as never)}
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
    paddingVertical: 0,
    paddingHorizontal: appSize(AppConstant.APP_ALIGNMENT_DEFAULT),
  },
  selectedTextStyle: {
    fontSize: 14,
    color: 'rgba(0,0,0,0.8)',
  },
  submitText: {
    fontWeight: '600',
  },
  input: {
    borderRadius: appSize(12),
    borderColor: light.black_06,
  },
  inputFocus: {
    borderRadius: appSize(12),
    borderColor: light.primary_3,
  },
  label: {
    fontSize: 16,
    color: light.primary_4,
  },
  dropdown: {
    height: appSize(48),
    backgroundColor: 'white',
    borderRadius: appSize(12),
    padding: appSize(16),
    borderWidth: appSize(1),
    borderColor: '#C2C2C2',
    marginTop: appSize(8),
    marginBottom: appSize(8),
  },
  dropdownFocus: {
    height: appSize(48),
    backgroundColor: 'white',
    borderRadius: appSize(12),
    padding: appSize(16),
    borderWidth: appSize(1),
    borderColor: '#3883C9',
    marginTop: appSize(8),
    marginBottom: appSize(8),
  },
  placeholderStyle: {
    fontSize: 14,
    color: '#A3A3A3',
  },
  iconStyle: {
    width: appSize(20),
    height: appSize(20),
  },
  inputSearchStyle: {
    height: appSize(40),
    fontSize: 12,
    paddingVertical: 0,
  },
  inputTextStyle: {
    fontSize: 14,
  },
  flexEnd: {
    alignItems: 'flex-end',
  },
})

export default IdentificationTab
