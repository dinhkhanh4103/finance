import {StyleSheet} from 'react-native'
import React from 'react'
import AppImage from '@smileTech/elements/AppImage'
import AppConstant from '@smileTech/config/AppConstant'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import Images from 'assets/image/Images'
import AppBlock, {Props} from '@smileTech/elements/AppBlock'
// type Props = {
//   children: ReactNode
// }
const AppBlockAuth = (props: Props) => {
  const {top, bottom} = useSafeAreaInsets()
  return (
    <AppBlock style={styles.viewStyle} {...props}>
      <AppImage
        style={[
          styles.image,
          {
            width: AppConstant.WIDTH,
            height: AppConstant.HEIGHT + top + bottom,
          },
        ]}
        source={Images.bgcAuth}
        resizeMode="stretch"
      />
      {props.children}
    </AppBlock>
  )
}

export default AppBlockAuth

const styles = StyleSheet.create({
  viewStyle: {
    flex: 1,
  },
  image: {
    position: 'absolute',
    // top: 0,
    // bottom: 0,
    // left: 0,
    // right: 0,
    zIndex: -100,
  },
})
