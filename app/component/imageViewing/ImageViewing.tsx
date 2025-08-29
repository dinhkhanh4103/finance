/**
 * Copyright (c) JOB TODAY S.A. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 */

import React, {ComponentType, useCallback, useRef, useEffect} from 'react'
import {
  Animated,
  Dimensions,
  StyleSheet,
  View,
  VirtualizedList,
  ModalProps,
  Modal,
  TouchableOpacity,
  FlatList,
} from 'react-native'

import ImageItem from './components/ImageItem/ImageItem'
import ImageDefaultHeader from './components/ImageDefaultHeader'
import StatusBarManager from './components/StatusBarManager'

import useAnimatedComponents from './hooks/useAnimatedComponents'
import useImageIndexChange from './hooks/useImageIndexChange'
import useRequestClose from './hooks/useRequestClose'
import {ImageSource} from './@types'
import AppBlock from '@smileTech/elements/AppBlock'
import AppImage from '@smileTech/elements/AppImage'
import light from '@smileTech/theme/light'
import {appSize} from '@smileTech/config/AppConstant'

type Props = {
  images: ImageSource[]
  keyExtractor?: (imageSrc: ImageSource, index: number) => string
  imageIndex: number
  visible: boolean
  onRequestClose: () => void
  onLongPress?: (image: ImageSource) => void
  onImageIndexChange?: (imageIndex: number) => void
  presentationStyle?: ModalProps['presentationStyle']
  animationType?: ModalProps['animationType']
  backgroundColor?: string
  swipeToCloseEnabled?: boolean
  doubleTapToZoomEnabled?: boolean
  delayLongPress?: number
  HeaderComponent?: ComponentType<{imageIndex: number}>
  FooterComponent?: ComponentType<{imageIndex: number}>
}

const DEFAULT_ANIMATION_TYPE = 'fade'
const DEFAULT_BG_COLOR = '#000'
const DEFAULT_DELAY_LONG_PRESS = 800
const SCREEN = Dimensions.get('screen')
const SCREEN_WIDTH = SCREEN.width

function ImageViewing({
  images,
  imageIndex,
  visible,
  onRequestClose,
  onLongPress = () => {
    //
  },
  onImageIndexChange,
  animationType = DEFAULT_ANIMATION_TYPE,
  backgroundColor = DEFAULT_BG_COLOR,
  presentationStyle,
  swipeToCloseEnabled,
  doubleTapToZoomEnabled,
  delayLongPress = DEFAULT_DELAY_LONG_PRESS,
  HeaderComponent,
  FooterComponent,
}: Props) {
  const imageList = useRef<VirtualizedList<ImageSource>>(null)
  const [opacity, onRequestCloseEnhanced] = useRequestClose(onRequestClose)
  const [currentImageIndex, onScroll, setImageIndex] = useImageIndexChange(imageIndex, SCREEN)
  const [headerTransform, footerTransform, toggleBarsVisible] = useAnimatedComponents()

  useEffect(() => {
    if (onImageIndexChange) {
      onImageIndexChange(currentImageIndex)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentImageIndex])

  const onZoom = useCallback(
    (isScaled: boolean) => {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      imageList?.current?.setNativeProps({scrollEnabled: !isScaled})
      toggleBarsVisible(!isScaled)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [imageList],
  )

  const onPressFooterItem = (_index: number) => {
    setImageIndex(_index)
    imageList?.current?.scrollToIndex({index: _index})
  }

  const Footer = useCallback(() => {
    const renderItem = ({item, index}: {item: ImageSource; index: number}) => (
      <TouchableOpacity onPress={() => onPressFooterItem(index)}>
        <AppBlock mr={4}>
          <AppImage source={item as {uri: string}} width={76} height={76} radius={4} />

          <AppBlock style={currentImageIndex === index && styles.selectedItem} />
        </AppBlock>
      </TouchableOpacity>
    )
    return (
      <AppBlock mb={20}>
        <FlatList
          data={images}
          // initialScrollIndex={imageIndex}
          renderItem={renderItem}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      </AppBlock>
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentImageIndex, images])

  if (!visible) {
    return null
  }

  return (
    <Modal
      transparent={presentationStyle === 'overFullScreen'}
      visible={visible}
      presentationStyle={presentationStyle}
      animationType={animationType}
      onRequestClose={onRequestCloseEnhanced}
      supportedOrientations={['portrait']}
      hardwareAccelerated>
      <StatusBarManager presentationStyle={presentationStyle} />
      <View style={[styles.container, {opacity, backgroundColor}]}>
        <Animated.View style={[styles.header, {transform: headerTransform}]}>
          {typeof HeaderComponent !== 'undefined' ? (
            React.createElement(HeaderComponent, {
              imageIndex: currentImageIndex,
            })
          ) : (
            <ImageDefaultHeader onRequestClose={onRequestCloseEnhanced} />
          )}
        </Animated.View>
        <VirtualizedList
          ref={imageList}
          data={images}
          horizontal
          pagingEnabled
          windowSize={2}
          initialNumToRender={1}
          maxToRenderPerBatch={1}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          initialScrollIndex={imageIndex}
          getItem={(_, index) => images[index]}
          getItemCount={() => images.length}
          getItemLayout={(_, index) => ({
            length: SCREEN_WIDTH,
            offset: SCREEN_WIDTH * index,
            index,
          })}
          renderItem={({item: imageSrc}) => (
            <ImageItem
              onZoom={onZoom}
              imageSrc={imageSrc}
              onRequestClose={onRequestCloseEnhanced}
              onLongPress={onLongPress}
              delayLongPress={delayLongPress}
              swipeToCloseEnabled={swipeToCloseEnabled}
              doubleTapToZoomEnabled={doubleTapToZoomEnabled}
            />
          )}
          onMomentumScrollEnd={onScroll}
          keyExtractor={(_imageSrc, index) => `${index}`}
        />
        {typeof FooterComponent !== 'undefined' && (
          <Animated.View style={[styles.footer, {transform: footerTransform}]}>
            {React.createElement(FooterComponent, {
              imageIndex: currentImageIndex,
            })}
          </Animated.View>
        )}
        <Footer />
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    position: 'absolute',
    width: '100%',
    zIndex: 1,
    top: 0,
  },
  footer: {
    position: 'absolute',
    width: '100%',
    zIndex: 1,
    bottom: 0,
  },
  selectedItem: {
    borderRadius: 2,
    borderWidth: 3,
    borderColor: light.red_01,
    position: 'absolute',
    width: appSize(76),
    height: appSize(76),
    zIndex: 10,
  },
})

const EnhancedImageViewing = (props: Props) => <ImageViewing key={props.imageIndex} {...props} />

export default EnhancedImageViewing
