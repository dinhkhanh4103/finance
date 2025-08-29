import {ReactNode} from 'react'
export type typeDataCar = {
  id: number
  name: string
  icon: ReactNode
}

export const dataCity = [
  {
    id: '24',
    text: 'Hà Nội',
  },
  {
    id: '58',
    text: 'Tp Hồ Chí Minh',
  },
  {
    id: '2',
    text: 'Bà Rịa - Vũng Tàu',
  },
  {
    id: '15',
    text: 'Đà Nẵng',
  },
  {
    id: '40',
    text: 'Nghệ An',
  },
  {
    id: '56',
    text: 'Thừa Thiên Huế',
  },
]
export type typeDataQuestion = {
  id: number
  category: string
  question: string
  reply: string
}

export const dataQuestion: typeDataQuestion[] = [
  {
    id: 1,
    category: 'Tốc độ Mạng',
    question: 'Làm thế nào để kiểm tra tốc độ Internet của tôi?',
    reply:
      'Để kiểm tra tốc độ Internet, bạn có thể sử dụng các dịch vụ trực tuyến như Speedtest.net. Chỉ cần truy cập trang web hoặc tải ứng dụng, sau đó bắt đầu kiểm tra tốc độ mạng của bạn.',
  },
  {
    id: 2,
    category: 'iPhone',
    question: 'Làm thế nào để sao lưu dữ liệu trên iPhone của tôi?',
    reply:
      'Để sao lưu dữ liệu trên iPhone, bạn có thể sử dụng iCloud hoặc iTunes. Trong Cài đặt, chọn iCloud và bật sao lưu iCloud. Hoặc kết nối iPhone của bạn với máy tính và sử dụng iTunes để sao lưu dữ liệu.',
  },
  {
    id: 3,
    category: 'Xe Ô Tô',
    question: 'Làm thế nào để thay dầu máy xe ô tô?',
    reply:
      'Để thay dầu máy xe ô tô, bạn cần đặt xe trên một bề mặt phẳng, rút ốc bỏ dầu từ đáy động cơ, thay lọc dầu, sau đó đổ dầu mới qua nắp nhớt. Hãy kiểm tra sách hướng dẫn của xe để biết thêm chi tiết.',
  },
  {
    id: 4,
    category: 'Tốc độ Mạng',
    question: 'Làm thế nào để khắc phục lỗi kết nối Wi-Fi?',
    reply:
      'Để khắc phục lỗi kết nối Wi-Fi, bạn có thể thử khởi động lại router, kiểm tra mật khẩu Wi-Fi, và đảm bảo rằng bạn đang ở trong phạm vi sóng Wi-Fi đủ mạnh.',
  },
  {
    id: 5,
    category: 'iPhone',
    question: 'Làm thế nào để cài đặt email trên iPhone?',
    reply:
      'Để cài đặt email trên iPhone, bạn có thể vào Cài đặt, chọn Mail, sau đó thêm tài khoản email của bạn bằng cách nhập địa chỉ email và mật khẩu của bạn.',
  },
  {
    id: 6,
    category: 'Xe Ô Tô',
    question: 'Làm thế nào để kiểm tra áp suất lốp xe ô tô?',
    reply:
      'Để kiểm tra áp suất lốp xe ô tô, bạn có thể sử dụng máy đo áp suất hoặc đến một trạm dịch vụ ô tô để kiểm tra và bơm lốp đúng áp suất.',
  },
  {
    id: 7,
    category: 'Tốc độ Mạng',
    question: 'Làm thế nào để kiểm tra ping và latency trên mạng?',
    reply:
      'Để kiểm tra ping và latency trên mạng, bạn có thể mở cửa sổ dòng lệnh (Command Prompt trên Windows hoặc Terminal trên macOS) và gõ "ping <địa chỉ IP hoặc tên miền>". Điều này sẽ hiển thị thời gian phản hồi của máy chủ.',
  },
  {
    id: 8,
    category: 'iPhone',
    question: 'Làm thế nào để tắt thông báo quảng cáo trên iPhone?',
    reply:
      'Để tắt thông báo quảng cáo trên iPhone, bạn có thể vào Cài đặt, chọn Thông báo, sau đó tìm ứng dụng quảng cáo và tắt thông báo cho nó.',
  },
  {
    id: 9,
    category: 'Xe Ô Tô',
    question: 'Làm thế nào để kiểm tra mức dầu phanh trên xe ô tô?',
    reply:
      'Để kiểm tra mức dầu phanh trên xe ô tô, bạn cần mở nắp bình dầu phanh và kiểm tra mức dầu. Đảm bảo dầu ở mức đủ và không rò rỉ.',
  },
  {
    id: 10,
    category: 'Tốc độ Mạng',
    question: 'Làm thế nào để đo tốc độ tải và tải lên của mạng Internet?',
    reply:
      'Để đo tốc độ tải và tải lên của mạng Internet, bạn có thể sử dụng các dịch vụ trực tuyến như Speedtest.net hoặc Fast.com. Chỉ cần truy cập trang web và bắt đầu kiểm tra.',
  },
]
