import type { Question, Subject } from '../types/curriculum';

export const questionsGrade4: Record<Subject, Question[]> = {
  tinhoc: [
    // HK1: Chủ đề 1 - 4 (Bài 1 - 6)
    {
      id: 4101,
      semester: 1,
      lesson: 'Bài 1: Phần cứng và phần mềm',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Những bộ phận nào sau đây thuộc về PHẦN CỨNG máy tính?',
      questionVisual: 'monitor',
      options: [
        'Phần mềm Word, PowerPoint, Scratch',
        'Màn hình, bàn phím, chuột, thân máy, loa',
        'Hệ điều hành Windows và trình duyệt web',
        'Bộ gõ tiếng Việt Unikey'
      ],
      correct: 1,
      explanation: 'Phần cứng là các thiết bị vật lí có hình dạng cụ thể, ta có thể quan sát và chạm vào được.'
    },
    {
      id: 4102,
      semester: 1,
      lesson: 'Bài 1: Phần cứng và phần mềm',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Máy tính chỉ cần có phần cứng tốt là hoạt động được, không cần phần mềm nào cả. ĐÚNG hay SAI?',
      correct: false,
      explanation: 'Sai! Phần mềm điều khiển phần cứng hoạt động; máy tính cần có cả phần cứng và phần mềm.'
    },
    {
      id: 4103,
      semester: 1,
      lesson: 'Bài 1: Phần cứng và phần mềm',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Việc làm nào sau đây có thể gây hư hỏng cho cả phần cứng lẫn phần mềm của máy tính?',
      questionVisual: 'hazard',
      options: [
        'Tắt máy qua Start -> Power -> Shut down',
        'Đổ nước lên bàn phím hoặc rút phích điện đột ngột khi máy đang chạy',
        'Đặt chuột trên tấm lót chuột',
        'Lưu tệp bài học trước khi đóng phần mềm'
      ],
      correct: 1,
      explanation: 'Đổ nước gây chập mạch phần cứng, còn ngắt điện đột ngột có thể làm lỗi hệ điều hành và mất dữ liệu phần mềm.'
    },
    {
      id: 4104,
      semester: 1,
      lesson: 'Bài 2: Gõ bàn phím đúng cách',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Gõ bàn phím đúng cách bằng 10 ngón mang lại lợi ích gì?',
      questionVisual: 'keyboard',
      options: [
        'Gõ nhanh, chính xác, không cần nhìn phím và bảo vệ sức khỏe',
        'Làm hỏng các phím nhanh hơn',
        'Chỉ gõ được bằng một ngón trỏ',
        'Không cần đặt tay lên hàng phím cơ sở'
      ],
      correct: 0,
      explanation: 'Gõ đúng cách giúp tăng tốc độ, hạn chế sai sót, giảm mỏi mắt và mỏi cổ tay.'
    },
    {
      id: 4105,
      semester: 1,
      lesson: 'Bài 2: Gõ bàn phím đúng cách',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Sau khi vươn ngón tay lên gõ các phím ở hàng số, em cần làm gì?',
      options: [
        'Giữ nguyên ngón tay ở hàng số',
        'Đưa ngón tay trở về vị trí xuất phát trên hàng phím cơ sở',
        'Nhấc cả hai bàn tay ra khỏi bàn phím',
        'Nhấn phím Enter'
      ],
      correct: 1,
      explanation: 'Đưa tay về hàng phím cơ sở giúp giữ chuẩn vị trí cho các lần gõ phím tiếp theo.'
    },
    {
      id: 4106,
      semester: 1,
      lesson: 'Bài 3: Thông tin trên trang web',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi di chuyển con trỏ chuột lên một siêu liên kết (Hyperlink) trên trang web, con trỏ thường biến đổi thành hình gì?',
      questionVisual: 'edge',
      options: ['Hình đồng hồ cát', 'Hình bàn tay', 'Hình chiếc kéo', 'Hình mũi tên hai chiều'],
      correct: 1,
      explanation: 'Con trỏ chuyển sang hình bàn tay báo hiệu vị trí đó là siêu liên kết có thể nháy chuột để mở nội dung liên quan.'
    },
    {
      id: 4107,
      semester: 1,
      lesson: 'Bài 3: Thông tin trên trang web',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trên một trang web (siêu văn bản) có thể chứa những dạng thông tin nào?',
      options: [
        'Chỉ có văn bản thuần túy',
        'Văn bản, hình ảnh, âm thanh, video và siêu liên kết',
        'Chỉ có âm thanh',
        'Chỉ có biểu tượng thư mục'
      ],
      correct: 1,
      explanation: 'Trang web là siêu văn bản tích hợp đa dạng thông tin cùng các siêu liên kết.'
    },
    {
      id: 4108,
      semester: 1,
      lesson: 'Bài 4: Tìm kiếm thông tin trên Internet',
      difficulty: 'easy',
      type: 'text',
      question: 'Để tìm kiếm thông tin về "Hoa hướng dương" trên máy tìm kiếm Google, em nhập ____ khóa ngắn gọn vào ô tìm kiếm.',
      correct: 'từ',
      explanation: 'Từ khóa là cụm từ ngắn gọn, chính xác mô tả điều cần tìm giúp máy tìm kiếm trả về kết quả đúng.'
    },
    {
      id: 4109,
      semester: 1,
      lesson: 'Bài 4: Tìm kiếm thông tin trên Internet',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trang web nào sau đây là một máy tìm kiếm (Search Engine) phổ biến trên Internet?',
      options: ['google.com hoặc bing.com', 'Paint.exe', 'Scratch.mit', 'Unikey.vn'],
      correct: 0,
      explanation: 'Google (google.com), Bing (bing.com), Ask (ask.com) là các máy tìm kiếm thông tin trên Internet.'
    },
    {
      id: 4110,
      semester: 1,
      lesson: 'Bài 5: Thao tác với tệp và thư mục',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối thao tác với tệp/thư mục với kết quả tương ứng:',
      leftItems: ['Sao chép (Copy -> Paste)', 'Di chuyển (Move to / Cut -> Paste)', 'Xóa (Delete)'],
      rightItems: [
        'Chuyển sang nơi mới, không còn ở chỗ cũ',
        'Loại bỏ tệp/thư mục khỏi vị trí hiện tại',
        'Tạo thêm bản sao ở nơi mới, vẫn còn ở chỗ cũ'
      ],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'Copy tạo bản sao; Move/Cut di chuyển hẳn sang chỗ mới; Delete xóa bỏ.'
    },
    {
      id: 4111,
      semester: 1,
      lesson: 'Bài 5: Thao tác với tệp và thư mục',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Em có thể tự do xóa các thư mục hệ thống như "Windows" trong ổ đĩa C: để máy tính chạy nhẹ hơn. ĐÚNG hay SAI?',
      correct: false,
      explanation: 'Sai! Xóa nhầm thư mục hệ thống như Windows trong ổ C: sẽ làm máy tính bị lỗi nặng hoặc không thể khởi động.'
    },
    {
      id: 4112,
      semester: 1,
      lesson: 'Bài 6: Sử dụng phần mềm khi được phép',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Nhóm phần mềm nào sau đây là phần mềm MIỄN PHÍ phù hợp cho học sinh lớp 4 sử dụng?',
      options: [
        'Unikey, Scratch 3, Kiran’s Typing Tutor, Microsoft Edge',
        'Microsoft Word, Microsoft PowerPoint',
        'Tất cả mọi phần mềm trên mạng đều miễn phí',
        'Không có phần mềm nào miễn phí'
      ],
      correct: 0,
      explanation: 'Unikey, Scratch 3, Kiran’s Typing Tutor, Kids Games Learning Science và Edge là phần mềm miễn phí; Word và PowerPoint là phần mềm có bản quyền.'
    },
    {
      id: 4113,
      semester: 1,
      lesson: 'Bài 6: Sử dụng phần mềm khi được phép',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Vì sao chúng ta nên sử dụng phần mềm có bản quyền hoặc phần mềm được phép sử dụng?',
      options: [
        'An toàn tránh virus, không vi phạm pháp luật, được hỗ trợ kĩ thuật và tôn trọng tác giả',
        'Để máy tính chạy chậm hơn',
        'Chỉ để tốn tiền hơn',
        'Để không cần học gõ bàn phím'
      ],
      correct: 0,
      explanation: 'Dùng phần mềm hợp pháp giúp bảo vệ dữ liệu khỏi mã độc, tránh vi phạm bản quyền và tôn trọng công sức người sáng tạo.'
    },
    // HK2: Chủ đề 5 (Bài 7 - 12B) & Chủ đề 6 (Bài 13 - 16)
    {
      id: 4114,
      semester: 1,
      lesson: 'Bài 7: Tạo bài trình chiếu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Theo kiểu gõ tiếng Việt Telex, để gõ được từ "công nghệ" em cần gõ dãy phím nào?',
      options: ['coong ngheej', 'cong6 nghe65', 'coong ngheef', 'cong nghe'],
      correct: 0,
      explanation: 'Trong kiểu gõ Telex: oo -> ô, ee -> ê, j -> dấu nặng. Do đó "coong ngheej" tạo thành "công nghệ".'
    },
    {
      id: 4115,
      semester: 1,
      lesson: 'Bài 7: Tạo bài trình chiếu',
      difficulty: 'easy',
      type: 'text',
      question: 'Để thêm một trang chiếu (Slide) mới trong PowerPoint, em chọn nút lệnh New ____.',
      questionVisual: 'powerpoint',
      correct: 'slide',
      explanation: 'Lệnh New Slide tạo thêm một trang chiếu trống mới vào bài trình chiếu.'
    },
    {
      id: 4116,
      semester: 1,
      lesson: 'Bài 8: Định dạng văn bản trên trang chiếu',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Nút lệnh có chữ "B" (Bold) trong PowerPoint dùng để làm gì?',
      options: ['Gạch chân chữ', 'In nghiêng chữ', 'In đậm chữ', 'Đổi cỡ chữ'],
      correct: 2,
      explanation: 'Nút B (Bold) dùng để in đậm, nút I (Italic) in nghiêng, nút U (Underline) gạch chân.'
    },
    {
      id: 4117,
      semester: 1,
      lesson: 'Bài 8: Định dạng văn bản trên trang chiếu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong thẻ Home của PowerPoint, nút lệnh Bullets (nhóm Paragraph) dùng để làm gì?',
      options: [
        'Tạo hoặc bỏ dấu đầu dòng (danh sách liệt kê)',
        'Chèn video vào trang chiếu',
        'Đổi màu nền trang chiếu',
        'Lưu tệp trình chiếu'
      ],
      correct: 0,
      explanation: 'Bullets giúp tạo các dấu chấm hoặc kí hiệu đầu dòng rõ ràng cho các ý liệt kê trên trang chiếu.'
    },
    {
      id: 4118,
      semester: 1,
      lesson: 'Bài 9: Hiệu ứng chuyển trang chiếu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Để tạo hiệu ứng chuyển tiếp khi chuyển từ trang chiếu số 1 sang trang chiếu số 2 trong PowerPoint, em mở thẻ nào?',
      questionVisual: 'powerpoint',
      options: ['Home', 'Insert', 'Transitions', 'View'],
      correct: 2,
      explanation: 'Thẻ Transitions (Chuyển trang) tạo hiệu ứng chuyển giữa các trang chiếu; mỗi trang áp dụng 1 kiểu chuyển trang.'
    },
    {
      id: 4119,
      semester: 1,
      lesson: 'Bài 9: Hiệu ứng chuyển trang chiếu',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Trong PowerPoint, nút lệnh Effect Options trong thẻ Transitions dùng để điều chỉnh hướng hoặc cách thức chạy hiệu ứng chuyển trang. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Sau khi chọn một kiểu chuyển trang, Effect Options cho phép thay đổi hướng xuất hiện của hiệu ứng đó.'
    },
    {
      id: 4120,
      semester: 1,
      lesson: 'Bài 9: Hiệu ứng chuyển trang chiếu',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Để trình chiếu bài làm từ trang hiện tại ở góc dưới bên phải cửa sổ PowerPoint, em nháy vào biểu tượng nào?',
      options: ['Hình chiếc ly (Slide Show)', 'Hình thùng rác', 'Hình chiếc kéo', 'Hình kính lúp'],
      correct: 0,
      explanation: 'Biểu tượng chiếc ly (Slide Show) bắt đầu trình chiếu toàn màn hình từ trang đang chọn.'
    },
    {
      id: 4121,
      semester: 2,
      lesson: 'Bài 10: Phần mềm soạn thảo văn bản',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong phần mềm soạn thảo văn bản Word, phím Backspace và phím Delete khác nhau thế nào?',
      questionVisual: 'word',
      options: [
        'Backspace xóa kí tự bên TRÁI con trỏ; Delete xóa kí tự bên PHẢI con trỏ',
        'Backspace dùng để xuống dòng; Delete dùng để viết hoa',
        'Cả hai phím đều chỉ xóa được hình ảnh',
        'Backspace xóa bên phải; Delete xóa bên trái'
      ],
      correct: 0,
      explanation: 'Backspace lùi về bên trái con trỏ soạn thảo; phím Delete xóa kí tự nằm ngay bên phải con trỏ.'
    },
    {
      id: 4122,
      semester: 2,
      lesson: 'Bài 10: Phần mềm soạn thảo văn bản',
      difficulty: 'easy',
      type: 'text',
      question: 'Trong phần mềm Word, để kết thúc đoạn văn bản hiện tại và xuống dòng mở đoạn mới, em nhấn phím _____.',
      correct: 'enter',
      explanation: 'Phím Enter dùng để xuống dòng tạo đoạn văn bản mới.'
    },
    {
      id: 4123,
      semester: 2,
      lesson: 'Bài 11: Chỉnh sửa văn bản',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối thao tác trong phần mềm Word với công dụng đúng:',
      leftItems: ['Copy -> Paste (Ctrl+C -> Ctrl+V)', 'Cut -> Paste (Ctrl+X -> Ctrl+V)', 'Insert -> Pictures'],
      rightItems: [
        'Chèn hình ảnh vào văn bản',
        'Di chuyển đoạn văn bản sang vị trí mới',
        'Sao chép đoạn văn bản sang vị trí mới'
      ],
      correct: { 0: 2, 1: 1, 2: 0 },
      explanation: 'Copy/Paste để sao chép; Cut/Paste để di chuyển; Insert -> Pictures để chèn ảnh.'
    },
    {
      id: 4124,
      semester: 2,
      lesson: 'Bài 12B: Phần mềm luyện gõ bàn phím',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi luyện gõ các phím có 2 kí tự trên bàn phím (như dấu !, @, ?, dấu ngoặc đơn), em cần phối hợp giữ phím nào bằng tay đối diện?',
      options: ['Phím Space', 'Phím Shift', 'Phím Esc', 'Phím Tab'],
      correct: 1,
      explanation: 'Giữ phím Shift bằng ngón út của bàn tay còn lại giúp gõ chính xác kí tự phía trên của phím có 2 kí tự.'
    },
    {
      id: 4125,
      semester: 2,
      lesson: 'Bài 13: Chơi với máy tính (Scratch)',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong Scratch, khối lệnh dưới đây dùng để làm gì?',
      questionVisual: 'scratch_flag',
      options: ['Bắt đầu chạy chương trình', 'Dừng chương trình', 'Xóa nhân vật', 'Đổi ngôn ngữ'],
      correct: 0,
      explanation: 'Khối "Khi bấm vào lá cờ xanh" là sự kiện kích hoạt chương trình bắt đầu chạy.'
    },
    {
      id: 4126,
      semester: 2,
      lesson: 'Bài 13: Chơi với máy tính (Scratch)',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Để chuyển giao diện phần mềm Scratch sang Tiếng Việt, em nháy vào biểu tượng nào trên thanh thực đơn?',
      options: ['Hình quả cầu', 'Lá cờ xanh', 'Hình tròn màu đỏ', 'Hình chiếc kéo'],
      correct: 0,
      explanation: 'Biểu tượng Quả cầu ở góc trên bên trái cho phép lựa chọn ngôn ngữ hiển thị (trong đó có Tiếng Việt).'
    },
    {
      id: 4127,
      semester: 2,
      lesson: 'Bài 13: Chơi với máy tính (Scratch)',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khu vực hiển thị kết quả hoạt động của các nhân vật trong Scratch được gọi là gì?',
      options: ['Sân khấu (Stage)', 'Bảng chọn khối lệnh', 'Thùng rác', 'Thanh tiêu đề'],
      correct: 0,
      explanation: 'Sân khấu (Stage) là nơi trình diễn mọi chuyển động và tương tác của các nhân vật.'
    },
    {
      id: 4128,
      semester: 2,
      lesson: 'Bài 14: Khám phá môi trường lập trình trực quan',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối màu nhóm khối lệnh Scratch với tên nhóm và chức năng tương ứng:',
      leftItems: ['Màu Xanh dương', 'Màu Tím', 'Màu Cam'],
      rightItems: [
        'Hiển thị (Nói, Đổi trang phục)',
        'Điều khiển (Lặp lại, Đợi)',
        'Chuyển động (Di chuyển, Xoay)'
      ],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'Xanh dương: Chuyển động; Tím: Hiển thị; Cam: Điều khiển.'
    },
    {
      id: 4129,
      semester: 2,
      lesson: 'Bài 14: Khám phá môi trường lập trình trực quan',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khối lệnh dưới đây thuộc nhóm lệnh nào trong Scratch?',
      questionVisual: 'scratch_motion_turn',
      options: ['Chuyển động', 'Hiển thị', 'Sự kiện', 'Âm thanh'],
      correct: 0,
      explanation: 'Khối "xoay 15 độ" màu xanh dương làm thay đổi hướng của nhân vật, thuộc nhóm Chuyển động.'
    },
    {
      id: 4130,
      semester: 2,
      lesson: 'Bài 14: Khám phá môi trường lập trình trực quan',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Để nhân vật khi chạm cạnh sân khấu bật lại mà không bị lộn ngược đầu xuống dưới, em dùng lệnh nào?',
      options: [
        'đặt kiểu xoay trái - phải',
        'ẩn nhân vật',
        'đặt kích thước thành 0%',
        'dừng lại tất cả'
      ],
      correct: 0,
      explanation: 'Khối lệnh "đặt kiểu xoay trái - phải" giữ nhân vật chỉ quay mặt sang trái hoặc sang phải khi đổi hướng.'
    },
    {
      id: 4131,
      semester: 2,
      lesson: 'Bài 15: Tạo chương trình để diễn tả ý tưởng',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Để thay đổi ảnh nền phía sau các nhân vật trên sân khấu Scratch, em chọn mục nào?',
      options: ['Phông nền (Backdrops)', 'Trang phục (Costumes)', 'Âm thanh (Sounds)', 'Ngôn ngữ'],
      correct: 0,
      explanation: 'Phông nền (Backdrops) là hình ảnh nền của Sân khấu, còn Trang phục (Costumes) thuộc về Nhân vật.'
    },
    {
      id: 4132,
      semester: 2,
      lesson: 'Bài 15: Tạo chương trình để diễn tả ý tưởng',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Khối lệnh "Nói [Xin chào] trong 2 giây" thuộc nhóm lệnh Hiển thị (màu tím). ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Mọi lệnh hiển thị bóng thoại, thay đổi hình dáng hay kích thước đều nằm trong nhóm Hiển thị.'
    },
    {
      id: 4133,
      semester: 2,
      lesson: 'Bài 16: Chương trình của em',
      difficulty: 'hard',
      type: 'text',
      question: 'Trong Scratch, để nhân vật lùi lại 10 bước, em nhập số ____ vào ô số của khối lệnh "di chuyển ... bước".',
      correct: '-10',
      explanation: 'Giá trị âm (-10) trong lệnh di chuyển làm nhân vật đi lùi lại ngược với hướng hiện tại.'
    },
    {
      id: 4134,
      semester: 2,
      lesson: 'Bài 16: Chương trình của em',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Để chú mèo di chuyển qua lại trên sân khấu mãi mãi không dừng cho đến khi bấm nút đỏ, em đặt khối di chuyển vào bên trong khối lệnh nào?',
      options: [
        'Đợi 1 giây',
        'Liên tục (Forever)',
        'Nói Xin chào',
        'Âm thanh Meow'
      ],
      correct: 1,
      explanation: 'Vòng lặp "Liên tục" trong nhóm Điều khiển cho phép hành động lặp lại không ngừng.'
    },
    {
      id: 4135,
      semester: 2,
      lesson: 'Bài 16: Chương trình của em',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi lập trình câu chuyện có hai nhân vật (ví dụ Mèo và Chó) cùng trò chuyện, ta cần làm gì?',
      options: [
        'Chỉ viết lệnh cho 1 nhân vật duy nhất',
        'Viết kịch bản lệnh riêng cho từng nhân vật và căn thời gian "đợi ... giây" hợp lí',
        'Xóa bớt một nhân vật đi',
        'Tắt âm thanh máy tính'
      ],
      correct: 1,
      explanation: 'Mỗi nhân vật có vùng lập trình riêng; sử dụng lệnh "đợi" giúp các nhân vật đối đáp nhịp nhàng.'
    },
    {
      id: 4136,
      semester: 1,
      lesson: 'Bài 1: Phần cứng và phần mềm',
      difficulty: 'easy',
      type: 'match',
      question: 'Phân loại các thành phần sau thuộc Phần cứng hay Phần mềm:',
      leftItems: ['Màn hình và Chuột', 'Phần mềm Word', 'Hệ điều hành Windows'],
      rightItems: ['Phần mềm ứng dụng', 'Phần mềm hệ thống', 'Phần cứng máy tính'],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'Màn hình, chuột là thiết bị vật lí (Phần cứng); Word và Windows là chương trình (Phần mềm).'
    },
    {
      id: 4137,
      semester: 1,
      lesson: 'Bài 2: Gõ bàn phím đúng cách',
      difficulty: 'medium',
      type: 'text',
      question: 'Hai ngón trỏ của hai bàn tay đặt lên hai phím có gờ nổi trên hàng phím cơ sở là phím F và phím ____.',
      questionVisual: 'keyboard',
      correct: 'j',
      explanation: 'Trên hàng phím cơ sở, phím F (tay trái) và phím J (tay phải) có gai nổi làm điểm chuẩn.'
    },
    {
      id: 4138,
      semester: 1,
      lesson: 'Bài 2: Gõ bàn phím đúng cách',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Gõ bàn phím bằng 10 ngón đúng cách giúp mắt không phải cúi nhìn xuống phím liên tục, tránh mỏi cổ và đau mắt. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Gõ 10 ngón giúp gõ nhanh hơn và giữ tư thế đầu, mắt thoải mái.'
    },
    {
      id: 4139,
      semester: 1,
      lesson: 'Bài 3: Thông tin trên trang web',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi sử dụng Internet, hành vi nào sau đây là tác hại của việc truy cập các trang web xấu, độc hại?',
      questionVisual: 'hazard',
      options: [
        'Mở rộng kiến thức khoa học tự nhiên',
        'Có thể bị ảnh hưởng suy nghĩ lệch lạc, lừa đảo, dụ dỗ hoặc lãng phí thời gian học tập',
        'Rèn luyện kĩ năng gõ bàn phím',
        'Tìm được từ điển tiếng Anh'
      ],
      correct: 1,
      explanation: 'Trang web xấu có thể gây hại tâm lí, lừa đảo hoặc làm mất an toàn thông tin cá nhân.'
    },
    {
      id: 4140,
      semester: 1,
      lesson: 'Bài 4: Tìm kiếm thông tin trên Internet',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trình tự 4 bước tìm kiếm thông tin trên Internet bằng máy tìm kiếm là gì?',
      options: [
        'Mở trình duyệt -> Truy cập máy tìm kiếm -> Gõ từ khóa và nhấn Enter -> Chọn kết quả phù hợp',
        'Tắt máy tính -> Mở trình duyệt -> Vẽ tranh',
        'Gõ từ khóa -> Tắt trình duyệt -> Chờ đợi',
        'Mở Word -> Gõ từ khóa -> Lưu tệp'
      ],
      correct: 0,
      explanation: '4 bước tìm kiếm chuẩn: Mở trình duyệt web -> Vào trang tìm kiếm (như google.com) -> Nhập từ khóa -> Xem kết quả.'
    },
    {
      id: 4141,
      semester: 1,
      lesson: 'Bài 5: Thao tác với tệp và thư mục',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Hậu quả nào có thể xảy ra nếu em thao tác nhầm (xóa nhầm hoặc di chuyển nhầm) các tệp và thư mục trên máy tính?',
      options: [
        'Mất dữ liệu quan trọng, đảo lộn trật tự lưu trữ hoặc gây lỗi phần mềm, treo máy',
        'Máy tính tự động nâng cấp nhanh gấp đôi',
        'Không có bất kì ảnh hưởng nào',
        'Bàn phím phát sáng đẹp hơn'
      ],
      correct: 0,
      explanation: 'Cần kiểm tra kĩ tên tệp/thư mục trước khi xóa hoặc di chuyển để tránh mất thông tin và lỗi hệ thống.'
    },
    {
      id: 4142,
      semester: 1,
      lesson: 'Bài 6: Sử dụng phần mềm khi được phép',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Phần mềm nào sau đây là phần mềm KHÔNG miễn phí (cần mua bản quyền để sử dụng hợp pháp)?',
      questionVisual: 'word',
      options: ['Unikey', 'Scratch 3', 'Microsoft Word', 'Kiran’s Typing Tutor'],
      correct: 2,
      explanation: 'Microsoft Word và PowerPoint thuộc bộ phần mềm thương mại có bản quyền, không phải phần mềm miễn phí.'
    },
    {
      id: 4143,
      semester: 1,
      lesson: 'Bài 5: Thao tác với tệp và thư mục',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khác biệt lớn nhất giữa Sao chép (Copy) và Di chuyển (Move/Cut) một tệp từ thư mục A sang thư mục B là gì?',
      options: [
        'Sao chép vẫn giữ lại bản gốc ở thư mục A; Di chuyển thì tệp không còn ở thư mục A nữa',
        'Sao chép làm mất tệp ở cả A và B',
        'Di chuyển tạo ra 2 tệp giống nhau ở cả A và B',
        'Hai lệnh này giống hệt nhau'
      ],
      correct: 0,
      explanation: 'Copy nhân bản tệp sang nơi mới; Move/Cut chuyển hẳn tệp sang vị trí mới.'
    },
    {
      id: 4144,
      semester: 2,
      lesson: 'Bài 11: Chỉnh sửa văn bản',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong phần mềm soạn thảo văn bản Word, để chèn một bức ảnh minh họa từ máy tính vào văn bản, em chọn thẻ nào?',
      questionVisual: 'word',
      options: ['Thẻ Insert -> Pictures', 'Thẻ View -> Zoom', 'Thẻ File -> Close', 'Thẻ Transitions'],
      correct: 0,
      explanation: 'Thẻ Insert chứa các công cụ chèn đối tượng; chọn Pictures để chèn ảnh vào văn bản.'
    },
    {
      id: 4145,
      semester: 2,
      lesson: 'Bài 12A: Thực hành đa phương tiện',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Phần mềm nào có sẵn trên hệ điều hành Windows giúp em nghe nhạc và xem video học tập?',
      questionVisual: 'speaker',
      options: ['Windows Media Player', 'Unikey', 'Paint', 'File Explorer'],
      correct: 0,
      explanation: 'Windows Media Player là trình phát đa phương tiện dùng để mở các tệp âm thanh và video.'
    },
    {
      id: 4146,
      semester: 1,
      lesson: 'Bài 1: Phần cứng và phần mềm',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Phần cứng và phần mềm gắn bó chặt chẽ không thể tách rời; thiếu phần mềm thì phần cứng không thể hoạt động phục vụ người dùng. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Phần cứng là thân xác vật lí còn phần mềm là chương trình điều khiển, cả hai kết hợp giúp máy tính làm việc.'
    },
    {
      id: 4147,
      semester: 1,
      lesson: 'Bài 2: Gõ bàn phím đúng cách',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Ngoài phần mềm Kiran’s Typing Tutor, em có thể thực hành gõ các đoạn văn bản ngắn trực tiếp trên phần mềm đơn giản nào có sẵn trong Windows?',
      questionVisual: 'keyboard',
      options: ['Notepad', 'Windows Media Player', 'Paint', 'Scratch'],
      correct: 0,
      explanation: 'Notepad là trình soạn thảo văn bản đơn giản rất thuận tiện để luyện gõ 10 ngón.'
    },
    {
      id: 4148,
      semester: 1,
      lesson: 'Bài 3: Thông tin trên trang web',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trên một trang web (siêu văn bản) thường chứa kết hợp những dạng thông tin nào?',
      questionVisual: 'edge',
      options: [
        'Văn bản (chữ), hình ảnh, âm thanh, video và siêu liên kết',
        'Chỉ duy nhất các con số 0 và 1',
        'Chỉ có văn bản đen trắng không có hình ảnh',
        'Chỉ có tệp nhạc MP3'
      ],
      correct: 0,
      explanation: 'Trang web kết hợp đa dạng chữ, hình ảnh, âm thanh, video cùng các siêu liên kết dẫn đến trang khác.'
    },
    {
      id: 4149,
      semester: 1,
      lesson: 'Bài 3: Thông tin trên trang web',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Khi di chuyển con trỏ chuột lên một siêu liên kết (Hyperlink), con trỏ chuột thường biến đổi thành hình bàn tay chỉ. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Hình bàn tay báo hiệu vị trí đó là siêu liên kết có thể nháy chuột để mở nội dung liên quan.'
    },
    {
      id: 4150,
      semester: 1,
      lesson: 'Bài 4: Tìm kiếm thông tin trên Internet',
      difficulty: 'easy',
      type: 'text',
      question: 'Để tìm kiếm thông tin trên Internet bằng từ khóa, em truy cập vào máy tìm kiếm (Search Engine) phổ biến như ____.com hoặc bing.com.',
      correct: 'google',
      explanation: 'Google (google.com) và Bing (bing.com) là những máy tìm kiếm thông tin rất phổ biến trên Internet.'
    },
    {
      id: 4151,
      semester: 1,
      lesson: 'Bài 4: Tìm kiếm thông tin trên Internet',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Để tìm thông tin về cách trồng hoa hồng trong chậu đạt kết quả chính xác và ít nhiễu nhất, em nên gõ từ khóa nào vào máy tìm kiếm?',
      options: [
        'cách trồng hoa hồng trong chậu',
        'hoa đẹp',
        'cây cối',
        'làm vườn buổi sáng'
      ],
      correct: 0,
      explanation: 'Từ khóa ngắn gọn, đúng trọng tâm nội dung cần tìm giúp máy tìm kiếm trả về kết quả chính xác nhất.'
    },
    {
      id: 4152,
      semester: 1,
      lesson: 'Bài 5: Thao tác với tệp và thư mục',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối thao tác quản lí tệp/thư mục trong thẻ Home với tác dụng đúng:',
      leftItems: ['Copy rồi Paste', 'Move to (hoặc Cut rồi Paste)', 'Rename'],
      rightItems: [
        'Đặt lại tên tệp hoặc thư mục',
        'Tạo bản sao mới mà vẫn giữ nguyên bản gốc',
        'Chuyển hẳn sang vị trí mới, vị trí cũ không còn'
      ],
      correct: { 0: 1, 1: 2, 2: 0 },
      explanation: 'Copy giữ bản gốc; Move/Cut chuyển sang nơi mới; Rename đổi tên.'
    },
    {
      id: 4153,
      semester: 1,
      lesson: 'Bài 6: Sử dụng phần mềm khi được phép',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Sử dụng phần mềm bẻ khóa (crack) không chỉ vi phạm bản quyền mà còn khiến máy tính dễ nhiễm virus và mất an toàn dữ liệu. ĐÚNG hay SAI?',
      questionVisual: 'hazard',
      correct: true,
      explanation: 'Đúng! Phần mềm bẻ khóa thường bị cài mã độc và vi phạm quyền sở hữu trí tuệ của tác giả.'
    },
    {
      id: 4154,
      semester: 1,
      lesson: 'Bài 6: Sử dụng phần mềm khi được phép',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Vì sao chúng ta nên sử dụng phần mềm miễn phí hoặc phần mềm có bản quyền hợp pháp?',
      options: [
        'Đảm bảo an toàn tránh virus, tôn trọng công sức tác giả, không vi phạm pháp luật và được hỗ trợ cập nhật',
        'Để máy tính nhanh hết pin hơn',
        'Để làm mất hết các tệp văn bản cũ',
        'Vì phần mềm có bản quyền không bao giờ chạy được'
      ],
      correct: 0,
      explanation: 'Dùng phần mềm hợp pháp vừa an toàn cho máy tính vừa thể hiện văn hóa tôn trọng bản quyền.'
    },
    {
      id: 4155,
      semester: 1,
      lesson: 'Bài 7: Tạo bài trình chiếu',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Để gõ được tiếng Việt có dấu trên máy tính bằng phần mềm Unikey, em cần thiết lập bảng mã nào và bật biểu tượng gì ở khay hệ thống?',
      options: [
        'Bảng mã Unicode và bật biểu tượng chữ V màu đỏ',
        'Bảng mã Unicode và để biểu tượng chữ E màu xanh',
        'Chỉ bật phím Caps Lock',
        'Không cần bật phần mềm hỗ trợ gõ tiếng Việt'
      ],
      correct: 0,
      explanation: 'Unikey dùng bảng mã Unicode phổ biến; biểu tượng chữ V màu đỏ là chế độ gõ tiếng Việt, chữ E là tiếng Anh.'
    },
    {
      id: 4156,
      semester: 1,
      lesson: 'Bài 7: Tạo bài trình chiếu',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối cách gõ theo kiểu Telex với chữ cái tiếng Việt tương ứng:',
      leftItems: ['Gõ aw', 'Gõ ow', 'Gõ dd'],
      rightItems: ['Chữ ơ', 'Chữ đ', 'Chữ ă'],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'Theo quy tắc Telex: aw = ă, ow = ơ, uw = ư, dd = đ, aa = â, ee = ê, oo = ô.'
    },
    {
      id: 4157,
      semester: 1,
      lesson: 'Bài 7: Tạo bài trình chiếu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Theo kiểu gõ Telex, để gõ từ "tiếng Việt" có dấu sắc và dấu nặng, em lần lượt dùng hai phím dấu thanh nào?',
      options: ['Phím s (sắc) và phím j (nặng)', 'Phím f (sắc) và phím r (nặng)', 'Phím x (sắc) và phím s (nặng)', 'Phím 1 và phím 5'],
      correct: 0,
      explanation: 'Trong kiểu gõ Telex: s = sắc, f = huyền, r = hỏi, x = ngã, j = nặng, z = xóa dấu.'
    },
    {
      id: 4158,
      semester: 1,
      lesson: 'Bài 8: Định dạng văn bản trên trang chiếu',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Để mở lại một tệp bài trình chiếu PowerPoint đã lưu từ buổi học trước, em chọn thẻ File rồi chọn lệnh nào?',
      questionVisual: 'powerpoint',
      options: ['Open', 'New', 'Save As', 'Close'],
      correct: 0,
      explanation: 'Lệnh File -> Open dùng để tìm và mở tệp bài trình chiếu đã lưu sẵn trên máy tính.'
    },
    {
      id: 4159,
      semester: 1,
      lesson: 'Bài 8: Định dạng văn bản trên trang chiếu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi chọn màu chữ và màu nền cho trang chiếu PowerPoint, nguyên tắc thẩm mĩ nào giúp người xem dễ đọc nhất?',
      questionVisual: 'powerpoint',
      options: [
        'Màu chữ và màu nền có độ tương phản rõ rệt, hài hòa (ví dụ chữ sẫm trên nền sáng)',
        'Chọn màu chữ giống hệt màu nền',
        'Mỗi chữ một màu chói mắt trên nền hoa văn rối rắm',
        'Đặt cỡ chữ thật nhỏ dưới 8 pt'
      ],
      correct: 0,
      explanation: 'Sự tương phản rõ ràng và hài hòa giữa màu chữ và màu nền giúp bài trình chiếu dễ đọc, chuyên nghiệp.'
    },
    {
      id: 4160,
      semester: 1,
      lesson: 'Bài 8: Định dạng văn bản trên trang chiếu',
      difficulty: 'medium',
      type: 'text',
      question: 'Trong thẻ Home -> nhóm Paragraph của PowerPoint, nút lệnh có tên ____ (dấu chấm đầu dòng) giúp tạo danh sách liệt kê gọn gàng.',
      questionVisual: 'powerpoint',
      correct: 'bullets',
      acceptedAnswers: ['bullets', 'bullet'],
      explanation: 'Nút lệnh Bullets giúp tạo các kí hiệu đầu dòng cho từng ý liệt kê trên trang chiếu.'
    },
    {
      id: 4161,
      semester: 1,
      lesson: 'Bài 9: Hiệu ứng chuyển trang chiếu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi muốn xóa bỏ hiệu ứng chuyển trang chiếu đã đặt cho một trang trong thẻ Transitions, em chọn tùy chọn nào?',
      questionVisual: 'powerpoint',
      options: ['None', 'Fade', 'Push', 'Wipe'],
      correct: 0,
      explanation: 'Chọn None ở đầu danh sách hiệu ứng trong thẻ Transitions để gỡ bỏ hiệu ứng chuyển trang.'
    },
    {
      id: 4162,
      semester: 1,
      lesson: 'Bài 9: Hiệu ứng chuyển trang chiếu',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Sau khi chọn hiệu ứng chuyển trang trong thẻ Transitions, nút lệnh nào cho phép chỉnh hướng chuyển động của hiệu ứng (ví dụ từ trái sang hoặc từ trên xuống)?',
      questionVisual: 'powerpoint',
      options: ['Effect Options', 'Font Color', 'Bullets', 'New Slide'],
      correct: 0,
      explanation: 'Nút Effect Options nằm bên cạnh danh sách hiệu ứng cho phép tùy chỉnh hướng hoặc cách chạy hiệu ứng.'
    },
    {
      id: 4163,
      semester: 2,
      lesson: 'Bài 10: Phần mềm soạn thảo văn bản',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong cửa sổ phần mềm soạn thảo văn bản Microsoft Word, vạch đứng nhấp nháy trên trang giấy trắng được gọi là gì?',
      questionVisual: 'word',
      options: [
        'Con trỏ soạn thảo (chỉ vị trí kí tự sẽ xuất hiện khi gõ)',
        'Nút phóng to cửa sổ',
        'Thanh cuộn dọc',
        'Khung hình ảnh'
      ],
      correct: 0,
      explanation: 'Con trỏ soạn thảo là vạch đứng nhấp nháy xác định vị trí chèn chữ khi em gõ bàn phím.'
    },
    {
      id: 4164,
      semester: 2,
      lesson: 'Bài 10: Phần mềm soạn thảo văn bản',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Cách đặt dấu câu (dấu chấm, dấu phẩy) và dấu cách đúng quy tắc soạn thảo văn bản trong Word là gì?',
      questionVisual: 'word',
      options: [
        'Dấu câu đặt sát ngay sau chữ đứng trước, rồi mới gõ một dấu cách trước chữ tiếp theo',
        'Gõ một dấu cách trước dấu phẩy rồi viết liền chữ sau',
        'Giữa hai từ gõ liên tiếp 3 dấu cách cho thoáng',
        'Không bao giờ dùng dấu cách'
      ],
      correct: 0,
      explanation: 'Quy tắc chuẩn: giữa hai từ chỉ có 1 dấu cách; các dấu phẩy, dấu chấm đặt sát chữ đứng trước và cách chữ đứng sau.'
    },
    {
      id: 4165,
      semester: 2,
      lesson: 'Bài 10: Phần mềm soạn thảo văn bản',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khi soạn thảo văn bản, em nhấn phím Enter để xuống dòng và bắt đầu một đoạn văn bản mới. ĐÚNG hay SAI?',
      questionVisual: 'keyboard',
      correct: true,
      explanation: 'Đúng! Phím Enter kết thúc đoạn hiện tại và đưa con trỏ soạn thảo xuống đầu dòng mới.'
    },
    {
      id: 4166,
      semester: 2,
      lesson: 'Bài 11: Chỉnh sửa văn bản',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trước khi thực hiện sao chép, di chuyển hoặc đổi phông chữ cho một đoạn văn bản trong Word, em cần làm thao tác nào trước tiên?',
      questionVisual: 'word',
      options: [
        'Chọn (bôi đen) phần văn bản đó',
        'Đóng cửa sổ Word lại',
        'Nhấn phím Backspace xóa hết đoạn văn',
        'Tắt nguồn màn hình'
      ],
      correct: 0,
      explanation: 'Phải chọn (bôi đen) đoạn văn bản cần tác động thì các lệnh Copy, Cut hoặc định dạng mới có hiệu lực.'
    },
    {
      id: 4167,
      semester: 2,
      lesson: 'Bài 11: Chỉnh sửa văn bản',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Lệnh File -> Save lưu đè những thay đổi vào tệp văn bản hiện tại, còn File -> Save As dùng để lưu thành một bản sao với tên tệp hoặc thư mục khác. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Save As rất hữu ích khi em muốn giữ nguyên tệp gốc và tạo thêm phiên bản chỉnh sửa mới.'
    },
    {
      id: 4168,
      semester: 2,
      lesson: 'Bài 11: Chỉnh sửa văn bản',
      difficulty: 'medium',
      type: 'text',
      question: 'Trong phần mềm soạn thảo văn bản, tổ hợp phím tắt Ctrl + ____ dùng để cắt (Cut) đoạn văn bản đã chọn nhằm di chuyển sang vị trí mới.',
      correct: 'x',
      explanation: 'Ctrl + X là phím tắt của lệnh Cut (Cắt), kết hợp với Ctrl + V (Paste) để di chuyển văn bản.'
    },
    {
      id: 4169,
      semester: 2,
      lesson: 'Bài 12A: Thực hành đa phương tiện',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Những loại tệp nào sau đây thuộc nhóm tệp đa phương tiện mà em có thể mở bằng phần mềm Windows Media Player?',
      questionVisual: 'speaker',
      options: [
        'Tệp âm thanh (bài hát, bản thu âm) và tệp video (phim hoạt hình, tư liệu bài học)',
        'Chỉ có tệp bảng tính',
        'Chỉ có phím bấm vật lí',
        'Chỉ có tệp văn bản Word'
      ],
      correct: 0,
      explanation: 'Tệp đa phương tiện phổ biến gồm âm thanh và video được mở phát qua Windows Media Player.'
    },
    {
      id: 4170,
      semester: 2,
      lesson: 'Bài 12A: Thực hành đa phương tiện',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Để mở một tệp video bằng phần mềm Windows Media Player, thao tác nháy chuột phải nào sau đây là đúng?',
      options: [
        'Nháy nút phải chuột vào tệp -> chọn Open with -> chọn Windows Media Player',
        'Nháy nút phải chuột vào tệp -> chọn Delete',
        'Nháy nút phải chuột vào tệp -> chọn Rename',
        'Kéo tệp vào thùng rác Recycle Bin'
      ],
      correct: 0,
      explanation: 'Menu ngữ cảnh Open with cho phép chọn chính xác phần mềm Windows Media Player để phát tệp.'
    },
    {
      id: 4171,
      semester: 2,
      lesson: 'Bài 12A: Thực hành đa phương tiện',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối nút điều khiển trên trình phát Windows Media Player với chức năng tương ứng:',
      leftItems: ['Play / Pause', 'Repeat', 'Full screen'],
      rightItems: [
        'Phóng to video ra toàn bộ màn hình',
        'Phát hoặc tạm dừng phát video, âm thanh',
        'Bật hoặc tắt chế độ phát lặp lại tự động'
      ],
      correct: { 0: 1, 1: 2, 2: 0 },
      explanation: 'Play/Pause để phát/tạm dừng; Repeat để lặp lại; Full screen để xem toàn màn hình.'
    },
    {
      id: 4172,
      semester: 2,
      lesson: 'Bài 12A: Thực hành đa phương tiện',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khi đang xem video trên Windows Media Player, em có thể kéo chấm tròn trên thanh tiến trình để tua lùi xem lại hoặc tua nhanh tới đoạn mong muốn. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Thanh tiến trình hiển thị thời gian phát và cho phép tua nhanh hoặc lùi dễ dàng.'
    },
    {
      id: 4173,
      semester: 2,
      lesson: 'Bài 12B: Phần mềm luyện gõ bàn phím',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong phần mềm Kiran’s Typing Tutor, mục "Kids Typing" gồm 3 chủ đề luyện gõ từ vựng nào?',
      questionVisual: 'keyboard',
      options: [
        'Capitals (chữ cái viết hoa), Words (từ đơn giản) và Colours (tên màu sắc)',
        'Audio, Video và Paint',
        'Word, Excel và PowerPoint',
        'Chuột trái, chuột phải và con lăn'
      ],
      correct: 0,
      explanation: 'Kids Typing có 3 chủ đề giúp học sinh vừa luyện gõ 10 ngón vừa làm quen từ vựng tiếng Anh: Capitals, Words và Colours.'
    },
    {
      id: 4174,
      semester: 2,
      lesson: 'Bài 12B: Phần mềm luyện gõ bàn phím',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong mục Typing Practice của Kiran’s Typing Tutor, khóa học "NumericKeys-Qwerty" (từ bài số 31 trở đi) dùng để luyện gõ hàng phím nào?',
      questionVisual: 'keyboard',
      options: [
        'Hàng phím số và các kí hiệu đặc biệt ở phần trên của phím',
        'Chỉ luyện gõ phím dấu cách',
        'Chỉ luyện gõ hàng phím dưới',
        'Chỉ luyện sử dụng chuột'
      ],
      correct: 0,
      explanation: 'NumericKeys-Qwerty giúp em làm quen và luyện thành thạo hàng phím số cùng phím Shift.'
    },
    {
      id: 4175,
      semester: 2,
      lesson: 'Bài 12B: Phần mềm luyện gõ bàn phím',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Khi cần gõ chữ cái viết hoa nằm ở nửa bên trái bàn phím (như chữ A hoặc Q), em dùng ngón út của bàn tay PHẢI giữ phím Shift. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Quy tắc chuẩn là giữ phím Shift bằng ngón út của bàn tay đối diện.'
    },
    {
      id: 4176,
      semester: 2,
      lesson: 'Bài 12B: Phần mềm luyện gõ bàn phím',
      difficulty: 'easy',
      type: 'text',
      question: 'Trong mục Kids Typing của phần mềm Kiran’s Typing Tutor, chủ đề dùng để luyện gõ các chữ cái viết hoa có tên tiếng Anh là ____.',
      correct: 'capitals',
      explanation: 'Chủ đề Capitals luyện gõ các chữ cái viết hoa kết hợp phím Shift.'
    },
    {
      id: 4177,
      semester: 2,
      lesson: 'Bài 13: Chơi với máy tính (Scratch)',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Để mở một trò chơi hoặc dự án Scratch đã lưu sẵn trong máy tính, em chọn menu Tập tin (File) rồi nháy vào lệnh nào?',
      options: [
        'Mở từ máy tính (Load from your computer)',
        'Tạo mới (New)',
        'Xóa nhân vật',
        'Thay đổi phông nền'
      ],
      correct: 0,
      explanation: 'Tập tin -> Mở từ máy tính giúp tải tệp dự án Scratch (.sb3) vào giao diện để chạy thử hoặc chỉnh sửa.'
    },
    {
      id: 4178,
      semester: 2,
      lesson: 'Bài 13: Chơi với máy tính (Scratch)',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Trong giao diện Scratch, nháy vào nút Hình tròn màu đỏ bên cạnh lá cờ xanh sẽ dừng toàn bộ chương trình đang chạy. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Lá cờ xanh bắt đầu chạy chương trình, còn nút tròn đỏ dùng để dừng lại.'
    },
    {
      id: 4179,
      semester: 2,
      lesson: 'Bài 14: Khám phá môi trường lập trình trực quan',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Để sử dụng các khối lệnh "Xóa tất cả", "đặt bút", "nhấc bút" giúp nhân vật vẽ hình trên sân khấu Scratch, em cần nháy nút nào ở góc dưới bên trái?',
      options: [
        'Nút Thêm phần mở rộng -> chọn Bút vẽ (Pen)',
        'Nút Thùng rác',
        'Nút Lá cờ xanh',
        'Nút Quả cầu ngôn ngữ'
      ],
      correct: 0,
      explanation: 'Nhóm lệnh Bút vẽ (Pen) được thêm thông qua nút Thêm phần mở rộng ở góc dưới bên trái màn hình.'
    },
    {
      id: 4180,
      semester: 2,
      lesson: 'Bài 14: Khám phá môi trường lập trình trực quan',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong khu vực lập trình của Scratch, muốn xóa một khối lệnh thừa không dùng nữa, em làm cách nào nhanh nhất?',
      options: [
        'Kéo khối lệnh đó thả ngược trở lại vùng bảng chọn khối lệnh bên trái',
        'Tắt máy tính khởi động lại',
        'Đổi tên nhân vật thành chữ Xóa',
        'Nháy vào nút Lá cờ xanh'
      ],
      correct: 0,
      explanation: 'Kéo thả khối lệnh về lại bảng danh sách khối lệnh (hoặc nháy chuột phải chọn Xóa khối) sẽ xóa khối lệnh đó.'
    },
    {
      id: 4181,
      semester: 2,
      lesson: 'Bài 15: Tạo chương trình để diễn tả ý tưởng',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khối lệnh "bật lại nếu chạm cạnh" (If on edge, bounce) giúp nhân vật hoạt động như thế nào trên sân khấu Scratch?',
      options: [
        'Khi đi chạm tới mép sân khấu, nhân vật sẽ quay hướng trở vào trong mà không bị đi khuất ra ngoài',
        'Nhân vật biến mất hoàn toàn',
        'Sân khấu đổi màu đen',
        'Chương trình tự động kết thúc'
      ],
      correct: 0,
      explanation: 'Lệnh "bật lại nếu chạm cạnh" giúp nhân vật luôn di chuyển trong phạm vi sân khấu.'
    },
    {
      id: 4182,
      semester: 2,
      lesson: 'Bài 15: Tạo chương trình để diễn tả ý tưởng',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Để xóa nhân vật chú mèo mặc định và thay bằng một nhân vật khác trong Scratch, em làm thế nào?',
      options: [
        'Nháy vào biểu tượng thùng rác trên khung nhân vật Mèo rồi nhấn nút Chọn một nhân vật',
        'Tô trắng chú mèo bằng bút vẽ',
        'Nháy nút phóng to sân khấu',
        'Bấm phím Esc liên tục'
      ],
      correct: 0,
      explanation: 'Biểu tượng thùng rác góc trên khung nhân vật dùng để xóa nhân vật, nút hình đầu mèo "+" dùng để thêm nhân vật mới.'
    },
    {
      id: 4183,
      semester: 2,
      lesson: 'Bài 15: Tạo chương trình để diễn tả ý tưởng',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối khái niệm trong Scratch với ý nghĩa tương ứng:',
      leftItems: ['Sân khấu (Stage)', 'Nhân vật (Sprite)', 'Trang phục (Costumes)'],
      rightItems: [
        'Các hình dáng khác nhau giúp cùng một nhân vật tạo hiệu ứng cử động',
        'Đối tượng được lập trình để di chuyển, nói, tương tác',
        'Khung hình hiển thị bối cảnh và phần trình diễn chương trình'
      ],
      correct: { 0: 2, 1: 1, 2: 0 },
      explanation: 'Stage: sân khấu; Sprite: nhân vật; Costumes: các trang phục/tư thế của nhân vật.'
    },
    {
      id: 4184,
      semester: 2,
      lesson: 'Bài 16: Chương trình của em',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khối lệnh "lướt trong 1 giây tới vị trí ngẫu nhiên" khác với "đi tới vị trí ngẫu nhiên" ở điểm nào?',
      options: [
        'Lệnh "lướt" giúp ta nhìn thấy quá trình nhân vật trượt mượt mà trên sân khấu, còn "đi tới" làm nhân vật xuất hiện ngay lập tức',
        'Lệnh "lướt" xóa nhân vật khỏi sân khấu',
        'Lệnh "đi tới" mất 10 giây mới chạy',
        'Hai khối lệnh hoàn toàn không khác gì nhau'
      ],
      correct: 0,
      explanation: '"Lướt trong ... giây" thực hiện chuyển động liên tục trong khoảng thời gian đã đặt nên dễ quan sát đường đi.'
    },
    {
      id: 4185,
      semester: 2,
      lesson: 'Bài 16: Chương trình của em',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khối lệnh "đi tới <tên nhân vật khác>" giúp một nhân vật luôn di chuyển bám theo vị trí của nhân vật kia trên sân khấu Scratch. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Nhờ lệnh này, em có thể lập trình nhân vật này đuổi theo hoặc gắn kèm với nhân vật khác.'
    },
    {
      id: 4186,
      semester: 1,
      lesson: 'Bài 1: Phần cứng và phần mềm',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Nếu thiếu một trong hai thành phần phần cứng hoặc phần mềm thì máy tính có hoạt động được không?',
      options: [
        'Có, phần cứng tự hoạt động được mà không cần phần mềm',
        'Có, phần mềm tự chạy ngoài màn hình mà không cần phần cứng',
        'Không, máy tính cần cả phần cứng và phần mềm kết hợp mới hoạt động được',
        'Chỉ cần có chuột là máy tính hoạt động đầy đủ'
      ],
      correct: 2,
      explanation: 'Phần mềm lưu trữ trong phần cứng và điều khiển phần cứng hoạt động; thiếu một trong hai thì máy tính không thể hoạt động.'
    },
    {
      id: 4187,
      semester: 1,
      lesson: 'Bài 5: Thao tác với tệp và thư mục',
      difficulty: 'medium',
      type: 'match',
      question: 'Hãy nối thao tác với tệp, thư mục ở cột trái với nút lệnh tương ứng ở cột phải.',
      leftItems: [
        'Sao chép tệp hoặc thư mục',
        'Xoá tệp hoặc thư mục',
        'Đổi tên tệp hoặc thư mục',
        'Tạo thư mục mới'
      ],
      rightItems: [
        'Delete',
        'Rename',
        'New folder',
        'Copy'
      ],
      correct: { 0: 3, 1: 0, 2: 1, 3: 2 },
      explanation: 'Copy (sao chép), Delete (xoá), Rename (đổi tên) và New folder (tạo thư mục mới).'
    },
    {
      id: 4188,
      semester: 1,
      lesson: 'Bài 7: Tạo bài trình chiếu',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi tạo bài trình chiếu mới để giới thiệu về trường lớp, trang đầu tiên thường được dùng làm trang gì?',
      questionVisual: 'powerpoint',
      options: [
        'Trang tiêu đề (chứa tên chủ đề, người thực hiện)',
        'Trang kết thúc bài thuyết trình',
        'Trang nội dung chi tiết số 1',
        'Trang danh mục hình ảnh'
      ],
      correct: 0,
      explanation: 'Trang chiếu đầu tiên của bài trình chiếu thường là trang tiêu đề ghi rõ tên chủ đề và tên người/nhóm thực hiện.'
    },
    {
      id: 4189,
      semester: 1,
      lesson: 'Bài 9: Hiệu ứng chuyển trang chiếu',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khi làm bài trình chiếu gồm nhiều trang, nên chọn mỗi trang một hiệu ứng chuyển động thật mạnh, kì lạ và thay đổi liên tục cho ấn tượng. ĐÚNG hay SAI?',
      questionVisual: 'powerpoint',
      correct: false,
      explanation: 'Sai! Không nên lạm dụng hiệu ứng mạnh, kì lạ vì gây rối mắt và làm người xem mất tập trung; nên chọn hiệu ứng nhẹ nhàng, thống nhất.'
    }
  ],
  congnghe: [
    // HK1: Phần 1 - Hoa và cây cảnh (Bài 1 - 6)
    {
      id: 4201,
      semester: 1,
      lesson: 'Bài 1: Lợi ích của hoa và cây cảnh',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Hoa và cây cảnh mang lại những lợi ích nào cho đời sống con người?',
      questionVisual: 'flower',
      options: [
        'Trang trí cảnh quan, làm sạch không khí và thể hiện tình cảm',
        'Chỉ để làm củi đốt',
        'Làm không khí trong nhà nóng hơn',
        'Không có lợi ích gì cho môi trường'
      ],
      correct: 0,
      explanation: 'Hoa và cây cảnh giúp làm đẹp không gian, thanh lọc không khí, tạo thư giãn và làm quà tặng ý nghĩa.'
    },
    {
      id: 4202,
      semester: 1,
      lesson: 'Bài 1: Lợi ích của hoa và cây cảnh',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Vào ban đêm, nên đặt thật nhiều chậu cây xanh trong phòng ngủ đóng kín cửa để có thêm nhiều khí ô-xi (O₂). ĐÚNG hay SAI?',
      correct: false,
      explanation: 'Sai! Ban đêm cây ngừng quang hợp và thực hiện hô hấp (hút khí O₂, thải khí CO₂), dễ gây thiếu ô-xi nếu đặt nhiều trong phòng kín.'
    },
    {
      id: 4203,
      semester: 1,
      lesson: 'Bài 1: Lợi ích của hoa và cây cảnh',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Những cây cảnh nào sau đây nổi tiếng với khả năng hấp thụ khí độc và làm sạch không khí trong nhà?',
      options: [
        'Lưỡi hổ, lan ý, kim tiền, nha đam',
        'Cây gai góc không có lá',
        'Hoa nhựa và cây giả',
        'Cỏ dại có gai độc'
      ],
      correct: 0,
      explanation: 'Các loại cây như lưỡi hổ, lan ý, nha đam, kim tiền, ngọc ngân có tác dụng thanh lọc không khí rất tốt.'
    },
    {
      id: 4204,
      semester: 1,
      lesson: 'Bài 2: Một số loại hoa và cây cảnh phổ biến',
      difficulty: 'easy',
      type: 'match',
      question: 'Nối tên loài hoa với đặc điểm đặc trưng đúng của nó:',
      leftItems: ['Hoa đào', 'Hoa mai', 'Hoa sen'],
      rightItems: [
        'Sống dưới nước (đầm, ao), nở vào mùa hè, nhị vàng',
        'Đặc trưng miền Bắc, nở mùa xuân dịp Tết',
        'Đặc trưng miền Nam, màu vàng rực rỡ dịp Tết'
      ],
      correct: { 0: 1, 1: 2, 2: 0 },
      explanation: 'Hoa đào nở mùa xuân miền Bắc; Hoa mai vàng nở mùa xuân miền Nam; Hoa sen nở mùa hè ở ao đầm.'
    },
    {
      id: 4205,
      semester: 1,
      lesson: 'Bài 2: Một số loại hoa và cây cảnh phổ biến',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Đặc điểm nhận biết của cây hoa hồng là gì?',
      questionVisual: 'flower',
      options: [
        'Sống trôi nổi trên mặt nước',
        'Thân có gai, lá xanh mép có răng cưa, nở hoa quanh năm',
        'Chỉ có một màu vàng và chỉ nở 1 ngày trong năm',
        'Không có lá, chỉ có củ dưới đất'
      ],
      correct: 1,
      explanation: 'Hoa hồng có thân nhiều gai, lá kép viền răng cưa và nở hoa quanh năm với nhiều màu sắc.'
    },
    {
      id: 4206,
      semester: 1,
      lesson: 'Bài 3: Vật liệu và dụng cụ trồng hoa, cây cảnh trong chậu',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Vì sao ở đáy chậu trồng hoa, cây cảnh thường phải có lỗ nhỏ?',
      options: [
        'Để hạt giống rơi xuống đất',
        'Để thoát nước thừa, tránh làm cây bị úng thối rễ',
        'Để trang trí cho đẹp',
        'Để sâu bọ chui vào'
      ],
      correct: 1,
      explanation: 'Lỗ ở đáy chậu giúp nước tưới dư thừa chảy ra ngoài, giữ cho rễ cây thông thoáng không bị ngập úng.'
    },
    {
      id: 4207,
      semester: 1,
      lesson: 'Bài 3: Vật liệu và dụng cụ trồng hoa, cây cảnh trong chậu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Nhóm nào sau đây đều là GIÁ THỂ thường dùng để trồng hoa, cây cảnh trong chậu?',
      options: [
        'Xơ dừa, trấu hun, mùn cưa, than bùn',
        'Sắt vụn, mảnh kính vỡ, túi ni-lông',
        'Cát biển mặn và dầu ăn',
        'Giấy vụn và hồ dán'
      ],
      correct: 0,
      explanation: 'Giá thể (xơ dừa, trấu hun, mùn cưa, than bùn...) tơi xốp, giữ ẩm và thoáng khí giúp rễ cây phát triển.'
    },
    {
      id: 4208,
      semester: 1,
      lesson: 'Bài 3: Vật liệu và dụng cụ trồng hoa, cây cảnh trong chậu',
      difficulty: 'easy',
      type: 'match',
      question: 'Nối dụng cụ trồng cây trong chậu với công dụng đúng:',
      leftItems: ['Xẻng nhỏ', 'Găng tay làm vườn', 'Bình tưới vòi hoa sen / bình xịt'],
      rightItems: [
        'Cung cấp nước nhẹ nhàng cho cây và hạt giống',
        'Xúc giá thể, đất trồng vào chậu',
        'Bảo vệ bàn tay sạch sẽ, tránh xây xước'
      ],
      correct: { 0: 1, 1: 2, 2: 0 },
      explanation: 'Xẻng nhỏ để xúc đất/giá thể; Găng tay bảo vệ tay; Bình tưới/xịt dùng để tưới nước.'
    },
    {
      id: 4209,
      semester: 1,
      lesson: 'Bài 4: Gieo hạt hoa, cây cảnh trong chậu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trước khi gieo những hạt giống có vỏ dày, cứng, người ta thường ngâm hạt trong nước ấm theo tỉ lệ pha nào để hạt nhanh nảy mầm?',
      options: [
        'Nước sôi 100°C nguyên chất',
        '2 phần nước sôi pha với 3 phần nước lạnh (ngâm 2–5 giờ)',
        'Nước đá lạnh có muối',
        'Nước xà phòng loãng'
      ],
      correct: 1,
      explanation: 'Ngâm hạt trong nước ấm (2 sôi : 3 lạnh) từ 2–5 giờ giúp làm mềm vỏ hạt và kích thích phôi nảy mầm.'
    },
    {
      id: 4210,
      semester: 1,
      lesson: 'Bài 4: Gieo hạt hoa, cây cảnh trong chậu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Sau khi gieo hạt và phủ một lớp giá thể mỏng vừa kín hạt, ta nên tưới nước bằng cách nào để hạt không bị trôi dạt?',
      options: [
        'Dội mạnh cả xô nước vào giữa chậu',
        'Dùng bình xịt tưới phun sương nhẹ vào sáng sớm hoặc chiều mát',
        'Nhúng ngập cả chậu xuống ao',
        'Không cần tưới nước'
      ],
      correct: 1,
      explanation: 'Tưới phun sương hạt nước nhỏ li ti giúp giữ ẩm đều mà không làm xói mòn hay trôi hạt giống.'
    },
    {
      id: 4211,
      semester: 1,
      lesson: 'Bài 5: Trồng hoa, cây cảnh trong chậu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi trồng cây trong chậu, vì sao ta đặt một mảnh lưới nhỏ hoặc viên sỏi to hơn lỗ thoát nước lên trên lỗ đáy chậu trước khi cho giá thể?',
      options: [
        'Để bịt kín hoàn toàn không cho nước chảy ra',
        'Để ngăn giá thể không bị trôi ra ngoài mà nước thừa vẫn thoát qua được',
        'Để làm chậu nặng hơn cho đẹp',
        'Để thay thế phân bón'
      ],
      correct: 1,
      explanation: 'Mảnh lưới hoặc sỏi lớn giữ giá thể lại trong chậu nhưng vẫn tạo khe hở cho nước dư thoát ra.'
    },
    {
      id: 4212,
      semester: 1,
      lesson: 'Bài 5: Trồng hoa, cây cảnh trong chậu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi cho giá thể vào chậu để gieo hạt hoặc trồng cây, mặt giá thể nên cách miệng chậu khoảng bao nhiêu?',
      options: ['Đầy tràn lên cao hơn miệng chậu 3 cm', 'Cách miệng chậu khoảng 2 – 5 cm', 'Chỉ đổ dày 1 cm ở đáy chậu', 'Đổ đầy 1/5 chậu'],
      correct: 1,
      explanation: 'Để mặt giá thể cách miệng chậu 2–5 cm giúp khi tưới nước không bị tràn đất ra ngoài.'
    },
    {
      id: 4213,
      semester: 1,
      lesson: 'Bài 6: Chăm sóc hoa, cây cảnh trong chậu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Nếu đặt chậu cây ở nơi thiếu ánh sáng quá lâu, cây thường có biểu hiện nào?',
      options: [
        'Thân mập mạp, lá xanh đậm và ra hoa dày đặc',
        'Thân cây yếu ớt, vươn dài, dễ đổ, lá nhạt màu hoặc vàng úa',
        'Rễ mọc ngược lên không trung',
        'Không có sự thay đổi nào'
      ],
      correct: 1,
      explanation: 'Thiếu ánh sáng làm cây không quang hợp đủ, thân vống dài yếu ớt và lá nhạt màu.'
    },
    {
      id: 4214,
      semester: 1,
      lesson: 'Bài 6: Chăm sóc hoa, cây cảnh trong chậu',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khi chăm sóc cây trong chậu, em cần thường xuyên cắt tỉa lá vàng úa, hoa tàn và bắt sâu hại lá. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Cắt tỉa cành lá héo và bắt sâu giúp cây tập trung dinh dưỡng phát triển khỏe mạnh và sạch đẹp.'
    },
    // HK2: Phần 2 - Bộ lắp ghép, mô hình & đồ chơi dân gian (Bài 7 - 12)
    {
      id: 4215,
      semester: 2,
      lesson: 'Bài 7: Bộ lắp ghép mô hình kĩ thuật',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong bộ lắp ghép mô hình kĩ thuật lớp 4, dụng cụ nào dùng để vặn hoặc tháo các con vít?',
      questionVisual: 'wrench',
      options: ['Cờ-lê', 'Tua-vít', 'Kéo', 'Thước kẻ'],
      correct: 1,
      explanation: 'Tua-vít có đầu khớp với rãnh trên đầu vít để vặn chặt hoặc tháo lỏng con vít.'
    },
    {
      id: 4216,
      semester: 2,
      lesson: 'Bài 7: Bộ lắp ghép mô hình kĩ thuật',
      difficulty: 'easy',
      type: 'match',
      question: 'Nối chi tiết, dụng cụ trong bộ lắp ghép kĩ thuật với công dụng đúng:',
      leftItems: ['Cờ-lê', 'Tua-vít', 'Thanh thẳng'],
      rightItems: [
        'Tạo bộ khung của mô hình',
        'Vặn và tháo con vít',
        'Giữ chặt đai ốc (ê-cu) khi vặn'
      ],
      correct: { 0: 2, 1: 1, 2: 0 },
      explanation: 'Cờ-lê giữ đai ốc; Tua-vít vặn vít; Thanh thẳng tạo khung mô hình.'
    },
    {
      id: 4217,
      semester: 2,
      lesson: 'Bài 7: Bộ lắp ghép mô hình kĩ thuật',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Bộ lắp ghép mô hình kĩ thuật gồm 35 loại chi tiết được chia thành 4 nhóm chính nào?',
      options: [
        'Hình tấm, Hình thanh, Chi tiết chuyển động và Chi tiết kết nối',
        'Hình tròn, Hình vuông, Hình tam giác và Hình hộp',
        'Giấy màu, Bìa cứng, Hồ dán và Kéo',
        'Pin, Mô-tơ, Đèn LED và Dây điện'
      ],
      correct: 0,
      explanation: '4 nhóm chi tiết: Hình tấm (10 loại), Hình thanh (12 loại), Chuyển động (4 loại) và Kết nối (9 loại).'
    },
    {
      id: 4218,
      semester: 2,
      lesson: 'Bài 7: Bộ lắp ghép mô hình kĩ thuật',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong bộ lắp ghép, "vòng hãm" lắp trên trục quay hoặc trục thẳng có nhiệm vụ gì?',
      options: [
        'Trang trí cho đẹp mắt',
        'Giữ cố định vị trí, ngăn bánh xe hoặc thanh ghép bị tuột khỏi trục',
        'Thay thế tua-vít',
        'Tạo ra điện năng'
      ],
      correct: 1,
      explanation: 'Vòng hãm khóa chặn hai bên giúp bánh xe hay thanh ghép không bị xê dịch hoặc rơi ra ngoài.'
    },
    {
      id: 4219,
      semester: 2,
      lesson: 'Bài 7: Bộ lắp ghép mô hình kĩ thuật',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Để ghép chặt hai thanh thẳng lại với nhau bằng mối ghép cố định, em cần tối thiểu bộ chi tiết nào?',
      options: ['1 con vít và 1 đai ốc', '1 chiếc đinh ghim', 'Chỉ cần 1 con vít không cần đai ốc', 'Hồ dán giấy'],
      correct: 0,
      explanation: 'Xỏ vít qua lỗ của hai thanh rồi vặn đai ốc chặn ở đầu kia để giữ chặt mối ghép.'
    },
    {
      id: 4220,
      semester: 2,
      lesson: 'Bài 7: Bộ lắp ghép mô hình kĩ thuật',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Cách bảo quản bộ lắp ghép mô hình kĩ thuật tốt nhất sau khi thực hành xong là gì?',
      options: [
        'Đổ chung tất cả chi tiết vào một túi ni-lông',
        'Tháo gọn, đếm đủ và phân loại từng chi tiết vào đúng ngăn hộp đựng',
        'Để rơi vãi trên bàn học',
        'Vứt bỏ các con vít nhỏ'
      ],
      correct: 1,
      explanation: 'Phân loại vào từng ngăn hộp giúp bảo quản đầy đủ chi tiết và dễ tìm cho bài học sau.'
    },
    {
      id: 4221,
      semester: 2,
      lesson: 'Bài 8: Lắp ghép mô hình bập bênh',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Mô hình bập bênh trong bộ lắp ghép gồm 3 bộ phận chính nào?',
      options: [
        'Đầu, thân và 4 bánh xe',
        'Chân đế, Trục quay và Thanh đòn cùng ghế ngồi',
        'Khung xe, động cơ và nguồn pin',
        'Cánh, thân và mỏ nhọn'
      ],
      correct: 1,
      explanation: 'Mô hình bập bênh gồm 3 bộ phận: Chân đế, Trục quay (trục thẳng ngắn + 4 vòng hãm) và Thanh đòn có ghế ngồi.'
    },
    {
      id: 4222,
      semester: 2,
      lesson: 'Bài 8: Lắp ghép mô hình bập bênh',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi lắp ghép mô hình bập bênh, yêu cầu kĩ thuật nào quan trọng nhất để bập bênh nâng lên hạ xuống nhịp nhàng?',
      options: [
        'Siết chặt cứng trục quay không cho nhúc nhích',
        'Đặt trục quay ở chính giữa thanh đòn, cân bằng và xoay trơn tru',
        'Lắp thanh đòn lệch hẳn về một bên',
        'Dán keo chặt chân đế vào thanh đòn'
      ],
      correct: 1,
      explanation: 'Trục quay nằm chính giữa giúp hai bên thanh đòn cân bằng và bập bênh dễ dàng.'
    },
    {
      id: 4223,
      semester: 2,
      lesson: 'Bài 9: Lắp ghép mô hình rô-bốt',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Mô hình rô-bốt lắp ghép gồm 3 bộ phận chính nào?',
      options: [
        'Đầu rô-bốt, Thân rô-bốt và Chân rô-bốt (gắn bánh xe)',
        'Chỉ có phần đầu và tay',
        'Chân đế, trục quay và thanh đòn',
        'Cánh quạt và đèn LED'
      ],
      correct: 0,
      explanation: 'Mô hình rô-bốt được lắp ghép từ 3 bộ phận: Đầu, Thân (có tay) và Chân (có 4 bánh xe).'
    },
    {
      id: 4224,
      semester: 2,
      lesson: 'Bài 9: Lắp ghép mô hình rô-bốt',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Khi lắp các khớp nối tay và bánh xe của mô hình rô-bốt, em cần vặn ốc vít vừa đủ chắc nhưng vẫn xoay cử động được chứ không siết cứng đơ. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Siết quá chặt sẽ làm kẹt khớp nối khiến tay rô-bốt không cử động và bánh xe không lăn được.'
    },
    {
      id: 4225,
      semester: 2,
      lesson: 'Bài 10: Đồ chơi dân gian',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Tò he, đèn ông sao, con cù, quả còn, cờ cá ngựa là những đồ chơi dân gian quen thuộc của Việt Nam. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Đây đều là những món đồ chơi dân gian truyền thống mang đậm bản sắc văn hóa dân tộc.'
    },
    {
      id: 4226,
      semester: 2,
      lesson: 'Bài 10: Đồ chơi dân gian',
      difficulty: 'easy',
      type: 'text',
      question: 'Chiếc "Đèn ông sao" năm cánh là món đồ chơi dân gian gắn liền với dịp Tết Trung ____.',
      correct: 'thu',
      explanation: 'Đèn ông sao 5 cánh tượng trưng cho ngũ hành, thường được rước trong đêm hội Tết Trung thu.'
    },
    {
      id: 4227,
      semester: 2,
      lesson: 'Bài 10: Đồ chơi dân gian',
      difficulty: 'medium',
      type: 'text',
      question: 'Món đồ chơi dân gian Tò he được nghệ nhân nặn khéo léo từ nguyên liệu chính là ____ gạo nếp trộn màu tự nhiên.',
      correct: 'bột',
      explanation: 'Tò he được nặn từ bột gạo nếp dẻo pha màu thực vật tự nhiên rất thân thiện và sáng tạo.'
    },
    {
      id: 4228,
      semester: 2,
      lesson: 'Bài 10: Đồ chơi dân gian',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi sử dụng đồ chơi dân gian, em cần lưu ý điều gì để bảo đảm an toàn và gìn giữ văn hóa?',
      options: [
        'Chọn đồ chơi phù hợp lứa tuổi, chơi đúng cách, không ném vào người khác và cất giữ ngăn nắp',
        'Vứt hỏng ngay sau khi chơi một lần',
        'Dùng que nhọn của đồ chơi đùa nghịch trước mặt bạn',
        'Chỉ chơi đồ chơi điện tử, bỏ quên đồ chơi dân gian'
      ],
      correct: 0,
      explanation: 'Chơi an toàn, phù hợp lứa tuổi và bảo quản cẩn thận giúp giữ gìn đồ chơi bền lâu.'
    },
    {
      id: 4229,
      semester: 2,
      lesson: 'Bài 11: Làm đèn lồng',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi làm lồng đèn giấy theo hướng dẫn, sau khi gấp đôi tờ giấy bìa màu (22 × 15 cm), em kẻ và cắt các đường song song cách nhau 1 cm như thế nào?',
      options: [
        'Cắt đứt rời hoàn toàn từ mép này sang mép kia',
        'Cắt từ nếp gấp lên nhưng chừa lại khoảng mép lề ở phía trên để giấy không bị rời ra',
        'Cắt chéo thành nhiều mảnh tam giác nhỏ',
        'Vo tròn tờ giấy lại'
      ],
      correct: 1,
      explanation: 'Chừa lại khoảng lề ở hai đầu mép giúp các nan giấy gắn liền nhau để uốn cong tạo hình lồng đèn.'
    },
    {
      id: 4230,
      semester: 2,
      lesson: 'Bài 11: Làm đèn lồng',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Đèn kéo quân (đèn cù) truyền thống chuyển động xoay tròn tạo trò rối bóng nhờ nguyên lí nào?',
      options: [
        'Chạy bằng pin tiểu và động cơ điện',
        'Luồng không khí nóng từ ngọn nến bốc lên làm quay chong chóng phía trên đỉnh đèn',
        'Phải dùng tay quay liên tục mới chuyển động',
        'Chạy bằng tấm pin mặt trời'
      ],
      correct: 1,
      explanation: 'Nhiệt từ ngọn nến làm không khí nóng bốc lên đẩy cánh chong chóng quay, kéo theo khung hình rối bóng xoay quanh.'
    },
    {
      id: 4231,
      semester: 2,
      lesson: 'Bài 12: Làm chuồn chuồn thăng bằng',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Đồ chơi chuồn chuồn tre (làng nghề Thạch Xá, Hà Nội) có thể đậu thăng bằng kì diệu trên đầu ngón tay hoặc mỏ nhọn là nhờ đâu?',
      options: [
        'Nhờ bôi keo dính ở đầu mỏ',
        'Nhờ gắn nam châm ẩn bên trong',
        'Nhờ thiết kế hai cánh hướng về phía trước giúp trọng tâm của chuồn chuồn rơi đúng vào vị trí chiếc mỏ',
        'Nhờ dùng dây cước treo lên'
      ],
      correct: 2,
      explanation: 'Hai cánh vươn về phía trước cân bằng với phần đuôi, đưa trọng tâm toàn bộ vật rơi ngay vào điểm tựa ở mỏ.'
    },
    {
      id: 4232,
      semester: 2,
      lesson: 'Bài 12: Làm chuồn chuồn thăng bằng',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi làm mô hình chuồn chuồn thăng bằng bằng giấy bìa, hai cục đất nặn nhỏ gắn vào hai đầu mút cánh có tác dụng gì?',
      options: [
        'Chỉ để tô màu trang trí',
        'Tạo đối trọng giúp cân bằng hai bên cánh và giữ trọng tâm tại phần mỏ',
        'Làm mỏ chuồn chuồn sắc nhọn hơn',
        'Để dán chặt chuồn chuồn xuống bàn'
      ],
      correct: 1,
      explanation: 'Đất nặn ở hai đầu cánh giúp điều chỉnh khối lượng cân bằng hai bên và dồn trọng tâm về phía mỏ.'
    },
    {
      id: 4233,
      semester: 1,
      lesson: 'Bài 1: Lợi ích của hoa và cây cảnh',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Vào ban ngày có ánh sáng mặt trời, cây xanh thực hiện quá trình quang hợp giúp ích gì cho không khí?',
      options: [
        'Hút khí cacbonic (CO₂) và nhả ra khí ô-xi (O₂) giúp không khí trong lành',
        'Hút hết khí ô-xi và thải ra khói bụi',
        'Chỉ hút nước mưa chứ không trao đổi khí',
        'Làm tăng lượng khí độc trong phòng'
      ],
      correct: 0,
      explanation: 'Ban ngày cây quang hợp hấp thụ CO₂ và giải phóng O₂ cần thiết cho sự hô hấp của con người.'
    },
    {
      id: 4234,
      semester: 1,
      lesson: 'Bài 2: Một số loại hoa và cây cảnh phổ biến',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Loài hoa nào dưới đây sống dưới nước ở đầm, ao, hồ và thường nở rộ vào mùa hè?',
      options: ['Hoa đào', 'Hoa mai', 'Hoa sen', 'Xương rồng'],
      correct: 2,
      explanation: 'Hoa sen là loài cây thủy sinh mọc trong đầm, ao, hồ và nở vào mùa hè.'
    },
    {
      id: 4235,
      semester: 1,
      lesson: 'Bài 3: Vật liệu và dụng cụ trồng hoa, cây cảnh trong chậu',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Có thể tận dụng chai nhựa, hộp nhựa sạch đã qua sử dụng để tái chế làm chậu trồng hoa, cây cảnh mini (có đục lỗ thoát nước ở đáy). ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Tái chế chai nhựa làm chậu cây giúp tiết kiệm và bảo vệ môi trường.'
    },
    {
      id: 4236,
      semester: 1,
      lesson: 'Bài 4: Gieo hạt hoa, cây cảnh trong chậu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trình tự 4 bước gieo hạt hoa, cây cảnh trong chậu đúng là gì?',
      options: [
        'Chuẩn bị -> Cho giá thể vào chậu -> Gieo hạt và lấp giá thể mỏng -> Tưới phun sương',
        'Gieo hạt vào chậu rỗng -> Đổ nước ngập -> Cho giá thể vào sau',
        'Tưới nước -> Chuẩn bị -> Cho giá thể',
        'Chỉ cần bỏ hạt lên mặt đất khô'
      ],
      correct: 0,
      explanation: '4 bước gieo hạt: Chuẩn bị -> Cho giá thể (cách miệng 2–5 cm) -> Gieo hạt & phủ giá thể mỏng -> Tưới phun sương.'
    },
    {
      id: 4237,
      semester: 1,
      lesson: 'Bài 5: Trồng hoa, cây cảnh trong chậu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi đặt cây hoa vào giữa chậu và thêm giá thể phủ kín gốc rễ, em cần ấn nhẹ giá thể xung quanh gốc để làm gì?',
      options: [
        'Để làm gãy rễ cây',
        'Để giữ cây đứng thẳng vững vàng và giúp rễ tiếp xúc tốt với giá thể',
        'Để nén chặt cứng không cho nước thấm xuống',
        'Để đẩy cây trồi lên trên'
      ],
      correct: 1,
      explanation: 'Ấn nhẹ vừa phải quanh gốc giúp cây đứng thẳng, không bị nghiêng đổ khi tưới nước.'
    },
    {
      id: 4238,
      semester: 1,
      lesson: 'Bài 6: Chăm sóc hoa, cây cảnh trong chậu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Những cách bón phân đúng cho hoa và cây cảnh trồng trong chậu gồm những cách nào?',
      options: [
        'Rắc phân đều quanh gốc, pha nước tưới gốc hoặc pha loãng phun lên lá theo hướng dẫn',
        'Đổ cả đống phân đặc dính sát vào ngọn cây',
        'Bón phân càng nhiều gấp 10 lần hướng dẫn càng tốt',
        'Chỉ bón phân vào lúc nắng trưa gắt nhất'
      ],
      correct: 0,
      explanation: 'Bón phân đúng cách, đúng liều lượng (rắc quanh gốc, tưới gốc hoặc phun lá) giúp cây hấp thụ tốt mà không bị xót rễ.'
    },
    {
      id: 4239,
      semester: 1,
      lesson: 'Bài 6: Chăm sóc hoa, cây cảnh trong chậu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nếu lá cây cảnh xuất hiện nhiều vết cháy nắng, chuyển màu vàng khô do đặt ngoài nắng trưa quá gắt nhiều ngày, em nên làm gì?',
      options: [
        'Tưới thật nhiều nước đá lạnh ngay giữa trưa',
        'Di chuyển chậu cây vào nơi râm mát hơn (ánh sáng dịu) và tưới ẩm vào sáng sớm hoặc chiều mát',
        'Nhổ bỏ cây ngay lập tức',
        'Bọc kín túi ni-lông đen quanh cây'
      ],
      correct: 1,
      explanation: 'Điều chỉnh ánh sáng phù hợp và tưới nước vào thời điểm mát trong ngày giúp cây phục hồi.'
    },
    {
      id: 4240,
      semester: 2,
      lesson: 'Bài 8: Lắp ghép mô hình bập bênh',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi lắp bộ phận trục quay của mô hình bập bênh trong bộ lắp ghép lớp 4, người ta thường dùng 1 trục thẳng ngắn kết hợp với mấy vòng hãm?',
      options: ['1 vòng hãm', '2 vòng hãm', '4 vòng hãm', '10 vòng hãm'],
      correct: 2,
      explanation: 'Trục quay bập bênh sử dụng 1 trục thẳng ngắn và 4 vòng hãm để giữ cân đối hai bên giá đỡ và thanh đòn.'
    },
    {
      id: 4241,
      semester: 2,
      lesson: 'Bài 10: Đồ chơi dân gian',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Đồ chơi dân gian truyền thống thường được làm thủ công từ những nguyên vật liệu nào?',
      options: [
        'Mây, tre, nứa, lá cây, giấy màu, bột gạo nếp',
        'Nhựa công nghiệp nặng và pin lithium',
        'Thép không gỉ và mạch điện tử',
        'Thủy tinh dễ vỡ'
      ],
      correct: 0,
      explanation: 'Đồ chơi dân gian sử dụng nguyên liệu tự nhiên thân thiện, dễ kiếm như tre, nứa, giấy, bột gạo.'
    },
    {
      id: 4242,
      semester: 2,
      lesson: 'Bài 11: Làm đèn lồng',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Để xách hoặc treo chiếc đèn lồng giấy sau khi đã uốn và dán hoàn chỉnh, em cần làm thêm bộ phận nào?',
      options: ['Quai xách (tay cầm)', 'Bánh xe', 'Cánh quạt', 'Đế đất nặn'],
      correct: 0,
      explanation: 'Gắn thêm dải giấy bìa làm quai xách (khoảng 16 × 2 cm) ở hai đầu miệng đèn để cầm hoặc treo.'
    },
    {
      id: 4243,
      semester: 1,
      lesson: 'Bài 1: Lợi ích của hoa và cây cảnh',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Vào ban đêm cây xanh hô hấp hút khí ô-xi (O₂) và thải khí cacbonic (CO₂), nên không nên đặt quá nhiều cây cảnh trong phòng ngủ đóng kín cửa. ĐÚNG hay SAI?',
      questionVisual: 'flower',
      correct: true,
      explanation: 'Đúng! Ban đêm không có ánh sáng nên cây ngừng quang hợp và chỉ hô hấp lấy O₂.'
    },
    {
      id: 4244,
      semester: 1,
      lesson: 'Bài 2: Một số loại hoa và cây cảnh phổ biến',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Hai loài hoa nở vào mùa xuân, gắn liền với dịp Tết Nguyên đán truyền thống ở miền Bắc và miền Nam nước ta là gì?',
      questionVisual: 'flower',
      options: [
        'Hoa đào (phổ biến miền Bắc) và Hoa mai vàng (phổ biến miền Nam)',
        'Hoa sen và hoa súng',
        'Hoa phượng vĩ và hoa bằng lăng',
        'Cây xương rồng và cây cọ cảnh'
      ],
      correct: 0,
      explanation: 'Hoa đào hồng đỏ phổ biến vào dịp Tết miền Bắc, còn hoa mai vàng rực rỡ phổ biến ở miền Nam.'
    },
    {
      id: 4245,
      semester: 1,
      lesson: 'Bài 2: Một số loại hoa và cây cảnh phổ biến',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Cây cảnh nào có thân mọng nước, lá tiêu biến thành gai giúp thích nghi tốt với môi trường khô hạn và ít phải tưới nước?',
      options: ['Cây xương rồng', 'Cây hoa sen', 'Cây hoa hồng', 'Cây thiết mộc lan'],
      correct: 0,
      explanation: 'Xương rồng giữ nước trong thân và biến lá thành gai để hạn chế thoát hơi nước.'
    },
    {
      id: 4246,
      semester: 1,
      lesson: 'Bài 3: Vật liệu và dụng cụ trồng hoa, cây cảnh trong chậu',
      difficulty: 'easy',
      type: 'match',
      question: 'Nối dụng cụ trồng cây cảnh trong chậu với công dụng tương ứng:',
      leftItems: ['Xẻng nhỏ', 'Găng tay làm vườn', 'Bình tưới vòi hoa sen / bình xịt'],
      rightItems: [
        'Cung cấp nước nhẹ nhàng cho hạt và cây',
        'Bảo vệ đôi tay sạch sẽ, tránh gai nhọn hay trầy xước',
        'Xúc đất và trộn giá thể cho vào chậu'
      ],
      correct: { 0: 2, 1: 1, 2: 0 },
      explanation: 'Xẻng xúc giá thể; găng tay bảo vệ tay; bình tưới cấp nước đều nhẹ.'
    },
    {
      id: 4247,
      semester: 1,
      lesson: 'Bài 4: Gieo hạt hoa, cây cảnh trong chậu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Đối với các loại hạt hoa có vỏ dày cứng, trước khi gieo nên ngâm hạt trong nước ấm pha theo tỉ lệ nào và trong khoảng thời gian bao lâu?',
      options: [
        'Pha 2 phần nước sôi : 3 phần nước lạnh, ngâm từ 2 – 5 giờ',
        'Dùng nước sôi 100°C đun suốt 2 giờ',
        'Ngâm trong nước đá lạnh 10 ngày',
        'Pha nước muối thật mặn'
      ],
      correct: 0,
      explanation: 'Nước ấm theo tỉ lệ 2 sôi : 3 lạnh giúp làm mềm vỏ hạt và kích thích phôi nảy mầm nhanh hơn.'
    },
    {
      id: 4248,
      semester: 1,
      lesson: 'Bài 4: Gieo hạt hoa, cây cảnh trong chậu',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Sau khi rải đều hạt lên mặt giá thể, ta chỉ phủ một lớp giá thể mỏng vừa kín hạt rồi tưới nhẹ phun sương và đặt chậu ở nơi râm mát. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Phủ lớp giá thể mỏng và tưới phun sương giúp hạt giữ ẩm tốt mà vẫn dễ đội đất nảy mầm.'
    },
    {
      id: 4249,
      semester: 1,
      lesson: 'Bài 5: Trồng hoa, cây cảnh trong chậu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trước khi cho giá thể vào chậu trồng cây, vì sao cần đặt một mảnh lưới nhỏ hoặc viên sỏi to hơn lỗ lên đáy chậu?',
      options: [
        'Để giữ giá thể không bị trôi ra ngoài nhưng nước thừa vẫn thoát được qua lỗ',
        'Để bịt kín hoàn toàn không cho nước chảy ra',
        'Để làm chậu nặng thêm không nhấc nổi',
        'Để hạt giống rơi xuống đáy'
      ],
      correct: 0,
      explanation: 'Mảnh lưới hoặc sỏi chặn giá thể trôi mất khi tưới nhưng vẫn giữ đường thoát nước thông thoáng cho rễ.'
    },
    {
      id: 4250,
      semester: 1,
      lesson: 'Bài 5: Trồng hoa, cây cảnh trong chậu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi trồng cây cảnh vào chậu, mặt giá thể cần cách miệng chậu khoảng bao nhiêu cm để khi tưới nước không bị tràn ra ngoài?',
      options: ['Khoảng 2 – 5 cm', 'Đổ đầy tràn cao hơn miệng chậu 5 cm', 'Chỉ đổ sâu dưới đáy 1 cm', 'Không cần dùng giá thể'],
      correct: 0,
      explanation: 'Chừa khoảng trống 2 – 5 cm tính từ miệng chậu giúp nước tưới ngấm đều xuống rễ mà không tràn đất.'
    },
    {
      id: 4251,
      semester: 1,
      lesson: 'Bài 6: Chăm sóc hoa, cây cảnh trong chậu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Nếu một chậu cây cảnh để ở góc quá tối thiếu ánh sáng trong thời gian dài, cây sẽ có biểu hiện nào?',
      questionVisual: 'flower',
      options: [
        'Thân cây vươn dài mảnh, yếu ớt dễ đổ, lá nhỏ nhạt màu vàng úa',
        'Thân cây mập khỏe, lá xanh đậm, nở rất nhiều hoa',
        'Lá cây chuyển sang màu xanh lam rực rỡ',
        'Cây không có bất kì thay đổi nào'
      ],
      correct: 0,
      explanation: 'Thiếu ánh sáng làm cây không quang hợp đủ, khiến thân vươn yếu tìm sáng và lá nhạt màu.'
    },
    {
      id: 4252,
      semester: 2,
      lesson: 'Bài 8: Lắp ghép mô hình bập bênh',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Nếu lắp trục quay lệch hẳn về một đầu thanh đòn thay vì chính giữa, mô hình bập bênh sẽ mất cân bằng và không hoạt động đúng. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Trục quay phải đặt ở chính giữa để hai bên cánh tay đòn cân đối với nhau.'
    },
    {
      id: 4253,
      semester: 2,
      lesson: 'Bài 8: Lắp ghép mô hình bập bênh',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Sau khi lắp ghép hoàn chỉnh mô hình bập bênh, em kiểm tra chất lượng sản phẩm theo những tiêu chí nào?',
      options: [
        'Chân đế đứng vững chắc, thanh đòn cân bằng và xoay nâng lên hạ xuống nhẹ nhàng trên trục quay',
        'Thanh đòn bị dính cứng không nhúc nhích được',
        'Ốc vít rơi rụng ra ngoài',
        'Chân đế nghiêng đổ ngay khi đặt xuống bàn'
      ],
      correct: 0,
      explanation: 'Sản phẩm đạt chuẩn phải chắc chắn ở chân đế và chuyển động bập bênh nhịp nhàng ở trục quay.'
    },
    {
      id: 4254,
      semester: 2,
      lesson: 'Bài 9: Lắp ghép mô hình rô-bốt',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối 3 bộ phận chính của mô hình rô-bốt lắp ghép với chi tiết đặc trưng:',
      leftItems: ['Đầu rô-bốt', 'Thân rô-bốt', 'Chân rô-bốt'],
      rightItems: [
        'Gắn hai cánh tay có khớp cử động',
        'Gắn 4 bánh xe giúp mô hình di chuyển',
        'Lắp các tấm nhỏ tạo khuôn mặt và mắt rô-bốt'
      ],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'Đầu (mặt/mắt) -> Thân (tay cử động) -> Chân (4 bánh xe).'
    },
    {
      id: 4255,
      semester: 2,
      lesson: 'Bài 9: Lắp ghép mô hình rô-bốt',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trình tự lắp ghép mô hình rô-bốt giúp dễ thực hiện và ít nhầm lẫn nhất là gì?',
      questionVisual: 'wrench',
      options: [
        'Chọn đủ chi tiết -> Lắp riêng từng bộ phận (Đầu, Thân, Chân) -> Ghép nối các bộ phận hoàn chỉnh -> Kiểm tra',
        'Ghép bừa ngẫu nhiên mọi thanh vào với nhau không theo mẫu',
        'Chỉ lắp 1 bánh xe rồi chạy thử',
        'Vứt hết ốc vít đi không dùng'
      ],
      correct: 0,
      explanation: 'Lắp từng bộ phận rời (Đầu, Thân, Chân) trước rồi mới ghép nối tổng thể giúp thao tác dễ và chính xác.'
    },
    {
      id: 4256,
      semester: 2,
      lesson: 'Bài 9: Lắp ghép mô hình rô-bốt',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong mô hình rô-bốt, các mối ghép cố định (như khung đầu, khung thân) cần vặn ốc vít khác gì so với khớp xoay tay và bánh xe?',
      questionVisual: 'wrench',
      options: [
        'Mối ghép cố định phải vặn thật chặt cho chắc chắn; khớp tay và bánh xe vặn vừa phải để vẫn xoay cử động được',
        'Tất cả đều vặn lỏng lẻo sắp rơi ra',
        'Khớp tay và bánh xe phải siết cứng đơ không quay được',
        'Không cần vặn đai ốc vào vít'
      ],
      correct: 0,
      explanation: 'Khung cần chắc chắn (siết chặt), còn khớp chuyển động phải vừa giữ chắc vừa xoay trơn tru.'
    },
    {
      id: 4257,
      semester: 2,
      lesson: 'Bài 11: Làm đèn lồng',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Theo hướng dẫn trong sách Công nghệ 4, tờ giấy bìa màu để cắt thân chiếc đèn lồng và dải giấy làm quai xách thường có kích thước chuẩn là bao nhiêu?',
      options: [
        'Thân đèn: 22 × 15 cm; quai xách: 16 × 2 cm',
        'Thân đèn: 2 × 2 cm; quai xách: 100 × 50 cm',
        'Thân đèn: 5 × 5 cm; không có quai xách',
        'Dùng tấm sắt dày 1 mét'
      ],
      correct: 0,
      explanation: 'Kích thước chuẩn SGK: thân đèn giấy bìa 22 × 15 cm (cắt nan cách nhau 1 cm) và quai xách 16 × 2 cm.'
    },
    {
      id: 4258,
      semester: 2,
      lesson: 'Bài 11: Làm đèn lồng',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Chiếc đèn kéo quân lớn nhất Việt Nam từng xác lập kỉ lục năm 2010 tại tỉnh Thanh Hóa với chiều cao 11 m và đường kính 10 m. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Đây là thông tin thú vị về đồ chơi truyền thống đèn kéo quân được giới thiệu trong SGK.'
    },
    {
      id: 4259,
      semester: 2,
      lesson: 'Bài 12: Làm chuồn chuồn thăng bằng',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi thực hành làm chuồn chuồn thăng bằng bằng giấy bìa theo hướng dẫn SGK, phần thân chuồn chuồn (tính từ mỏ đến đuôi) có chiều dài bao nhiêu cm?',
      questionVisual: 'ruler',
      options: ['15 cm', '2 cm', '60 cm', '1 mét'],
      correct: 0,
      explanation: 'Thân chuồn chuồn giấy dài 15 cm giúp tỉ lệ thân, đuôi và hai cánh hướng trước cân đối dễ giữ thăng bằng.'
    },
    {
      id: 4260,
      semester: 2,
      lesson: 'Bài 12: Làm chuồn chuồn thăng bằng',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Làng nghề Thạch Xá (huyện Thạch Thất, Hà Nội) nổi tiếng với nghề làm chuồn chuồn tre thăng bằng thủ công. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Chuồn chuồn tre Thạch Xá là sản phẩm thủ công truyền thống đặc sắc của Việt Nam.'
    },
    {
      id: 4261,
      semester: 2,
      lesson: 'Bài 12: Làm chuồn chuồn thăng bằng',
      difficulty: 'easy',
      type: 'text',
      question: 'Chú chuồn chuồn có thể đậu thăng bằng trên đầu ngón tay nhờ trọng tâm của toàn bộ vật rơi đúng vào điểm tựa ở đầu ____ nhọn.',
      correct: 'mỏ',
      explanation: 'Nhờ hai cánh uốn hướng ra phía trước cùng đất nặn đối trọng, trọng tâm rơi đúng vào vị trí đầu mỏ.'
    },
    {
      id: 4262,
      semester: 1,
      lesson: 'Bài 1: Lợi ích của hoa và cây cảnh',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Vào các dịp lễ như Ngày Nhà giáo Việt Nam 20/11 hay Ngày Quốc tế Phụ nữ 8/3, mọi người thường tặng hoa nhau nhằm mục đích gì?',
      questionVisual: 'flower',
      options: [
        'Thể hiện sự chúc mừng, lòng biết ơn, tình yêu thương và tình cảm tốt đẹp',
        'Chỉ để dùng làm củi đốt trong nhà',
        'Để làm giảm lượng ô-xi trong không khí',
        'Vì bắt buộc theo quy định giao thông'
      ],
      correct: 0,
      explanation: 'Tặng hoa vào dịp lễ 20/11, 8/3, Tết, sinh nhật thể hiện sự chúc mừng, lòng biết ơn và tình cảm tốt đẹp.'
    },
    {
      id: 4263,
      semester: 1,
      lesson: 'Bài 2: Một số loại hoa và cây cảnh phổ biến',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Cây cảnh có đặc điểm lá dài, mọc thẳng đứng từ gốc, dày mọng nước, có vằn xanh và mép lá thường có viền vàng là cây gì?',
      questionVisual: 'flower',
      options: [
        'Cây hoa sen',
        'Cây lưỡi hổ',
        'Cây hoa đào',
        'Cây hoa hồng'
      ],
      correct: 1,
      explanation: 'Cây lưỡi hổ nổi bật với lá dài thẳng đứng, dày, có các vằn ngang xanh đậm-nhạt và viền vàng; cây có khả năng lọc khí độc tốt.'
    },
    {
      id: 4264,
      semester: 1,
      lesson: 'Bài 3: Vật liệu và dụng cụ trồng hoa, cây cảnh trong chậu',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Nhóm vật liệu nào sau đây đều có thể dùng để làm chậu trồng hoa, cây cảnh?',
      options: [
        'Nhựa, xi măng, gốm, gỗ',
        'Giấy ăn, bông gòn, vải mỏng',
        'Đường, muối, bột mì',
        'Giấy vở, lá cây khô, rơm'
      ],
      correct: 0,
      explanation: 'Chậu trồng cây thường làm từ vật liệu bền, giữ được giá thể và nước như nhựa, xi măng, gốm sứ, đất nung hoặc gỗ.'
    },
    {
      id: 4265,
      semester: 1,
      lesson: 'Bài 4: Gieo hạt hoa, cây cảnh trong chậu',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Sau khi gieo hạt hoa vào chậu và tưới ẩm, em nên đặt chậu ngay dưới ánh nắng gay gắt để hạt nhanh nảy mầm. ĐÚNG hay SAI?',
      correct: false,
      explanation: 'Sai! Đặt chậu dưới ánh nắng gay gắt làm nước bốc hơi nhanh, giá thể khô khiến hạt khó nảy mầm; nên đặt ở nơi thoáng mát, có ánh sáng nhẹ.'
    }
  ]
};

