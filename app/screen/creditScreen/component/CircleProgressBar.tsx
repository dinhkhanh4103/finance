import React from 'react'
import {StyleSheet} from 'react-native'
import {AnimatedCircularProgress} from 'react-native-circular-progress'
import {useTranslation} from 'react-i18next'

import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

type Props = {
  total_point?: number
  status?: string
}
const CircleProgressBar = ({total_point, status}: Props) => {
  const percent = ((total_point ?? 0) / 500) * 100
  const {t} = useTranslation()
  return (
    <AppBlock center style={styles.container}>
      <AnimatedCircularProgress
        size={272}
        width={15}
        fill={percent}
        tintColor="#FF6767"
        // onAnimationComplete={() => console.log('onAnimationComplete')}
        backgroundColor={light.white}
        backgroundWidth={20}
        arcSweepAngle={180}
        rotation={-90}
        lineCap={'round'}
        fillLineCap={'round'}
        duration={2000}
      />

      <AppBlock style={styles.pointWrapper}>
        <AppText color={light.white} size={24} weight={'600'} height={50}>
          {total_point} {t(LanguageType.point)}
        </AppText>

        <AppText color={light.white} size={18} weight={'500'}>
          {status}
        </AppText>
      </AppBlock>
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    // flex: 1
    height: 136,
  },
  pointWrapper: {
    position: 'absolute',
    bottom: 0,
    alignItems: 'center',
  },
})

export default CircleProgressBar
