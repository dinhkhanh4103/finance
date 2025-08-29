import React, {ReactNode} from 'react'
import {useActionSheet} from '@expo/react-native-action-sheet'
import {ScrollView, StyleSheet, TouchableOpacity} from 'react-native'
import {ImageOrVideo} from 'react-native-image-crop-picker'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {useDispatch, useSelector} from 'react-redux'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp, StackScreenProps} from '@react-navigation/stack'

import moment from 'moment'

import {useUpdateUser} from 'app/api/auth/auth'
import {ParamsRootNav} from 'app/navigation/params'
import {RootState} from 'app/redux/store'
import {setUpdateUser} from 'app/redux/userInfoSlice'
import IconAddImage from 'assets/icon/IconAddImage'
import IconBack from 'assets/icon/IconBack'
import IconDoB from 'assets/icon/IconDoB'
import IconDocumentIds from 'assets/icon/IconDocumentIds'
import IconEdit from 'assets/icon/IconEdit'
import IconEditImage from 'assets/icon/IconEditImage'
import IconGender from 'assets/icon/IconGender'
import IconLocationAddress from 'assets/icon/IconLocationAddress'
import IconMail from 'assets/icon/IconMail'
import IconPhone from 'assets/icon/IconPhone'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppButton from '@smileTech/elements/AppButton'
import AppImage from '@smileTech/elements/AppImage'
import AppText from '@smileTech/elements/AppText'
import {showFlashMessageError} from '@smileTech/helpers/messageHelper'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'
import DateUtils from '@smileTech/utils/DateUtils'
import ImageUtils from '@smileTech/utils/ImageUtils'
import {createImageUrl} from '@smileTech/utils/MediaHandle'

