import React, {useState} from 'react'
import {StyleSheet} from 'react-native'

import {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppButton from '@smileTech/elements/AppButton'
import AppImage from '@smileTech/elements/AppImage'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'
import SwiperFlatList from 'react-native-swiper-flatlist'

type BannerProps = {
  onPress?: (index: number) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any
}

const BannerDetailProduct = ({onPress, data}: BannerProps) => {
  const [currentSlide, setCurrentSlide] = useState(0) // Sử dụng state để theo dõi phần tử hiện tại của swiper

  const onIndexChanged = (index: number) => setCurrentSlide(index)

  return (
    <AppBlock height={258} center mb={16}>
      <SwiperFlatList
        autoplay
        autoplayLoop
        autoplayDelay={2}
        index={currentSlide}
        onChangeIndex={({index}) => onIndexChanged(index)} // Bắt sự kiện khi swiper được vuốt bằng tay
      >
        {data.map((item: {id: number; url: string}, index: number) => (
          <AppButton default key={index} onPress={() => onPress && onPress(index)}>
            <AppImage
              source={DataUtils.getImageUrl(item)}
              height={256}
              width={428}
              resizeMode="cover"
              radius={24}
            />
          </AppButton>
        ))}
      </SwiperFlatList>
      <AppBlock width={41} height={23} radius={16} background={light.white60} style={styles.numberBanner}>
        <AppText black weight="600" size={10}>
          {currentSlide + 1}/{data.length}
        </AppText>
      </AppBlock>
    </AppBlock>
  )
}

export default BannerDetailProduct

const styles = StyleSheet.create({
  numberBanner: {
    position: 'absolute',
    zIndex: 2,
    elevation: 2,
    bottom: appSize(12),
    right: appSize(12),
    justifyContent: 'center',
    alignItems: 'center',
  },
})
