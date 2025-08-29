//

// import React, {useState} from 'react'
// import {Image, ImageProps, StyleSheet} from 'react-native'
// import FastImage, {FastImageProps} from 'react-native-fast-image'
// import light from '../theme/light'

// import AppBlock from './AppBlock'
// import {appSize} from '@smileTech/config/AppConstant'
// import Images from 'assets/image/Images'
// type Props = {
//   radius?: number
//   width?: number
//   height?: number
// } & (({uri: string} & FastImageProps) | ({source: number} & ImageProps))

// export default function AppImage(props: Props) {
//   const {width, height, radius} = props
//   const [isError, setIsError] = useState(false)

//   const style = [
//     (width && {width: appSize(width)}) || undefined,
//     (height && {height: appSize(height)}) || undefined,
//     (radius && {borderRadius: appSize(radius)}) || undefined,
//   ]

//   if ('uri' in props) {
//     return (
//       <AppBlock style={[styles.imgBg, style, props.style]}>
//         {!isError ? (
//           <FastImage
//             onError={() => setIsError(true)}
//             {...props}
//             style={[styles.image, style, props.style]}
//             source={{
//               uri: props.uri,
//               priority: FastImage.priority.normal,
//             }}
//           />
//         ) : (
//           <FastImage {...props} style={[styles.image, style, props.style]} source={Images.error_network} />
//         )}
//       </AppBlock>
//     )
//   }
//   return <Image {...props} source={props.source} style={[styles.image, style, props.style]} />
// }

// const styles = StyleSheet.create({
//   image: {
//     height: 100,
//     width: 100,
//   },
//   imgBg: {
//     backgroundColor: light.backdrop,
//   },
// })

import React, {useState} from 'react'
import {Image, ImageProps, StyleProp, StyleSheet} from 'react-native'
import FastImage, {FastImageProps, ImageStyle, ResizeMode} from 'react-native-fast-image'
import light from '../theme/light'
import AppBlock from '@smileTech/elements/AppBlock'
import {appSize} from '@smileTech/config/AppConstant'
import Images from 'assets/image/Images'
import LoadingAnimation from 'app/component/animation/LoadingAnimation'

type Props = {
  radius?: number
  width?: number
  height?: number
  defaultSource?: number
  errorSource?: number
  source: {uri: string} | number
}

// (({source: {uri: string}} & FastImageProps) | ({source: number} & ImageProps))

export default function AppImage(
  props: Props & (number extends Props['source'] ? ImageProps : FastImageProps),
) {
  const {width, height, radius, defaultSource, errorSource, source} = props
  const [isLoading, setIsLoading] = useState(true)
  const [isError, setIsError] = useState(false)

  const style = [
    (width && {width: appSize(width)}) || undefined,
    (height && {height: appSize(height)}) || undefined,
    (radius && {borderRadius: appSize(radius)}) || undefined,
  ]

  const onLoadStart = () => {
    setIsLoading(true)
    setIsError(false)
  }

  const onLoadEnd = () => {
    setIsLoading(false)
  }

  const onError = () => {
    setIsLoading(false)
    setIsError(true)
  }

  // if (source && source?.uri) {
  if (typeof source !== 'number') {
    return (
      <AppBlock style={[styles.imgBg, style, props.style]}>
        <AppBlock style={styles.absolute}>
          {isLoading &&
            (defaultSource ? (
              <Image {...props} style={[styles.image, style, props.style]} source={defaultSource} />
            ) : (
              <LoadingAnimation containerStyle={[styles.image, style, props.style]} />
            ))}
        </AppBlock>
        {!isError ? (
          <FastImage
            style={[styles.image, style, props.style as StyleProp<ImageStyle>]}
            source={{
              uri: source?.uri,
              priority: FastImage.priority.normal,
            }}
            onLoadStart={onLoadStart}
            onLoadEnd={onLoadEnd}
            onError={onError}
            resizeMode={props.resizeMode as ResizeMode}
          />
        ) : (
          <Image
            {...props}
            style={[styles.image, style, props.style]}
            source={errorSource || Images.error_network}
          />
        )}
      </AppBlock>
    )
  }

  return <Image {...props} style={[styles.image, style, props.style]} source={props.source} />
}

const styles = StyleSheet.create({
  image: {
    height: appSize(100),
    width: appSize(100),
  },
  imgBg: {
    backgroundColor: light.backdrop,
    alignContent: 'center',
    justifyContent: 'center',
  },
  absolute: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
})
