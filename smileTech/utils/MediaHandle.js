import ApiUrl from 'app/api/ApiUrl'
import {Platform} from 'react-native'

export async function createImageUrls(images) {
  if (!images.length > 0) {
    return null
  }
  let data = new FormData()
  images?.forEach(element => {
    data.append('files', {
      uri: element.path,
      name: element.filename || Math.floor(Math.random() * Math.floor(9999999999999)) + '.jpg',
      type: element.mime || 'image/jpeg',
    })
  })
  let url = ApiUrl.host + ApiUrl.createImageUrls
  return await fetch(url, {
    method: 'POST',
    body: data,
  })
    .then(response => response.json())
    .then(response => response)
    .catch(err => console.log('err', err))
}

export async function createImageUrl(image) {
  let data = new FormData()
  data.append('file', {
    uri: image.path,
    name: image.filename || Math.floor(Math.random() * Math.floor(9999999999999)) + '.jpg',
    type: image.mime || 'image/jpeg',
  })
  let url = ApiUrl.host + ApiUrl.createImageUrl
  return await fetch(url, {
    method: 'POST',
    body: data,
  })
    .then(response => response.json())
    .then(response => response)
    .catch(() => null)
}
export async function createVideo(video) {
  let data = new FormData()
  data.append('file', {
    uri: video.path,
    name: video.filename || Math.floor(Math.random() * Math.floor(9999999999999)) + '.mp4',
    type: video.mime || 'video/mp4',
  })
  let url = ApiUrl.host + ApiUrl.createImageUrl
  return await fetch(url, {
    method: 'POST',
    body: data,
  })
    .then(response => response.json())
    .then(response => response)
    .catch(() => null)
}

export async function createFileUrl(file) {
  let data = new FormData()
  data.append('file', {
    uri: file.uri,
    name: file.name || Math.floor(Math.random() * Math.floor(9999999999999)),
    type: file?.type,
  })
  let url = ApiUrl.host + ApiUrl.createImageUrl
  return await fetch(url, {
    method: 'POST',
    body: data,
  })
    .then(response => response.json())
    .then(response => response)
    .catch(() => null)
}

export async function getMinioUrl(body) {
  let url = ApiUrl.host + 'uploads'
  let data = body
  let headers = {
    'Content-Type': 'application/json',
    Accept: '*/*',
    os: Platform.OS,
  }
  return await fetch(url, {
    method: 'POST',
    body: JSON.stringify(data),
    headers,
  })
    .then(response => response.json())
    .then(response => response)
    .catch(() => null)
}
// export function createVideoUrls(videos, { success, refLoading } = {}) {
//   showLoading(refLoading)
//   let data = new FormData()
//   videos?.forEach((element) => {
//     data.append('files', {
//       uri: element.path,
//       name:
//         element.filename ||
//         Math.floor(Math.random() * Math.floor(9999999999999)) + '.mp4',
//       type: element.mime || 'video/mp4',
//     })
//   })
//   let url = ApiUrl.host + ApiUrl.postVideoUrls
//   fetch(url, {
//     method: 'POST',
//     body: data,
//   })
//     .then((response) => response.json())
//     .then((response) => {
//       success(response)
//       hideLoading(refLoading)
//     })
//     .catch((error) => {
//       success(error)
//       hideLoading(refLoading)
//     })
// }
//
// export function createVideoUrl(video, { success, refLoading } = {}) {
//   showLoading(refLoading)
//   let data = new FormData()
//   data.append('file', {
//     uri: video.path,
//     name:
//       video.filename ||
//       Math.floor(Math.random() * Math.floor(9999999999999)) + '.mp4',
//     type: video.mime || 'video/mp4',
//   })
//   let url = ApiUrl.host + ApiUrl.postVideoUrl
//   console.log(url, JSON.stringify(data))
//   fetch(url, {
//     method: 'POST',
//     body: data,
//     headers: {
//       Accept: 'application/json',
//       'Content-Type': 'multipart/form-data',
//     },
//   })
//     .then((response) => {
//       console.log(response)
//       return response.json()
//     })
//     .then((response) => {
//       success(response)
//       hideLoading(refLoading)
//     })
//     .catch((error) => {
//       success(error)
//       hideLoading(refLoading)
//     })
// }
