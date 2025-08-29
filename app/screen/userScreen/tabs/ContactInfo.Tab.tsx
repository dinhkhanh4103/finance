import React, {useRef, useState} from 'react'
import {StyleSheet} from 'react-native'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {RouteProp} from '@react-navigation/native'
import {StackScreenProps} from '@react-navigation/stack'

import AppAddressComponent, {AddressType} from 'app/component/addressInput/AppAddressComponent'
import {ParamsRootNav} from 'app/navigation/params'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppButton from '@smileTech/elements/AppButton'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

const ContactInfoTab = (
  props: StackScreenProps<ParamsRootNav> & {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    route: RouteProp<any> & {
      onTabChange: (i: number, data?: object | null) => void
    }
  },
) => {
  const {bottom} = useSafeAreaInsets()
  const {t} = useTranslation()
  // const [email, setEmail] = useState('')
  // const [errorEmail, setErrorEmail] = useState('')
  // const [phone, setPhone] = useState('')
  // const [error, setError] = useState('')
  // const [isFocusPhone, setIsFocusPhone] = useState(false)
  // const [isFocusEmail, setIsFocusEmail] = useState(false)
  // const validPhone = t('validPhone')
  // const validEmail = t('validEmail')

  const [permanentAddress, setPermanentAddress] = useState<AddressType>()
  const [currentAddress, setCurrentAddress] = useState<AddressType>()
  const _permanentAddress = useRef({
    city: {
      id: 0,
      name: '',
    },
    district: {
      id: 0,
      name: '',
    },
    ward: {
      id: 0,
      name: '',
    },
    detail: '',
  })
  const _currentAddress = useRef({
    city: {
      id: 0,
      name: '',
    },
    district: {
      id: 0,
      name: '',
    },
    ward: {
      id: 0,
      name: '',
    },
    detail: '',
  })

  const [isPermanentError, setIsPermanentError] = useState(false)
  const [isCurrentError, setIsCurrentError] = useState(false)

  const onSubmit = () => {
    props.route.onTabChange(1, {
      address_detail_1: permanentAddress,
      address_detail_2: currentAddress,
    })
  }

  const disable =
    !permanentAddress?.ward.name ||
    !permanentAddress?.unit ||
    !currentAddress?.ward.name ||
    !currentAddress?.unit ||
    isPermanentError ||
    isCurrentError

  return (
    <AppBlock style={styles.container}>
      <AppBlock flex>
        <AppText size={20} weight={'600'} color={light.primary_1} mb={8}>
          1/2
        </AppText>
        <AppText size={20} weight={'600'} color={light.primary_1} mb={8}>
          {t(LanguageType.ContactInfo as never) as string}
        </AppText>

        <KeyboardAwareScrollView
          keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollView}
          keyboardShouldPersistTaps="handled">
          <AppAddressComponent
            text={t(LanguageType.PermanentAddress as never) as string}
            dataAddress={_permanentAddress}
            onAddressChange={data => setPermanentAddress(data)}
            onError={err => setIsPermanentError(err)}
          />
          <AppAddressComponent
            dataAddress={_currentAddress}
            onAddressChange={data => setCurrentAddress(data)}
            onError={err => setIsCurrentError(err)}
          />
          <AppBlock height={50} />
        </KeyboardAwareScrollView>
      </AppBlock>
      <AppButton
        primary
        width={404}
        text={t(LanguageType.Continue as never) as string}
        textStyle={styles.submitText}
        height={44}
        onPress={onSubmit}
        mb={AppConstant.BOTTOM + bottom}
        disabled={disable}
      />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 0,
    paddingHorizontal: appSize(AppConstant.APP_ALIGNMENT_DEFAULT),
  },
  submitText: {
    fontWeight: '600',
  },
  scrollView: {
    flexGrow: 1,
  },
})

export default ContactInfoTab
