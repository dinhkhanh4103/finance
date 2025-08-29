import React, { useRef, useState } from 'react'
import { Linking, ScrollView, StyleSheet, TouchableOpacity } from 'react-native'
import { useTranslation } from 'react-i18next'

import AppHeader from 'app/component/header/AppHeader'

import AppBlock from '@smileTech/elements/AppBlock'

import { LanguageType } from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import AppAddressComponent, { AddressType } from 'app/component/addressInput/AppAddressComponent'
import AppConstant, { appSize } from '@smileTech/config/AppConstant'
import AppText from '@smileTech/elements/AppText'
import { Dropdown } from 'react-native-element-dropdown'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import IconQuestionCircle from 'assets/icon/IconQuestionCircle'
import AppImage from '@smileTech/elements/AppImage'
import IconEmptyImage from 'assets/icon/IconEmptyImage'
import ExpandButton from './components/ExpandButton'
import moment from 'moment'
import DataUtils from '@smileTech/utils/DataUtils'
import { enumCCCD, enumIs_authenticated } from 'app/type'
import ImageUtils from '@smileTech/utils/ImageUtils'
import { ImageOrVideo } from 'react-native-image-crop-picker'
import { createImageUrl } from '@smileTech/utils/MediaHandle'
import IconArrowDown from 'assets/icon/IconArrowDown'
import { AppProcessingButton } from '@smileTech/elements/AppButton'
import ModalSubmit from 'app/component/modal/ModalSubmit'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import ModalDatePicker from 'app/component/modal/ModalDatePicker'
import IconCalendar from 'assets/icon/IconCalender'
import { RootState } from 'app/redux/store'
import { useDispatch, useSelector } from 'react-redux'
import ModalMoreInfo from 'app/component/modal/ModalMoreInfo'
import { useAuthenticateAccount, useUpdateUser } from 'app/api/auth/auth'
import { showFlashMessageError } from '@smileTech/helpers/messageHelper'
import { paramRegisterType, paramsAuthenticateAccount } from 'app/api/auth/auth.type'
import { setUpdateUser } from 'app/redux/userInfoSlice'
import { useActionSheet } from '@expo/react-native-action-sheet'