const UserScreen = (props: StackScreenProps<ParamsRootNav, 'UserScreen'>) => {
  const editable = true
  const {top, bottom} = useSafeAreaInsets()
  const {t} = useTranslation()
  const {userInfo} = useSelector((state: RootState) => state.userInfoSlice)
  const dispatch = useDispatch()
  const {showActionSheetWithOptions} = useActionSheet()
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()

  const {mutate: updateUser} = useUpdateUser()

  const updateUserInfo = (avatar?: string | null, cover_image?: string | null) => {
    const params = {
      ...(avatar !== null && {avatar}),
      ...(cover_image !== null && {cover_image}),
    }
    const body = {
      ...params,
      ...{id: userInfo.id},
    }
    updateUser(body, {
      onSuccess(_res) {
        if (DataUtils.successfully(_res)) {
          dispatch(setUpdateUser(params))
        } else {
          showFlashMessageError(_res)
        }
      },
      onError(err) {
        showFlashMessageError(err)
      },
    })
  }

  const selectImage = (callback: (res: ImageOrVideo) => void) => {
    ImageUtils.getImageGallery({
      callback: res => {
        if (!Array.isArray(res)) {
          // setImageFinancialProof(prevState => [...prevState, ...res])
          callback(res)
        }
      },
      options: {
        cropping: true,
        multiple: false,
        mediaType: 'photo',
      },
    })
  }

  const onPressAvatar = () => {
    const options = [
      t(LanguageType.TakeAPhoto),
      t(LanguageType.ChooseFromLibrary),
      t(LanguageType.DeleteImage),
      t(LanguageType.cancel),
    ]
    const cancelButtonIndex = options.length - 1
    const destructiveButtonIndex = 2
    const _createImageCover = async (img: ImageOrVideo | ImageOrVideo[]) => {
      const imageUrl = await createImageUrl(img).then(_res => _res?.data?.url)
      updateUserInfo(imageUrl, null)
    }
    showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex,
        destructiveButtonIndex,
      },
      selectedIndex => {
        switch (selectedIndex) {
          case 2:
            updateUserInfo('', null)
            break
          case 1:
            selectImage(async res => {
              const imageUrl = await createImageUrl(res).then(_res => _res?.data?.url)
              updateUserInfo(imageUrl, null)
            })
            break
          case 0:
            ImageUtils.getImageCamera({
              callback: _createImageCover,
              cropping: true,
            })
        }
      },
    )
  }

  const onPressCoverImage = () => {
    const options = [
      t(LanguageType.TakeAPhoto),
      t(LanguageType.ChooseFromLibrary),
      t(LanguageType.DeleteImage),
      t(LanguageType.cancel),
    ]
    const cancelButtonIndex = options.length - 1
    const destructiveButtonIndex = 2
    const _createImageCover = async (img: ImageOrVideo | ImageOrVideo[]) => {
      const imageUrl = await createImageUrl(img).then(_res => _res?.data?.url)
      updateUserInfo(null, imageUrl)
    }
    showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex,
        destructiveButtonIndex,
      },
      selectedIndex => {
        switch (selectedIndex) {
          case 2:
            updateUserInfo(null, '')
            break
          case 1:
            selectImage(async res => {
              const imageUrl = await createImageUrl(res).then(_res => _res?.data?.url)
              updateUserInfo(null, imageUrl)
            })
            break
          case 0:
            ImageUtils.getImageCamera({
              callback: _createImageCover,
              cropping: true,
            })
        }
      },
    )
  }

  const onSubmit = () => {
    navigate('VerifyInfoScreen')
  }

  return (
    <AppBlock flex>
      <TouchableOpacity style={[styles.button, {top: top}]} onPress={props.navigation.goBack}>
        <AppBlock style={styles.headerContainer}>
          <IconBack width={24} />
        </AppBlock>
      </TouchableOpacity>
      <AppBlock>
        {editable ? (
          <TouchableOpacity onPress={onPressCoverImage}>
            <AppImage
              style={styles.coverImage}
              height={200}
              source={DataUtils.getImageUrl(userInfo.cover_image)}
              resizeMode={'cover'}
            />
            <AppBlock style={styles.addCoverWrapper}>
              <IconEditImage width={16} />
            </AppBlock>
          </TouchableOpacity>
        ) : (
          <AppImage
            style={styles.coverImage}
            height={200}
            source={DataUtils.getImageUrl(userInfo.cover_image)}
            resizeMode={'cover'}
          />
        )}
        <AppBlock height={40} />

        <AppBlock style={styles.nameWrapper}>
          <TouchableOpacity style={styles.avatarButton} disabled={!editable} onPress={onPressAvatar}>
            <AppImage
              source={DataUtils.getImageUrl(userInfo.avatar)}
              width={100}
              height={100}
              radius={100}
              resizeMode={'cover'}
            />
            {editable && (
              <AppBlock style={styles.addAvatarWrapper}>
                <IconAddImage width={12} />
              </AppBlock>
            )}
          </TouchableOpacity>
          <AppBlock ml={12}>
            <AppText size={20} weight={'600'} numberOfLines={1} style={styles.name}>
              {userInfo.full_name}
            </AppText>
          </AppBlock>
        </AppBlock>
      </AppBlock>
      <ScrollView style={styles.list}>
        <SectionText title={t(LanguageType.Introduce) as string} />
        <Item
          title={t(LanguageType.Birthday) as string}
          info={moment(userInfo.dob).format('DD/MM/YYYY')}
          icon={<IconDoB width={24} />}
        />
        <Item
          title={t(LanguageType.Gender) as string}
          info={DataUtils.showGender(userInfo.gender)}
          icon={<IconGender width={24} />}
        />
        <SectionText title={t(LanguageType.ContactInfo) as string} />
        <Item
          title={t(LanguageType.PermanentAddress) as string}
          info={DataUtils.getAddress(userInfo.address_detail_1)}
          icon={<IconLocationAddress width={24} />}
        />
        <Item
          title={t(LanguageType.CurrentAddress) as string}
          info={DataUtils.getAddress(userInfo.address_detail_2)}
          icon={<IconLocationAddress width={24} />}
        />
        <Item title={'Email'} info={userInfo.email} icon={<IconMail width={24} stroke={light.black_01} />} />
        {/* <Item
          title={t(LanguageType.EmailExtra) as string}
          info={''}
          icon={<IconMail width={24} stroke={light.black_01} />}
          onPressEdit={developing}
        /> */}
        <Item
          title={t(LanguageType.phoneNumber) as string}
          info={userInfo.phone}
          icon={<IconPhone width={24} fill={light.black_01} />}
        />
        {/* <Item
          title={t(LanguageType.phoneNumberExtra) as string}
          info={'0339160077'}
          icon={<IconPhone width={24} fill={light.black_01} />}
          onPressEdit={developing}
        /> */}
        <SectionText title={t(LanguageType.PersonalDocumentInformation) as string} />
        <Item
          title={t(LanguageType.DocumentType) as string}
          info={DataUtils.showCCCD(userInfo.type_certificate_identify)}
          icon={<IconDocumentIds width={24} />}
        />
        <Item
          title={t(LanguageType.NumberDocumentId) as string}
          info={userInfo.certificate_identify}
          icon={<IconDocumentIds width={24} />}
        />
        <Item
          title={t(LanguageType.LicenseDate) as string}
          info={DateUtils.formatDate('DD/MM/YYYY', userInfo.date_range)}
          icon={<IconMail width={24} stroke={light.black_01} />}
        />
      </ScrollView>
      <AppButton
        primary
        text={t(LanguageType.Edit) as string}
        width={404}
        height={44}
        mb={AppConstant.BOTTOM + bottom || 10}
        onPress={onSubmit}
      />
    </AppBlock>
  )
}

