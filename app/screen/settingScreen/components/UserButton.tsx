import React from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import {useTranslation} from 'react-i18next'
import {useSelector} from 'react-redux'

import {RootState} from 'app/redux/store'
import {enumIs_authenticated} from 'app/type'
import IconArrowRight from 'assets/icon/IconArrowRight'

import AppBlock from '@smileTech/elements/AppBlock'
import AppImage from '@smileTech/elements/AppImage'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'

type UserButtonProps = {
  onPress: () => void
  isVerified?: boolean
}
const UserButton = ({onPress, isVerified}: UserButtonProps) => {
  const {t} = useTranslation()
  const {userInfo} = useSelector((state: RootState) => state.userInfoSlice)

  let status = ''
  switch (userInfo.is_authenticated) {
    case enumIs_authenticated.UNVALIDATE:
      status = ''
      break
    case enumIs_authenticated.waiting_confirmation:
      status = t(LanguageType.waiting_confirmation)
      break
    case enumIs_authenticated.VERIFYING:
      status = t(LanguageType.waiting_confirmation)
      break
    case enumIs_authenticated.VERIFIED:
      status = t(LanguageType.Verified)
      break
  }

  return (
    <TouchableOpacity onPress={onPress}>
      <LinearGradient colors={['#CEEDFF', '#F4FBFF']} useAngle={true} angle={90}>
        <AppBlock padding={[12, 16]} row space={'between'} center>
          <AppBlock row center flex>
            <AppBlock style={styles.avatarWrapper} mr={12}>
              <AppImage source={DataUtils.getImageUrl(userInfo.avatar)} width={48} height={48} radius={48} />
            </AppBlock>

            <AppBlock flex>
              <AppBlock pv={6}>
                <AppText
                  color={light.black_01}
                  weight={'600'}
                  size={16}
                  numberOfLines={1}
                  ellipsizeMode={'head'}>
                  {userInfo.full_name}
                </AppText>
              </AppBlock>

              {!!status && (
                <AppBlock row>
                  <AppBlock padding={[6, 12]} background={light.primary_1} radius={8}>
                    <AppText color={light.white}>{status}</AppText>
                  </AppBlock>
                  <AppBlock />
                </AppBlock>
              )}
            </AppBlock>
          </AppBlock>

          <AppBlock padding={10}>
            <IconArrowRight />
          </AppBlock>
        </AppBlock>
      </LinearGradient>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  avatarWrapper: {
    borderWidth: 2,
    borderColor: light.black_06,
    borderRadius: 100,
  },
})

export default UserButton