const VerifyInfoScreen = () => {
  const { showActionSheetWithOptions } = useActionSheet()
  const [change, setIsChange] = useState(false)
  const [changeUser, setIschangeUser] = useState(false)
  const dispatch = useDispatch()
  const { userInfo } = useSelector((state: RootState) => state.userInfoSlice)
  const { bottom } = useSafeAreaInsets()
  const { t } = useTranslation()
  const [permanentAddress, setPermanentAddress] = useState<AddressType>()
  const [currentAddress, setCurrentAddress] = useState<AddressType>()
  const [selectedBirthday, setSelectedBirthday] = useState<Date>(userInfo.dob)
  const _permanentAddress = useRef({
    city: {
      id: userInfo.address_detail_1?.city?.id || 0,
      name: userInfo.address_detail_1?.city?.name?.toString() || '',
    },
    district: {
      id: userInfo.address_detail_1?.district?.id || 0,
      name: userInfo.address_detail_1?.district?.name?.toString() || '',
    },
    ward: {
      id: userInfo.address_detail_1?.ward?.id || 0,
      name: userInfo.address_detail_1?.ward?.name?.toString() || '',
    },
    detail: userInfo.address_detail_1?.detail || '',
    unit: userInfo.address_detail_1?.unit || '',
  })
  const _currentAddress = useRef({
    city: {
      id: userInfo.address_detail_2?.city?.id ?? 0,
      name: userInfo.address_detail_2?.city?.name.toString() ?? '',
    },
    district: {
      id: userInfo.address_detail_2?.district?.id ?? 0,
      name: userInfo.address_detail_2?.district?.name.toString() ?? '',
    },
    ward: {
      id: userInfo.address_detail_2?.ward?.id ?? 0,
      name: userInfo.address_detail_2?.ward?.name.toString() ?? '',
    },
    detail: userInfo.address_detail_2?.detail ?? '',
    unit: userInfo.address_detail_2?.unit ?? '',
  });

  const [isPermanentError, setIsPermanentError] = useState(false)
  const [isCurrentError, setIsCurrentError] = useState(false)

  const [showSubmitModal, setShowSubmitModal] = useState(false)
  const [showFrontInfoModal, setShowFrontInfoModal] = useState(false)
  const [showBackInfoModal, setShowBackInfoModal] = useState(false)
  const [showFooter, setShowFooter] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [isFocusWard, setIsFocusWard] = useState(false)
  const [documentType, setDocumentType] = useState(userInfo?.type_certificate_identify)
  const [idNumber, setIdNumber] = useState(userInfo.certificate_identify ?? '')
  const [phone, setIsPhone] = useState(userInfo.phone)
  const [issuedBy, setIssuedBy] = useState(userInfo.issued_by ?? '')
  const { mutate: UpdateAuthen } = useAuthenticateAccount()
  const { mutate: UpdateUser } = useUpdateUser()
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
    // if (!DataUtils.containsOnlyDigits(idNumber)) {
    //   setErrorNumberId(t(LanguageType.EnterNumberOnly))
    // } else if (
    //   documentType === enumCCCD.CMTND.toString() &&
    //   idNumber.length !== 9 &&
    //   idNumber.length !== 12
    // ) {
    //   setErrorNumberId(t(LanguageType.validateCMND))
    // } else if (documentType === enumCCCD.CCCD.toString() && idNumber.length !== 12) {
    //   setErrorNumberId(t(LanguageType.validateCCCD))
    // } else {
    //   setErrorNumberId('')
    // }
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
  const [isVisiblePickTimeBirthday, setIsVisiblePickTimeBirthday] = useState(false)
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
    setIsChange(true)
  }

  const [frontImage, setFrontImage] = useState(userInfo.front_photo ?? '')
  const selectImageFront = () => {
    const options = [t(LanguageType.TakeAPhoto), t(LanguageType.ChooseFromLibrary), t(LanguageType.cancel)]
    const cancelButtonIndex = options.length - 1
    const destructiveButtonIndex = 2
    showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex,
        destructiveButtonIndex,
      },
      selectedIndex => {
        switch (selectedIndex) {
          case 1:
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
            break
          case 0:
            ImageUtils.getImageCamera({
              callback: res => {
                if (!Array.isArray(res)) {
                  uploadFrontImage(res).then()
                }
              },
              cropping: true,
            })
        }
      },
    )
  }

  const uploadFrontImage = async (res: ImageOrVideo) => {
    const imageUrl = await createImageUrl(res).then(_res => _res?.data?.url)
    setFrontImage(imageUrl)
    setIsChange(true)
  }

  const [backImage, setBackImage] = useState(userInfo.back_side_photo ?? '')
  const selectImageBack = () => {
    const options = ['Chụp ảnh từ camera', t(LanguageType.ChooseFromLibrary), t(LanguageType.cancel)]
    const cancelButtonIndex = options.length - 1
    const destructiveButtonIndex = 2
    showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex,
        destructiveButtonIndex,
      },
      selectedIndex => {
        switch (selectedIndex) {
          case 1:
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
            break
          case 0:
            ImageUtils.getImageCamera({
              callback: res => {
                if (!Array.isArray(res)) {
                  uploadBackImage(res).then()
                }
              },
              cropping: true,
            })
        }
      },
    )
  }

  const uploadBackImage = async (res: ImageOrVideo) => {
    const imageUrl = await createImageUrl(res).then(_res => _res?.data?.url)
    setBackImage(imageUrl)
    setIsChange(true)
  }
  const onOpenPickTime = () => {
    setIsVisiblePickTimeBirthday(true)
  }
  const onClosePickTime = () => {
    setIsVisiblePickTimeBirthday(false)
  }
  const updateAuthenUser = () => {
    const params: paramsAuthenticateAccount = {
      id: userInfo.id,
      type_certificate_identify: documentType,
      date_range: moment(selectedLicenseDay).format('YYYY-MM-DD'),
      front_photo: frontImage,
      back_side_photo: backImage,
      issued_by: issuedBy,
      address_detail_1: _permanentAddress.current,
      address_detail_2: _currentAddress.current,
    }

    UpdateAuthen(params, {
      onSuccess(_res) {
        if (DataUtils.successfully(_res)) {
          // showMessageSuccess(_res)
          dispatch(
            setUpdateUser({
              ...userInfo,
              ...params,
              is_authenticated: enumIs_authenticated.waiting_confirmation,
              showModalVerify: false,
            }),
          )
        } else {
          showFlashMessageError(_res)
        }
      },
      onError(err) {
        showFlashMessageError(err)
      },
    })
  }
  const updateUser = () => {
    const params: paramRegisterType = {
      phone: phone,
      dob: selectedBirthday,
      id: userInfo.id,
    }
    UpdateUser(params, {
      onSuccess(_res) {
        if (DataUtils.successfully(_res)) {
          // showMessageSuccess(_res)
          dispatch(
            setUpdateUser({
              ...userInfo,
              ...params,
            }),
          )
        } else {
          showFlashMessageError(_res)
        }
      },
      onError(err) {
        showFlashMessageError(err)
      },
    })
  }
  const handledUpdateAll = () => {
    if (!change && !changeUser) {
      return;
    }
    if (change && !changeUser) {
      // Chỉ cập nhật thông tin chứng thực
      updateAuthenUser();
    } else if (!change && changeUser) {
      // Chỉ cập nhật thông tin người dùng
      updateUser();
    } else {
      // Cập nhật cả thông tin người dùng và chứng thực
      updateUser();
      updateAuthenUser();
    }

    // if (!change) {
    //   updateUser
    // } else if (!changeUser) {
    //   updateAuthenUser
    // } else {
    //   updateUser
    //   updateAuthenUser
    // }
  }
  return (
    <AppBlock style={styles.container}>
      <AppHeader title={t(LanguageType.VerifyPersonalInformation) as string} />
      <ScrollView style={{ flex: 1, paddingHorizontal: appSize(10) }}>
        <KeyboardAwareScrollView
          keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollView}
          keyboardShouldPersistTaps="handled">
          <AppTextInput
            label={t(LanguageType.phoneNumber as never) as string}
            labelStyle={styles.label}
            inputStyle={isFocusNumberId ? styles.inputFocus : styles.input}
            inputTextStyle={styles.inputTextStyle}
            onFocus={onFocusNumberId}
            onBlur={onBlurNumberId}
            value={phone ?? userInfo.phone}
            onChangeText={text => (setIsPhone(text), setIschangeUser(true))}
            placeholder={t(LanguageType.phoneNumber)}
            // errorMessage={errorNumberId}
            keyboardType={'number-pad'}
          />
          <TouchableOpacity onPress={onOpenPickTime}>
            <AppTextInput
              onPressIn={onOpenPickTime}
              editable={false}
              label={t(LanguageType.Birthday) as string}
              value={
                moment(selectedBirthday).format('DD/MM/YYYY') ?? moment(userInfo.dob).format('DD/MM/YYYY')
              }
              placeholder={t(LanguageType.Birthday) as string}
              labelStyle={styles.labelStyle}
              containerStyle={styles.containerStyle}
              inputStyle={styles.inputNoFocus}
              disabledStyle={{ backgroundColor: light.white }}
              leftIcon={<IconCalendar style={{ marginRight: appSize(10) }} stroke={light.black_04} />}
              rightIcon={<IconArrowDown fill={undefined} />}
              onPressRightIcon={onOpenPickTime}
            />
          </TouchableOpacity>

          <AppAddressComponent
            dataUser={userInfo.address_detail_1}
            text={t(LanguageType.PermanentAddress as never) as string}
            dataAddress={_permanentAddress}
            onAddressChange={data => (setPermanentAddress(data), setIsChange(true))}
            onError={err => setIsPermanentError(err)}
          />
          <AppAddressComponent
            dataUser={userInfo.address_detail_2}
            dataAddress={_currentAddress}
            onAddressChange={data => (setCurrentAddress(data), setIsChange(true))}
            onError={err => setIsCurrentError(err)}
          />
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
            value={documentType?.toString() ?? ''}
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
            onChangeText={text => (setIdNumber(text), setIsChange(true))}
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
      </ScrollView>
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
        disabled={!change && !changeUser}
      />

      <ModalSubmit
        isVisible={showSubmitModal}
        onClose={toggleSubmitModal}
        title={t(LanguageType.ConfirmParams as never) as string}
        onSubmit={handledUpdateAll}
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
      {isVisiblePickTimeBirthday && (
        <ModalDatePicker
          display="calendar"
          selectedDate={selectedBirthday}
          setSelectedDate={setSelectedBirthday}
          isVisible={isVisiblePickTimeBirthday}
          closeModalDatePicker={onClosePickTime}
          maximumDate={new Date()}
        />
      )}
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
    </AppBlock>
  )
}
const FrontInfo = () => {
  const { t } = useTranslation()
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
  const { t } = useTranslation()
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
    backgroundColor: light.white,
  },
  scrollView: {
    flexGrow: 1,
  },
  selectedTextStyle: {
    fontSize: 14,
    color: 'rgba(0,0,0,0.8)',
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
  submitText: {
    fontWeight: '600',
  },
  containerStyle: { marginVertical: appSize(10) },
  labelStyle: {
    fontSize: 14,
    color: light.textLabel,
  },
  inputNoFocus: {
    backgroundColor: light.white,
    borderRadius: appSize(12),
    height: appSize(56),
    borderWidth: appSize(1),
    borderColor: light.borderInput,
  },
  flexEnd: {
    alignItems: 'flex-end',
  },
})

export default VerifyInfoScreen