const SectionText = ({title}: {title: string}) => (
  <AppBlock mb={12} mt={4}>
    <AppText color={light.primary_4} size={16} weight={'600'}>
      {title}
    </AppText>
  </AppBlock>
)

const Item = ({
  title,
  info,
  icon,
  onPressEdit,
}: {
  title: string
  info: string
  icon: ReactNode
  onPressEdit?: () => void
}) => (
  <AppBlock row space={'between'}>
    <AppBlock row center mb={12} flex>
      {icon}
      <AppBlock row ml={12} flex>
        <AppText color={light.black_01}>
          {title + ': '}
          <AppText color={light.black_01} weight={'600'} style={styles.flexWrap}>
            {info}
          </AppText>
        </AppText>
      </AppBlock>
    </AppBlock>

    {onPressEdit && (
      <TouchableOpacity onPress={onPressEdit}>
        <IconEdit />
      </TouchableOpacity>
    )}
  </AppBlock>
)

const styles = StyleSheet.create({
  button: {
    left: 10,
    position: 'absolute',
    zIndex: 100,
  },
  headerContainer: {
    backgroundColor: '#ffffff80',
    padding: appSize(7),
    borderRadius: appSize(10),
  },
  flexWrap: {
    flexWrap: 'wrap',
  },
  list: {
    paddingHorizontal: appSize(AppConstant.APP_ALIGNMENT_DEFAULT),
    paddingVertical: appSize(18),
  },
  nameWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  avatarButton: {
    borderWidth: 1,
    borderRadius: 100,
    borderColor: light.white,
    marginLeft: appSize(16),
    backgroundColor: light.white,
  },
  name: {
    width: AppConstant.WIDTH - 150,
  },
  addAvatarWrapper: {
    position: 'absolute',
    bottom: appSize(2),
    right: appSize(2),
    padding: appSize(4),
    backgroundColor: light.primary_2,
    borderRadius: 100,
  },
  coverImage: {
    width: AppConstant.WIDTH,
  },
  addCoverWrapper: {
    position: 'absolute',
    bottom: appSize(12),
    right: appSize(12),
    padding: appSize(4),
    backgroundColor: light.primary_2,
    borderRadius: 100,
  },
})

export default UserScreen
