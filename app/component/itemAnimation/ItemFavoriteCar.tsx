import React from 'react'
import {Dimensions, StyleSheet} from 'react-native'
import {
  PanGestureHandler,
  PanGestureHandlerGestureEvent,
  PanGestureHandlerProps,
} from 'react-native-gesture-handler'
import Animated, {
  runOnJS,
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import IconTrash from 'assets/icon/IconTrash'
import ItemCar from './ItemCar'
import {appSize} from '@smileTech/config/AppConstant'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import {useTranslation} from 'react-i18next'
import light from '@smileTech/theme/light'
interface TaskInterface {
  title: string
  index: number
}

interface ListItemProps extends Pick<PanGestureHandlerProps, 'simultaneousHandlers'> {
  task: TaskInterface
  onDismiss?: (task: TaskInterface) => void
}

const LIST_ITEM_HEIGHT = appSize(111)

const {width: SCREEN_WIDTH} = Dimensions.get('window')
const TRANSLATE_X_THRESHOLD = -SCREEN_WIDTH * 0.15

const ItemFavoriteCar: React.FC<ListItemProps> = ({task, onDismiss, simultaneousHandlers}) => {
  const translateX = useSharedValue(0)
  const itemHeight = useSharedValue(LIST_ITEM_HEIGHT)
  const marginVertical = useSharedValue(appSize(6))
  const opacity = useSharedValue(1)
  const {t} = useTranslation()
  const panGesture = useAnimatedGestureHandler<PanGestureHandlerGestureEvent>({
    onActive: event => {
      translateX.value = event.translationX
    },
    onEnd: () => {
      const shouldBeDismissed = translateX.value < TRANSLATE_X_THRESHOLD
      if (shouldBeDismissed) {
        translateX.value = withTiming(-SCREEN_WIDTH)
        itemHeight.value = withTiming(0)
        marginVertical.value = withTiming(0)
        opacity.value = withTiming(0, undefined, isFinished => {
          if (isFinished && onDismiss) {
            runOnJS(onDismiss)(task)
          }
        })
      } else {
        translateX.value = withTiming(0)
      }
    },
  })

  const rStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: translateX.value,
      },
    ],
  }))

  const rIconContainerStyle = useAnimatedStyle(() => {
    // eslint-disable-next-line @typescript-eslint/no-shadow
    const opacity = withTiming(translateX.value < TRANSLATE_X_THRESHOLD ? 1 : 0)
    return {opacity}
  })

  const rTaskContainerStyle = useAnimatedStyle(() => ({
    height: itemHeight.value,
    marginVertical: marginVertical.value,
    opacity: opacity.value,
  }))

  return (
    <Animated.View style={[styles.taskContainer, rTaskContainerStyle]}>
      <Animated.View style={[styles.iconContainer, rIconContainerStyle]}>
        <IconTrash />
        <AppText mt={10} color={light.danger} bold>
          {t(LanguageType.remove)}
        </AppText>
      </Animated.View>
      <PanGestureHandler simultaneousHandlers={simultaneousHandlers} onGestureEvent={panGesture}>
        <Animated.View style={rStyle}>
          <ItemCar Favorite style={styles.mt0} />
        </Animated.View>
      </PanGestureHandler>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  taskContainer: {
    width: '100%',
    alignItems: 'center',
  },
  mt0: {
    marginTop: 0,
  },
  iconContainer: {
    height: LIST_ITEM_HEIGHT,
    width: LIST_ITEM_HEIGHT,
    position: 'absolute',
    right: appSize(0),
    justifyContent: 'center',
    alignItems: 'center',
  },
})

export default ItemFavoriteCar
