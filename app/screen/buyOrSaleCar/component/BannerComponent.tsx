import {StyleSheet} from 'react-native'
import React, {useState} from 'react'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppButton from '@smileTech/elements/AppButton'
import AppImage from '@smileTech/elements/AppImage'
import DataUtils from '@smileTech/utils/DataUtils'
import {useGetAllBanner} from 'app/api/product/product'
import EmptyData from 'app/component/animation/EmptyData'
import IconDot from 'assets/icon/IconDot'
import IconDotActive from 'assets/icon/IconDotActive'
import Swiper from 'react-native-swiper'
import ImageViewing from 'app/component/imageViewing/ImageViewing'

const BannerComponent = () => {
  const {data} = useGetAllBanner()

  const [showImageView, setShowImageView] = useState(false)
  const [indexImageView, setIndexImageView] = useState(0)
  const openImageViewing = (index: number) => {
    setIndexImageView(index)
    setShowImageView(true)
  }
  const closeImageViewing = () => setShowImageView(false)
  const listImageBanner =
    data?.data !== undefined ? data?.data[0].image_url?.map(img => DataUtils.getImageUrl(img)) : undefined
  return (
    <AppBlock height={200} center mv={16}>
      {data?.data !== undefined && data?.data[0]?.image_url ? (
        <Swiper
          showsButtons={false}
          // index={2}
          autoplay
          showsPagination
          paginationStyle={styles.bottom0}
          activeDot={<IconDotActive style={styles.mh4} />}
          dot={<IconDot style={styles.mh4} />}>
          {data?.data[0]?.image_url.map((item, index) => (
            <AppButton default key={index} onPress={() => openImageViewing(index)}>
              <AppImage
                source={DataUtils.getImageUrl(item)}
                height={180}
                width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
                resizeMode="cover"
                radius={12}
              />
            </AppButton>
          ))}
        </Swiper>
      ) : (
        <AppBlock
          radius={12}
          style={styles.styleErr}
          height={180}
          width={AppConstant.WIDTH_MARGIN_HORIZONTAL}>
          <EmptyData containerStyle={styles.emptyData} />
        </AppBlock>
      )}
      {listImageBanner && (
        <ImageViewing
          images={listImageBanner}
          imageIndex={indexImageView}
          visible={showImageView}
          onRequestClose={closeImageViewing}
        />
      )}
    </AppBlock>
  )
}

export default BannerComponent

const styles = StyleSheet.create({
  emptyData: {
    height: appSize(200),
    width: appSize(180),
    marginTop: appSize(-30),
  },
  styleErr: {
    borderWidth: 0.1,
    overflow: 'hidden',
  },
  mh4: {
    marginHorizontal: appSize(4),
  },
  bottom0: {
    bottom: 0,
  },
})
