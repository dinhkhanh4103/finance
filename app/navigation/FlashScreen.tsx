import {Dispatch, SetStateAction, useEffect} from 'react'
import DataLocal from '@smileTech/data/DataLocal'
import {useTranslation} from 'react-i18next'
import {StatusLogin} from 'app/redux/loginSlice'
import {useDispatch} from 'react-redux'
type Props = {
  setIsLoading: Dispatch<SetStateAction<boolean>>
}
// export default function FlashScreen() {
export default function FlashScreen({setIsLoading}: Props) {
  const {i18n} = useTranslation()
  // const {mutate} = useGetMyInfo()
  // const {mutate: mutateRefreshToken} = useRefreshToken()
  const dispatch = useDispatch()

  useEffect(() => {
    asyncData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const asyncData = async () => {
    try {
      await DataLocal.getAll()
    } catch (error) {
      /* empty */
    } finally {
      //Phần này là refreshToken có tác dụng duy trì đăng nhập
      // if (DataLocal.token.refreshToken) {
      //   mutateRefreshToken(
      //     {refresh_token: DataLocal.token.refreshToken},
      //     {
      //       onSuccess(succ) {
      //         if (DataUtils.successfully(succ)) {
      //           DataLocal.saveToken(succ.data.access_token, succ.data.refresh_token)

      //           mutate(
      //             //cái này truyền id không có tác dụng gì, chỉ để fix lỗi eslint thôi
      //             {id: 1},
      //             {
      //               onSuccess(res) {
      //                 if (DataUtils.successfully(res)) {
      //                   showFlashMessageSuccess(res)

      //                   dispatch(StatusLogin(true))
      //                   dispatch(
      //                     setDataUser({
      //                       ...res.data,
      //                       showModalVerify: res.data?.is_authenticated === enumIs_authenticated.UNVALIDATE,
      //                     }),
      //                   )
      //                   setIsLoading(false)
      //                 } else {
      //                   showFlashMessageError(res)
      //                   setIsLoading(false)
      //                   dispatch(StatusLogin(false))
      //                 }
      //               },
      //             },
      //           )
      //         } else {
      //           showFlashMessageError(succ)
      //         }
      //       },
      //       onError(err) {
      //         showFlashMessageError(err)
      //         setIsLoading(false)
      //         dispatch(StatusLogin(false))
      //         DataLocal.removeToken()
      //       },
      //     },
      //   )
      // } else {
      //   dispatch(StatusLogin(false))
      //   setIsLoading(false)
      // }
      dispatch(StatusLogin(false))
      setIsLoading(false)
      i18n.changeLanguage(DataLocal.language ?? 'vi')
    }
  }
  return null
  // return (
  //   <AppBlock style={styles.container}>
  //     <LoadingAnimation />
  //   </AppBlock>
  // )
}

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// })
