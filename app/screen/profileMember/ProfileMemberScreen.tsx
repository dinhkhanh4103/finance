import React, {ReactNode} from 'react'
import {ScrollView, StyleSheet, TouchableOpacity} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {StackScreenProps} from '@react-navigation/stack'

import {ParamsRootNav} from 'app/navigation/params'
import IconAddImage from 'assets/icon/IconAddImage'
import IconBack from 'assets/icon/IconBack'
import IconDoB from 'assets/icon/IconDoB'
import IconEdit from 'assets/icon/IconEdit'
import IconEditImage from 'assets/icon/IconEditImage'
import IconGender from 'assets/icon/IconGender'
import IconLocationAddress from 'assets/icon/IconLocationAddress'
import IconMail from 'assets/icon/IconMail'
import IconPhone from 'assets/icon/IconPhone'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppImage from '@smileTech/elements/AppImage'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import {useSelector} from 'react-redux'
import {RootState} from 'app/redux/store'
import DataUtils from '@smileTech/utils/DataUtils'
import moment from 'moment'
import {useGetInfo} from 'app/api/auth/auth'

const ProfileMemberScreen = (props: StackScreenProps<ParamsRootNav, 'ProfileMemberScreen'>) => {
  const id = props.route.params.id
  const {top} = useSafeAreaInsets()
  const {t} = useTranslation()
  const {userInfo} = useSelector((state: RootState) => state.userInfoSlice)
  const {data} = useGetInfo(id)
  const editable = userInfo?.id === id

  return (
    <AppBlock>
      <TouchableOpacity style={[styles.button, {top: top}]} onPress={props.navigation.goBack}>
        <IconBack width={24} />
      </TouchableOpacity>
      <AppBlock>
        {editable ? (
          <TouchableOpacity>
            <AppImage
              style={styles.coverImage}
              height={200}
              source={DataUtils.getImageUrl(data?.data?.avatar)}
            />
            <AppBlock style={styles.addCoverWrapper}>
              <IconEditImage width={16} />
            </AppBlock>
          </TouchableOpacity>
        ) : (
          <AppImage
            style={styles.coverImage}
            height={200}
            source={DataUtils.getImageUrl(data?.data?.avatar)}
          />
        )}
        <AppBlock height={40} />

        <AppBlock style={styles.nameWrapper}>
          <TouchableOpacity style={styles.avatarButton}>
            <AppImage
              source={DataUtils.getImageUrl(data?.data?.avatar)}
              width={100}
              height={100}
              radius={100}
            />
            {editable && (
              <AppBlock style={styles.addAvatarWrapper}>
                <IconAddImage width={12} />
              </AppBlock>
            )}
          </TouchableOpacity>
          <AppBlock ml={12}>
            <AppText size={20} weight={'600'} numberOfLines={1} style={styles.name}>
              {data?.data?.full_name}
            </AppText>
          </AppBlock>
        </AppBlock>
      </AppBlock>
      <ScrollView style={styles.list}>
        <SectionText title={t(LanguageType.Introduce) as string} />
        <Item
          title={t(LanguageType.Birthday) as string}
          info={moment(data?.data?.dob).format('DD/MM/YYYY')}
          icon={<IconDoB width={24} />}
        />
        <Item
          title={t(LanguageType.Gender) as string}
          info={DataUtils.showGender(data?.data?.gender)}
          icon={<IconGender width={24} />}
        />
        <SectionText title={t(LanguageType.ContactInfo) as string} />
        <Item
          title={t(LanguageType.PermanentAddress) as string}
          info={DataUtils.getAddress(data?.data?.address_detail_1)}
          icon={<IconLocationAddress width={24} />}
        />
        <Item
          title={t(LanguageType.CurrentAddress) as string}
          info={DataUtils.getAddress(data?.data?.address_detail_2)}
          icon={<IconLocationAddress width={24} />}
        />
        <Item
          title={'Email'}
          info={data?.data?.email}
          icon={<IconMail width={24} stroke={light.black_01} />}
        />
        <Item
          title={t(LanguageType.phoneNumber) as string}
          info={data?.data?.phone}
          icon={<IconPhone width={24} fill={light.black_01} />}
        />
        {/* {editable ? (
          <AppBlock>
            <SectionText title={t(LanguageType.PersonalDocumentInformation) as string} />
            <Item
              title={t(LanguageType.DocumentType) as string}
              info={DataUtils.showCCCD(data?.data?.type_certificate_identify)}
              icon={<IconDocumentIds width={24} />}
            />
            <Item
              title={t(LanguageType.NumberDocumentId) as string}
              info={'000098000071'}
              icon={<IconDocumentIds width={24} />}
            />
            <Item
              title={t(LanguageType.LicenseDate) as string}
              info={'28/06/2021'}
              icon={<IconMail width={24} stroke={light.black_01} />}
            />
          </AppBlock>
        ) : null} */}
      </ScrollView>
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
  info: string | undefined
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

export default ProfileMemberScreen
