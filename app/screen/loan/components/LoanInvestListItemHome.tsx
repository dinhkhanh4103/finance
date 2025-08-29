import { Image, ImageBackground, ScrollView, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import ItemLoanInvestHome from './ItemLoanInvestHome'
import AppText from '@smileTech/elements/AppText'
import { dataLoanInvest } from '../fakeData'
import { useNavigation } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import { ParamsRootNav } from 'app/navigation/params'
import AppImage from '@smileTech/elements/AppImage'
import DataUtils from '@smileTech/utils/DataUtils'
import AppConstant, { appSize } from '@smileTech/config/AppConstant'
import Swiper from 'react-native-swiper'
import IconDotActive from 'assets/icon/IconDotActive'
import IconDot from 'assets/icon/IconDot'
import AppButton from '@smileTech/elements/AppButton'
import ImageViewing from 'app/component/imageViewing'
import {t} from 'i18next'
import {LanguageType} from '@smileTech/languages/locales/type'

const LoanInvestListItemHome = () => {
  const data = [
    {
      imgurl: [
        { id: 1, url: 'https://ipos.vn/wp-content/uploads/2022/02/vay-von-kinh-doanh.jpg' },
        { id: 2, url: 'https://minio.smiletech.vn:8443/smt-bank-cs/1b35f844-7f7f-11ee-bea1-b740177f0c89.png' },
        { id: 3, url: 'https://ipos.vn/wp-content/uploads/2022/02/vay-von-kinh-doanh.jpg' },
        { id: 4, url: 'https://minio.smiletech.vn:8443/smt-bank-cs/1b35f843-7f7f-11ee-bea1-b740177f0c89.png' },
      ],
    },
  ]

  const [showImageView, setShowImageView] = useState(false)
  const [indexImageView, setIndexImageView] = useState(0)
  const openImageViewing = (index: number) => {
    setIndexImageView(index)
    setShowImageView(true)
  }
  const closeImageViewing = () => setShowImageView(false)
  const listImageBanner =
    data !== undefined ? data[0].imgurl?.map(img => DataUtils.getImageUrl(img)) : undefined
  const { navigate } = useNavigation<StackNavigationProp<ParamsRootNav>>()
  return (
    <AppBlock>
      {/* banner */}
      <AppBlock mt={15} height={200}>
        {/* <Swiper
          showsButtons={false}
          // index={2}
          autoplay
          showsPagination
          paginationStyle={styles.bottom0}
          activeDot={<IconDotActive style={styles.mh4} />}
          dot={<IconDot style={styles.mh4} />}>
          {data[0]?.imgurl.map((item, index) => (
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
        </Swiper> */}
        <AppImage
          source={{ uri: `https://ipos.vn/wp-content/uploads/2022/02/vay-von-kinh-doanh.jpg` }}
          height={180}
          width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
          resizeMode="cover"
          radius={12}
        />

      </AppBlock>
      {/*  */}
      <AppBlock row mt={10} space="between" center>
        <AppText bold size={18}>
          {t(LanguageType.SupportCategories)}
        </AppText>
        <TouchableOpacity onPress={() => navigate('SearchLoanInvestScreen')}>
          <AppText>{t(LanguageType.seeMore)}</AppText>
        </TouchableOpacity>
      </AppBlock>
      <ScrollView>
        {dataLoanInvest.map((item, index) => index < 3 && <ItemLoanInvestHome key={index} item={item} />)}
      </ScrollView>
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
export default LoanInvestListItemHome

const styles = StyleSheet.create({
  mh4: {
    marginHorizontal: appSize(4),
  },
  bottom0: {
    bottom: 0,
  },
  imageBackground: {
    height: 180,
    width: AppConstant.WIDTH_MARGIN_HORIZONTAL,
    borderRadius: 12,
    // overflow: 'hidden', 
  },
})
