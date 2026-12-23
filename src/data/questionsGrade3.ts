import type { Question, Subject } from '../types/curriculum';

export const questionsGrade3: Record<Subject, Question[]> = {
  tinhoc: [
    // HK1: Chủ đề 1 (Bài 1 - 5)
    {
      id: 3101,
      semester: 1,
      lesson: 'Bài 1: Thông tin và quyết định',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Thông tin xung quanh em thường tồn tại dưới những dạng phổ biến nào?',
      options: [
        'Dạng chữ, dạng hình ảnh và dạng âm thanh',
        'Chỉ có dạng chữ viết trong sách',
        'Chỉ có dạng âm thanh và mùi vị',
        'Chỉ có dạng hình vẽ trên giấy'
      ],
      correct: 0,
      explanation: 'Theo SGK Tin học 3, thông tin thường gặp ở 3 dạng cơ bản: dạng chữ, dạng hình ảnh và dạng âm thanh.'
    },
    {
      id: 3102,
      semester: 1,
      lesson: 'Bài 1: Thông tin và quyết định',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi nghe tiếng trống trường báo vào lớp, thông tin em nhận được thuộc dạng nào và quyết định là gì?',
      questionVisual: 'speaker',
      options: [
        'Dạng hình ảnh – đi về nhà',
        'Dạng âm thanh – nhanh chóng vào lớp học',
        'Dạng chữ – mở sách đọc thầm',
        'Dạng âm thanh – ra sân chơi tiếp'
      ],
      correct: 1,
      explanation: 'Tiếng trống trường là thông tin dạng âm thanh giúp học sinh nhận biết đến giờ học và quyết định vào lớp.'
    },
    {
      id: 3103,
      semester: 1,
      lesson: 'Bài 2: Xử lí thông tin',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Ở con người, bộ phận nào đảm nhận vai trò xử lí thông tin để đưa ra quyết định?',
      options: ['Đôi tay', 'Đôi chân', 'Bộ não', 'Đôi mắt'],
      correct: 2,
      explanation: 'Các giác quan thu nhận thông tin từ bên ngoài rồi truyền về bộ não để xử lí và ra quyết định.'
    },
    {
      id: 3104,
      semester: 1,
      lesson: 'Bài 2: Xử lí thông tin',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối bộ phận ở cột trái với vai trò tương ứng trong quá trình xử lí thông tin:',
      leftItems: ['Giác quan (mắt, tai)', 'Bộ não', 'Cơ thể (tay, chân, miệng)'],
      rightItems: ['Thực hiện quyết định', 'Thu nhận thông tin đầu vào', 'Xử lí thông tin'],
      correct: { 0: 1, 1: 2, 2: 0 },
      explanation: 'Giác quan thu nhận thông tin -> Bộ não xử lí thông tin -> Cơ thể thực hiện quyết định.'
    },
    {
      id: 3105,
      semester: 1,
      lesson: 'Bài 3: Máy tính và em',
      difficulty: 'easy',
      type: 'match',
      question: 'Nối bộ phận cơ bản của máy tính để bàn với chức năng tương ứng:',
      leftItems: ['Bàn phím', 'Màn hình', 'Chuột máy tính'],
      rightItems: ['Hiển thị hình ảnh, kết quả', 'Điều khiển, chọn đối tượng', 'Nhập chữ, số vào máy'],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'Bàn phím nhập chữ/số; Màn hình hiển thị kết quả; Chuột dùng để điều khiển và chọn.'
    },
    {
      id: 3106,
      semester: 1,
      lesson: 'Bài 3: Máy tính và em',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Bộ phận nào của máy tính để bàn chứa bộ xử lí (được ví như "bộ não" của máy tính)?',
      options: ['Màn hình', 'Thân máy', 'Bàn phím', 'Loa'],
      correct: 1,
      explanation: 'Thân máy chứa bộ xử lí và nhiều linh kiện quan trọng giúp máy tính xử lí thông tin.'
    },
    {
      id: 3107,
      semester: 1,
      lesson: 'Bài 3: Máy tính và em',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Trên điện thoại thông minh và máy tính bảng, màn hình cảm ứng vừa hiển thị thông tin vừa thay thế chuột và bàn phím. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Màn hình cảm ứng giúp người dùng chạm, vuốt để điều khiển và bật bàn phím ảo để gõ chữ.'
    },
    {
      id: 3108,
      semester: 1,
      lesson: 'Bài 3: Máy tính và em',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Hành động nào sau đây mất an toàn điện khi sử dụng máy tính?',
      questionVisual: 'hazard',
      options: [
        'Nhờ người lớn cắm dây nguồn',
        'Dùng tay ướt chạm vào ổ cắm và dây điện',
        'Giữ khoảng cách an toàn với dây điện',
        'Báo người lớn khi thấy dây điện bị hở'
      ],
      correct: 1,
      explanation: 'Nước dẫn điện, dùng tay ướt chạm vào ổ cắm hoặc dây điện có thể gây điện giật rất nguy hiểm.'
    },
    {
      id: 3109,
      semester: 1,
      lesson: 'Bài 4: Làm việc với máy tính',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi ngồi làm việc với máy tính, khoảng cách hợp lí từ mắt đến màn hình là bao nhiêu?',
      options: ['10 – 20 cm', '50 – 80 cm', '150 – 200 cm', 'Càng sát càng tốt'],
      correct: 1,
      explanation: 'Khoảng cách 50–80 cm cùng tư thế lưng thẳng giúp bảo vệ mắt và cột sống của em.'
    },
    {
      id: 3110,
      semester: 1,
      lesson: 'Bài 4: Làm việc với máy tính',
      difficulty: 'medium',
      type: 'text',
      question: 'Sau khoảng bao nhiêu phút sử dụng máy tính liên tục thì em nên nghỉ ngơi, nhìn ra xa để bảo vệ mắt? (Nhập số phút)',
      correct: '30',
      acceptedAnswers: ['30', '30 phút'],
      explanation: 'Nên nghỉ giải lao khoảng 5–10 phút sau mỗi 30 phút dùng máy tính để tránh mỏi mắt và cận thị.'
    },
    {
      id: 3111,
      semester: 1,
      lesson: 'Bài 4: Làm việc với máy tính',
      difficulty: 'easy',
      type: 'text',
      question: 'Thao tác nhấn nhanh nút trái chuột 2 lần liên tiếp gọi là nháy _____ chuột.',
      questionVisual: 'mouse',
      correct: 'đúp',
      explanation: 'Nháy đúp chuột là nhấn nút trái 2 lần liên tiếp thật nhanh, thường dùng để mở tệp hoặc thư mục.'
    },
    {
      id: 3112,
      semester: 1,
      lesson: 'Bài 4: Làm việc với máy tính',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối tên thao tác chuột với cách thực hiện đúng:',
      leftItems: ['Nháy chuột', 'Nháy đúp chuột', 'Kéo thả chuột'],
      rightItems: [
        'Nhấn giữ nút trái, di chuyển chuột rồi thả ra',
        'Nhấn nút trái chuột 1 lần rồi thả',
        'Nhấn nhanh nút trái chuột 2 lần liên tiếp'
      ],
      correct: { 0: 1, 1: 2, 2: 0 },
      explanation: 'Nháy chuột: nhấn trái 1 lần; Nháy đúp: nhấn trái 2 lần; Kéo thả: giữ nút trái, di chuyển và thả.'
    },
    {
      id: 3113,
      semester: 1,
      lesson: 'Bài 4: Làm việc với máy tính',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trình tự tắt máy tính Windows đúng cách là gì?',
      options: [
        'Rút ngay dây điện ra khỏi ổ cắm',
        'Đóng các phần mềm -> Chọn Start -> Power -> Shut down',
        'Nhấn giữ nút nguồn trên thân máy cho đến khi tắt hẳn',
        'Chỉ tắt công tắc màn hình rồi đi về'
      ],
      correct: 1,
      explanation: 'Tắt máy qua Start -> Power -> Shut down giúp lưu dữ liệu an toàn và bảo vệ phần cứng, phần mềm.'
    },
    {
      id: 3114,
      semester: 1,
      lesson: 'Bài 5: Sử dụng bàn phím',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trên hàng phím cơ sở của bàn phím, hai phím nào có gờ (gai) nổi để đặt hai ngón trỏ?',
      questionVisual: 'keyboard',
      options: ['Phím A và L', 'Phím F và J', 'Phím G và H', 'Phím Q và P'],
      correct: 1,
      explanation: 'Hai phím F và J có gờ nổi giúp định vị hai ngón trỏ đúng vị trí xuất phát mà không cần nhìn bàn phím.'
    },
    {
      id: 3115,
      semester: 1,
      lesson: 'Bài 5: Sử dụng bàn phím',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khu vực chính của bàn phím gồm các hàng phím nào từ trên xuống dưới?',
      options: [
        'Hàng số, hàng trên, hàng cơ sở, hàng dưới, hàng chứa phím cách',
        'Hàng cơ sở, hàng số, hàng trên, hàng dưới',
        'Chỉ có hàng chữ cái và hàng số',
        'Hàng dưới, hàng cơ sở, hàng trên, hàng số'
      ],
      correct: 0,
      explanation: '5 hàng phím ở khu vực chính lần lượt từ trên xuống: hàng số -> hàng trên -> hàng cơ sở -> hàng dưới -> hàng chứa phím cách.'
    },
    // HK1: Chủ đề 2, 3, 4 (Bài 6 - 10)
    {
      id: 3116,
      semester: 1,
      lesson: 'Bài 6: Khám phá thông tin trên Internet',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Để tìm hiểu kiến thức về thế giới động vật trên mạng Internet, công cụ nào hữu ích nhất?',
      questionVisual: 'edge',
      options: [
        'Phần mềm Paint',
        'Trình duyệt web và trang web phù hợp',
        'Thùng rác Recycle Bin',
        'Phần mềm máy tính bỏ túi'
      ],
      correct: 1,
      explanation: 'Trình duyệt web giúp em truy cập các trang web giáo dục trên Internet để đọc chữ, xem ảnh và video.'
    },
    {
      id: 3117,
      semester: 1,
      lesson: 'Bài 6: Khám phá thông tin trên Internet',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Mọi thông tin trên Internet đều hoàn toàn phù hợp với học sinh tiểu học, em có thể tự mở bất kì trang nào. ĐÚNG hay SAI?',
      correct: false,
      explanation: 'Sai! Trên Internet có cả thông tin không phù hợp lứa tuổi, học sinh cần có sự hướng dẫn của cha mẹ, thầy cô.'
    },
    {
      id: 3118,
      semester: 2,
      lesson: 'Bài 8: Sơ đồ hình cây. Tổ chức thông tin trong máy tính',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Biểu tượng của thư mục (Folder) trên máy tính thường có hình gì?',
      options: [
        { text: 'Hình chữ W màu xanh', visual: 'word' },
        { text: 'Chiếc kẹp tài liệu màu vàng', visual: 'folder' },
        { text: 'Hình chữ P màu cam', visual: 'powerpoint' },
        { text: 'Hình thùng rác', visual: 'trash' }
      ],
      correct: 1,
      explanation: 'Thư mục được minh họa bằng chiếc kẹp tài liệu màu vàng để lưu trữ các tệp và thư mục con.'
    },
    {
      id: 3119,
      semester: 2,
      lesson: 'Bài 8: Sơ đồ hình cây. Tổ chức thông tin trong máy tính',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Trong cùng một thư mục mẹ, em có thể đặt tên hai thư mục con giống hệt nhau. ĐÚNG hay SAI?',
      correct: false,
      explanation: 'Sai! Trong cùng một thư mục, các thư mục con không được trùng tên nhau để máy tính phân biệt được.'
    },
    {
      id: 3120,
      semester: 2,
      lesson: 'Bài 8: Sơ đồ hình cây. Tổ chức thông tin trong máy tính',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong sơ đồ hình cây của máy tính, đâu là thư mục gốc chứa các thư mục và tệp bên trong?',
      options: ['Tệp hình ảnh', 'Ổ đĩa (như C:, D:, E:)', 'Nút Start', 'Thanh công cụ'],
      correct: 1,
      explanation: 'Ổ đĩa (C:, D:, E:) là thư mục gốc ở cấp cao nhất trong sơ đồ cây lưu trữ trên máy tính.'
    },
    {
      id: 3121,
      semester: 2,
      lesson: 'Bài 9: Thực hành với tệp và thư mục trong máy tính',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Muốn đổi tên một thư mục từ "BaiTap" thành "BaiTapToan", thao tác nào đúng?',
      options: [
        'Xóa thư mục đi và tạo cái mới',
        'Nháy chuột phải vào thư mục -> Chọn Rename -> Gõ tên mới -> Nhấn Enter',
        'Kéo thư mục vào thùng rác',
        'Nhấn phím F5'
      ],
      correct: 1,
      explanation: 'Lệnh Rename giúp đổi tên tệp hoặc thư mục mà vẫn giữ nguyên dữ liệu bên trong.'
    },
    {
      id: 3122,
      semester: 2,
      lesson: 'Bài 9: Thực hành với tệp và thư mục trong máy tính',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Để tạo một thư mục mới trong cửa sổ quản lí tệp, em chọn nút lệnh nào?',
      options: ['Delete', 'New folder', 'Rename', 'Copy'],
      correct: 1,
      explanation: 'Nút lệnh New folder trong thẻ Home dùng để tạo một thư mục mới.'
    },
    {
      id: 3123,
      semester: 2,
      lesson: 'Bài 10: Bảo vệ thông tin khi dùng máy tính',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Em có thể chia sẻ mật khẩu máy tính và địa chỉ nhà của mình cho người lạ trên mạng. ĐÚNG hay SAI?',
      correct: false,
      explanation: 'Sai! Mật khẩu và thông tin cá nhân cần được giữ bí mật tuyệt đối, không chia sẻ cho người lạ.'
    },
    {
      id: 3124,
      semester: 2,
      lesson: 'Bài 10: Bảo vệ thông tin khi dùng máy tính',
      difficulty: 'hard',
      type: 'tf',
      question: 'Tình huống: Khi đang học trên máy tính, thấy một trang web lạ chứa hình ảnh đáng sợ hiện ra, em nên tắt ngay và báo cho người lớn. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Không tiếp tục xem các trang web xấu và báo ngay cho cha mẹ, thầy cô là cách bảo vệ bản thân an toàn.'
    },
    // HK2: Chủ đề 5 & 6 (Bài 11 - 16)
    {
      id: 3125,
      semester: 2,
      lesson: 'Bài 11: Bài trình chiếu của em',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Biểu tượng của phần mềm trình chiếu PowerPoint là hình nào?',
      options: [
        { text: 'Chữ P màu cam', visual: 'powerpoint' },
        { text: 'Chữ W màu xanh', visual: 'word' },
        { text: 'Chữ e màu xanh dương', visual: 'edge' },
        { text: 'Chữ X màu xanh lá', visual: 'excel' }
      ],
      correct: 0,
      explanation: 'PowerPoint có biểu tượng chữ P (viết tắt của PowerPoint) nền màu cam đặc trưng.'
    },
    {
      id: 3126,
      semester: 2,
      lesson: 'Bài 11: Bài trình chiếu của em',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Để thêm một trang chiếu mới trong PowerPoint, em chọn nút lệnh nào?',
      options: ['Insert', 'New Slide', 'Design', 'Save'],
      correct: 1,
      explanation: 'Nút lệnh New Slide trong thẻ Home dùng để tạo thêm trang chiếu mới.'
    },
    {
      id: 3127,
      semester: 2,
      lesson: 'Bài 11: Bài trình chiếu của em',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong PowerPoint, thẻ Insert -> Pictures dùng để làm gì?',
      options: ['Chèn hình ảnh vào trang chiếu', 'Đổi màu nền chữ', 'Thoát phần mềm', 'Xóa trang chiếu'],
      correct: 0,
      explanation: 'Lệnh Insert -> Pictures cho phép chèn tệp hình ảnh có sẵn trên máy tính vào trang chiếu.'
    },
    {
      id: 3128,
      semester: 2,
      lesson: 'Bài 11: Bài trình chiếu của em',
      difficulty: 'medium',
      type: 'text',
      question: 'Phím tắt dùng để trình chiếu toàn màn hình từ trang đầu trong PowerPoint là phím F_ (nhập 1 chữ số).',
      correct: '5',
      acceptedAnswers: ['5', 'f5'],
      explanation: 'Nhấn phím F5 sẽ bắt đầu trình chiếu từ trang đầu tiên; nhấn Esc để thoát chế độ trình chiếu.'
    },
    {
      id: 3129,
      semester: 2,
      lesson: 'Bài 11: Bài trình chiếu của em',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Để thay đổi kích thước hình ảnh trên trang chiếu mà không làm méo hình, em nên kéo nút tròn ở vị trí nào?',
      options: [
        'Nút tròn ở 4 góc của khung ảnh',
        'Nút ở chính giữa bức ảnh',
        'Xóa ảnh đi và chèn lại',
        'Kéo thanh cuộn trang'
      ],
      correct: 0,
      explanation: 'Kéo thả nút tròn ở góc giúp phóng to hoặc thu nhỏ bức ảnh giữ nguyên tỉ lệ cân đối.'
    },
    {
      id: 3130,
      semester: 2,
      lesson: 'Bài 12: Tìm hiểu về thế giới tự nhiên',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong phần mềm Kids Games Learning Science, hành tinh nào sáng nhất và nóng nhất trong Hệ Mặt Trời?',
      options: ['Trái Đất', 'Sao Kim', 'Sao Hỏa', 'Sao Hải Vương'],
      correct: 1,
      explanation: 'Theo kiến thức khám phá trong bài 12, Sao Kim có lớp khí quyển dày đặc giữ nhiệt nên nóng nhất và rất sáng.'
    },
    {
      id: 3131,
      semester: 2,
      lesson: 'Bài 12: Tìm hiểu về thế giới tự nhiên',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Vòng đời phát triển của loài bướm gồm 4 giai đoạn theo thứ tự nào?',
      options: [
        'Trứng -> Sâu bướm -> Nhộng -> Bướm',
        'Trứng -> Nhộng -> Sâu bướm -> Bướm',
        'Sâu bướm -> Trứng -> Bướm -> Nhộng',
        'Bướm -> Nhộng -> Trứng -> Sâu bướm'
      ],
      correct: 0,
      explanation: 'Vòng đời của bướm lần lượt qua 4 giai đoạn: Trứng -> Sâu bướm -> Nhộng -> Bướm trưởng thành.'
    },
    {
      id: 3132,
      semester: 2,
      lesson: 'Bài 13: Luyện tập sử dụng chuột',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong phần mềm luyện chuột Basic Mouse Skills, phím nào dùng để chuyển sang mức tiếp theo (Next level)?',
      options: ['Phím N', 'Phím Q', 'Phím F2', 'Phím Esc'],
      correct: 0,
      explanation: 'Trong Basic Mouse Skills: N là chuyển mức tiếp theo, F2 là làm lại mức hiện tại và Q là thoát.'
    },
    {
      id: 3133,
      semester: 2,
      lesson: 'Bài 13: Luyện tập sử dụng chuột',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Bộ phận nào trên chuột máy tính giúp em lăn để xem các trang phía trên hoặc phía dưới nhanh chóng?',
      questionVisual: 'mouse',
      options: ['Nút cuộn (con lăn)', 'Dây chuột', 'Đèn quang dưới đáy chuột', 'Vỏ nhựa phía sau'],
      correct: 0,
      explanation: 'Nút cuộn nằm giữa nút trái và nút phải dùng để cuộn trang lên xuống.'
    },
    {
      id: 3134,
      semester: 2,
      lesson: 'Bài 14: Em thực hiện công việc như thế nào?',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Chia một công việc lớn thành nhiều việc nhỏ hơn giúp ta dễ thực hiện và dễ kiểm tra kết quả hơn. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Chia nhỏ công việc giúp thực hiện từng bước rõ ràng, hạn chế sai sót.'
    },
    {
      id: 3135,
      semester: 2,
      lesson: 'Bài 14: Em thực hiện công việc như thế nào?',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong các bước đánh răng buổi sáng, bước nào cần thực hiện trước khi chải răng?',
      options: [
        'Súc miệng sạch bọt',
        'Lấy cốc nước, bàn chải và lấy kem đánh răng',
        'Rửa bàn chải và cất gọn',
        'Lau khô mặt'
      ],
      correct: 1,
      explanation: 'Mọi công việc đều cần chuẩn bị dụng cụ trước khi tiến hành bước thực hiện chính.'
    },
    {
      id: 3136,
      semester: 2,
      lesson: 'Bài 15: Công việc được thực hiện theo điều kiện',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong câu "Nếu trời mưa thì em mặc áo mưa khi đi học", điều kiện là gì?',
      questionVisual: 'logic',
      options: ['Đi học', 'Mặc áo mưa', 'Trời mưa', 'Cặp từ "thì em"'],
      correct: 2,
      explanation: 'Phần đứng sau từ "Nếu" là điều kiện ("trời mưa"); phần sau từ "thì" là việc cần làm.'
    },
    {
      id: 3137,
      semester: 2,
      lesson: 'Bài 15: Công việc được thực hiện theo điều kiện',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Mẫu câu "Nếu ... thì ..." thường được dùng để mô tả một việc được thực hiện theo điều kiện. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Cấu trúc "Nếu <điều kiện> thì <việc làm>" mô tả chính xác việc phụ thuộc vào điều kiện.'
    },
    {
      id: 3138,
      semester: 2,
      lesson: 'Bài 16: Công việc của em và sự trợ giúp của máy tính',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi giải bài toán "Tính chu vi hình chữ nhật biết chiều dài 8 cm và chiều rộng 5 cm", đâu là dữ liệu ĐÃ CÓ?',
      options: [
        'Chu vi hình chữ nhật',
        'Chiều dài 8 cm và chiều rộng 5 cm',
        'Diện tích hình vuông',
        'Chưa có dữ liệu nào'
      ],
      correct: 1,
      explanation: 'Để giải quyết vấn đề cần xác định rõ dữ liệu đã có (dài 8 cm, rộng 5 cm) và kết quả cần tìm (chu vi).'
    },
    {
      id: 3139,
      semester: 2,
      lesson: 'Bài 16: Công việc của em và sự trợ giúp của máy tính',
      difficulty: 'easy',
      type: 'text',
      question: 'Nhập từ còn thiếu: Máy tính ______ thể làm thay em việc ăn cơm và thể hiện cảm xúc.',
      correct: 'không',
      explanation: 'Máy tính là công cụ xử lí thông tin, không có cơ thể sống và cảm xúc như con người.'
    },
    {
      id: 3140,
      semester: 2,
      lesson: 'Bài 16: Công việc của em và sự trợ giúp của máy tính',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Công việc nào sau đây máy tính có thể hỗ trợ con người thực hiện nhanh và chính xác nhất?',
      options: [
        'Tính toán với các con số lớn',
        'Tập thể dục buổi sáng',
        'Nếm vị ngọt của quả cam',
        'Quét dọn sân trường'
      ],
      correct: 0,
      explanation: 'Máy tính rất giỏi trong tính toán, lưu trữ, tìm kiếm và xử lí thông tin số.'
    },
    {
      id: 3141,
      semester: 1,
      lesson: 'Bài 7: Sắp xếp để dễ tìm',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Vì sao chúng ta cần sắp xếp sách vở, đồ dùng hoặc tệp tin theo từng nhóm hợp lí?',
      options: [
        'Để tìm kiếm nhanh hơn, gọn gàng và tránh thất lạc',
        'Để làm mất nhiều thời gian tìm kiếm hơn',
        'Để không bao giờ dùng lại nữa',
        'Để chiếm nhiều chỗ hơn'
      ],
      correct: 0,
      explanation: 'Sắp xếp ngăn nắp và phân loại theo nhóm giúp em tìm thấy thứ mình cần ngay lập tức.'
    },
    {
      id: 3142,
      semester: 1,
      lesson: 'Bài 7: Sắp xếp để dễ tìm',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trên giá sách có 3 ngăn: Sách giáo khoa, Truyện tranh và Sách tham khảo. Nếu có thêm quyển "Truyện cổ tích Việt Nam", em nên xếp vào ngăn nào?',
      options: ['Ngăn Sách giáo khoa', 'Ngăn Truyện tranh', 'Ngăn Sách tham khảo', 'Vứt dưới gầm bàn'],
      correct: 1,
      explanation: 'Phân loại đúng nhóm giúp thư viện gia đình hay thư mục trên máy tính luôn khoa học.'
    },
    {
      id: 3143,
      semester: 2,
      lesson: 'Bài 11: Bài trình chiếu của em',
      difficulty: 'easy',
      type: 'text',
      question: 'Khi đang trình chiếu toàn màn hình trong PowerPoint, em nhấn phím ___ ở góc trên bên trái bàn phím để thoát ra.',
      questionVisual: 'powerpoint',
      correct: 'esc',
      acceptedAnswers: ['esc', 'escape'],
      explanation: 'Phím Esc (Escape) dùng để thoát chế độ trình chiếu toàn màn hình.'
    },
    {
      id: 3144,
      semester: 2,
      lesson: 'Bài 11: Bài trình chiếu của em',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Để lưu bài trình chiếu PowerPoint vào máy tính lần đầu tiên, em chọn thẻ File rồi chọn lệnh nào?',
      options: ['New', 'Save', 'Print', 'Close'],
      correct: 1,
      explanation: 'File -> Save cho phép đặt tên tệp và lưu bài trình chiếu vào thư mục trên máy tính.'
    },
    {
      id: 3145,
      semester: 2,
      lesson: 'Bài 13: Luyện tập sử dụng chuột',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối phím tắt trong phần mềm Basic Mouse Skills với chức năng tương ứng:',
      leftItems: ['Phím N', 'Phím F2', 'Phím Q'],
      rightItems: ['Làm lại mức hiện tại', 'Thoát phần mềm', 'Chuyển sang mức tiếp theo'],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'Trong Basic Mouse Skills: N (Next) sang mức sau; F2 làm lại; Q (Quit) thoát.'
    },
    {
      id: 3146,
      semester: 2,
      lesson: 'Bài 15: Công việc được thực hiện theo điều kiện',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Quan sát câu điều kiện: "Nếu đèn tín hiệu chuyển sang màu xanh thì em đi qua đường". Khi đèn đang ở màu đỏ, em sẽ làm gì?',
      options: [
        'Đi qua đường ngay',
        'Không qua đường mà tiếp tục đứng đợi đèn xanh',
        'Chạy thật nhanh qua ngã tư',
        'Nhắm mắt lại'
      ],
      correct: 1,
      explanation: 'Vì điều kiện "đèn màu xanh" chưa xảy ra nên việc "đi qua đường" chưa được thực hiện.'
    },
    {
      id: 3147,
      semester: 1,
      lesson: 'Bài 1: Thông tin và quyết định',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Con người thu nhận thông tin từ thế giới xung quanh thông qua năm giác quan (thị giác, thính giác, khứu giác, vị giác, xúc giác). ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Mắt, tai, mũi, lưỡi và da giúp con người tiếp nhận thông tin chữ, hình ảnh, âm thanh, mùi vị và cảm giác nóng lạnh.'
    },
    {
      id: 3148,
      semester: 1,
      lesson: 'Bài 1: Thông tin và quyết định',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối ví dụ trong đời sống với đúng dạng thông tin tương ứng:',
      leftItems: ['Tiếng trống báo giờ vào lớp', 'Tấm biển báo giao thông trên đường', 'Dòng chữ trên bảng tin trường'],
      rightItems: ['Thông tin dạng hình ảnh', 'Thông tin dạng chữ', 'Thông tin dạng âm thanh'],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'Tiếng trống: âm thanh; Biển báo: hình ảnh; Dòng chữ: dạng chữ.'
    },
    {
      id: 3149,
      semester: 1,
      lesson: 'Bài 1: Thông tin và quyết định',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Buổi sáng nghe dự báo thời tiết báo "Hôm nay trời có mưa to", em quyết định mang theo áo mưa khi đi học. Điều đó thể hiện vai trò gì của thông tin?',
      options: [
        'Thông tin giúp con người đưa ra quyết định phù hợp và an toàn',
        'Thông tin làm trời ngừng mưa',
        'Thông tin chỉ dùng để nghe cho vui',
        'Thông tin không liên quan đến hành động'
      ],
      correct: 0,
      explanation: 'Thu nhận thông tin kịp thời và chính xác giúp con người đưa ra quyết định đúng đắn.'
    },
    {
      id: 3150,
      semester: 1,
      lesson: 'Bài 2: Xử lí thông tin',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Quá trình xử lí thông tin của con người diễn ra theo 3 bước nào?',
      options: [
        'Thu nhận thông tin -> Xử lí thông tin -> Đưa ra quyết định',
        'Đưa ra quyết định -> Xử lí thông tin -> Thu nhận thông tin',
        'Chỉ có bước thu nhận thông tin',
        'Chỉ có bước ghi nhớ trong vở'
      ],
      correct: 0,
      explanation: 'Sơ đồ xử lí thông tin chuẩn gồm: Thu nhận thông tin -> Bộ não xử lí -> Đưa ra quyết định.'
    },
    {
      id: 3151,
      semester: 1,
      lesson: 'Bài 2: Xử lí thông tin',
      difficulty: 'easy',
      type: 'text',
      question: 'Ở con người, bộ ____ là cơ quan trực tiếp thực hiện việc suy nghĩ, xử lí thông tin để đưa ra quyết định.',
      correct: 'não',
      explanation: 'Bộ não tiếp nhận tín hiệu từ các giác quan, xử lí và điều khiển hành động của cơ thể.'
    },
    {
      id: 3152,
      semester: 1,
      lesson: 'Bài 2: Xử lí thông tin',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi em bấm nút "+" trên bảng điều khiển bếp từ, bếp tăng mức nhiệt nấu ăn. Ở đây bếp từ đã thực hiện điều gì?',
      options: [
        'Tiếp nhận tín hiệu bấm nút và xử lí để tăng công suất',
        'Tự tắt nguồn điện trong nhà',
        'Phát ra bài hát thiếu nhi',
        'Không tiếp nhận thông tin nào'
      ],
      correct: 0,
      explanation: 'Nhiều máy móc hiện đại như bếp từ, ti vi, quạt có điều khiển đều biết tiếp nhận và xử lí thông tin đầu vào.'
    },
    {
      id: 3153,
      semester: 1,
      lesson: 'Bài 3: Máy tính và em',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Quy tắc an toàn nào sau đây là ĐÚNG khi sử dụng điện thoại thông minh hoặc máy tính bảng?',
      options: [
        'Không vừa cắm sạc pin vừa sử dụng thiết bị để tránh nguy cơ cháy nổ, điện giật',
        'Vừa cắm sạc vừa chơi trò chơi suốt nhiều giờ',
        'Dùng khăn ướt sũng nước để lau màn hình khi máy đang bật',
        'Tự ý dùng tay ướt rút dây nguồn điện'
      ],
      correct: 0,
      explanation: 'Không vừa sạc vừa dùng thiết bị điện tử và giữ tay khô ráo để bảo đảm an toàn điện.'
    },
    {
      id: 3154,
      semester: 1,
      lesson: 'Bài 5: Sử dụng bàn phím',
      difficulty: 'easy',
      type: 'text',
      question: 'Trên bàn phím máy tính, phím dài nhất nằm ở hàng dưới cùng dùng để gõ khoảng trắng là phím dấu ____.',
      questionVisual: 'keyboard',
      correct: 'cách',
      acceptedAnswers: ['cách', 'space', 'spacebar'],
      explanation: 'Phím dấu cách (Spacebar) là phím dài nhất, đặt hai ngón cái lên nhẹ nhàng khi gõ.'
    },
    {
      id: 3155,
      semester: 1,
      lesson: 'Bài 5: Sử dụng bàn phím',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khu vực chính của bàn phím máy tính gồm 5 hàng phím theo thứ tự từ trên xuống dưới là gì?',
      questionVisual: 'keyboard',
      options: [
        'Hàng số -> Hàng trên -> Hàng cơ sở -> Hàng dưới -> Hàng phím chứa phím cách',
        'Hàng cơ sở -> Hàng số -> Hàng dưới -> Hàng trên',
        'Hàng dưới -> Hàng trên -> Hàng số -> Hàng cơ sở',
        'Chỉ có 2 hàng phím chữ cái'
      ],
      correct: 0,
      explanation: 'Từ trên xuống gồm: Hàng phím số, Hàng phím trên, Hàng phím cơ sở, Hàng phím dưới và Hàng có phím dấu cách.'
    },
    {
      id: 3156,
      semester: 1,
      lesson: 'Bài 5: Sử dụng bàn phím',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong phần mềm luyện gõ Kiran’s Typing Tutor, chỉ số "Accuracy" và "Word per Minute" cho biết điều gì?',
      options: [
        'Độ chính xác (%) và tốc độ số từ gõ được trong một phút',
        'Màu sắc màn hình và âm lượng loa',
        'Dung lượng ổ cứng máy tính',
        'Số lượng thư mục đang mở'
      ],
      correct: 0,
      explanation: 'Accuracy đo tỉ lệ gõ chính xác (%), còn Word per Minute (WPM) đo tốc độ số từ mỗi phút.'
    },
    {
      id: 3157,
      semester: 1,
      lesson: 'Bài 6: Khám phá thông tin trên Internet',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Mọi thông tin xuất hiện trên Internet đều chính xác tuyệt đối và đều phù hợp với học sinh lớp 3. ĐÚNG hay SAI?',
      correct: false,
      explanation: 'Sai! Trên Internet có cả thông tin sai lệch hoặc nội dung không phù hợp lứa tuổi nên cần có người lớn hướng dẫn chọn lọc.'
    },
    {
      id: 3158,
      semester: 1,
      lesson: 'Bài 6: Khám phá thông tin trên Internet',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Hoạt động nào sau đây là cách khai thác Internet bổ ích và lành mạnh cho học sinh?',
      questionVisual: 'edge',
      options: [
        'Tìm hiểu kiến thức khoa học, xem dự báo thời tiết, nghe nhạc thiếu nhi có sự hướng dẫn của bố mẹ',
        'Tự ý vào các trang web lạ có hình ảnh bạo lực',
        'Nháy vào các đường link quảng cáo trúng thưởng không rõ nguồn gốc',
        'Ngồi xem video xuyên đêm bỏ ăn ngủ'
      ],
      correct: 0,
      explanation: 'Internet rất hữu ích cho học tập và giải trí lành mạnh khi sử dụng đúng cách và có sự đồng hành của người lớn.'
    },
    {
      id: 3159,
      semester: 1,
      lesson: 'Bài 6: Khám phá thông tin trên Internet',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi đang xem thông tin trên mạng mà vô tình xuất hiện hình ảnh hoặc video có nội dung dọa nạt, bạo lực, em nên làm gì ngay?',
      questionVisual: 'hazard',
      options: [
        'Đóng ngay trang web đó lại và báo cho bố mẹ hoặc thầy cô biết',
        'Tiếp tục bấm xem thêm nhiều video tương tự',
        'Chia sẻ ngay cho các bạn cùng xem',
        'Giấu kín không nói với ai'
      ],
      correct: 0,
      explanation: 'Thoát khỏi trang xấu ngay lập tức và báo cho người lớn giúp em được bảo vệ an toàn.'
    },
    {
      id: 3160,
      semester: 1,
      lesson: 'Bài 7: Sắp xếp để dễ tìm',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Sắp xếp đồ vật theo từng nhóm có chung đặc điểm giúp mọi người tìm kiếm nhanh chóng và giữ ngăn nắp hơn. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Phân loại theo nhóm có đặc điểm chung giúp dễ quản lí và tìm ngay món đồ cần dùng.'
    },
    {
      id: 3161,
      semester: 1,
      lesson: 'Bài 7: Sắp xếp để dễ tìm',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Nếu cần sắp xếp bộ thẻ hình các con vật gồm: cá chép, voi, chim bồ câu, cá vàng, hổ, đại bàng thành 3 nhóm hợp lí theo môi trường sống, em chia thế nào?',
      options: [
        'Nhóm sống dưới nước (cá chép, cá vàng) - Nhóm đi trên cạn (voi, hổ) - Nhóm bay trên không (bồ câu, đại bàng)',
        'Xếp lẫn lộn tất cả vào một hộp duy nhất',
        'Chia theo số chữ cái trong tên của từng bức ảnh',
        'Vứt bớt một nửa số thẻ đi'
      ],
      correct: 0,
      explanation: 'Phân nhóm theo đặc điểm chung (môi trường sống/di chuyển) giúp việc sắp xếp rõ ràng và khoa học.'
    },
    {
      id: 3162,
      semester: 1,
      lesson: 'Bài 7: Sắp xếp để dễ tìm',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong tủ quần áo của gia đình, việc thống nhất quy tắc "ngăn trên để áo, ngăn dưới để quần, hộp nhỏ để tất" mang lại lợi ích gì?',
      options: [
        'Mọi thành viên đều lấy và cất đúng chỗ rất nhanh chóng',
        'Làm quần áo bị trộn lẫn khó tìm hơn',
        'Làm tủ quần áo nhỏ lại',
        'Không có tác dụng gì'
      ],
      correct: 0,
      explanation: 'Quy tắc sắp xếp thống nhất giúp ai cũng tìm thấy đồ cần dùng chỉ trong vài giây.'
    },
    {
      id: 3163,
      semester: 2,
      lesson: 'Bài 8: Sơ đồ hình cây. Tổ chức thông tin trong máy tính',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Quy tắc đặt tên nào sau đây là ĐÚNG khi tạo các thư mục trong máy tính?',
      questionVisual: 'folder',
      options: [
        'Các thư mục con nằm trong cùng một thư mục mẹ không được trùng tên nhau',
        'Hai thư mục con cùng một thư mục mẹ vẫn đặt giống hệt tên nhau được',
        'Tên thư mục không bao giờ được đặt khác nhau',
        'Trong toàn bộ ổ đĩa chỉ được phép có 1 thư mục'
      ],
      correct: 0,
      explanation: 'Trong cùng một thư mục mẹ, các thư mục con phải có tên khác nhau; hai thư mục ở các thư mục mẹ khác nhau có thể trùng tên.'
    },
    {
      id: 3164,
      semester: 2,
      lesson: 'Bài 8: Sơ đồ hình cây. Tổ chức thông tin trong máy tính',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối thành phần trong cây thư mục máy tính với vai trò đúng:',
      leftItems: ['Ổ đĩa (C:, D:)', 'Thư mục (Folder)', 'Tệp (File)'],
      rightItems: [
        'Nơi trực tiếp lưu nội dung văn bản, hình ảnh, bài trình chiếu',
        'Thư mục gốc lớn nhất nằm ở đầu cây thư mục',
        'Biểu tượng kẹp giấy màu vàng dùng để phân nhóm chứa tệp và thư mục con'
      ],
      correct: { 0: 1, 1: 2, 2: 0 },
      explanation: 'Ổ đĩa là gốc -> Thư mục (vàng) là các nhánh phân loại -> Tệp là nơi lưu dữ liệu cuối cùng.'
    },
    {
      id: 3165,
      semester: 2,
      lesson: 'Bài 9: Thực hành với tệp và thư mục trong máy tính',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi mở cửa sổ quản lí tệp và thư mục (This PC / File Explorer), khung bên trái và khung bên phải dùng để làm gì?',
      questionVisual: 'folder',
      options: [
        'Khung trái hiển thị cây thư mục để chọn nhanh; khung phải hiển thị thư mục con và tệp bên trong thư mục đang mở',
        'Khung trái để vẽ tranh; khung phải để nghe nhạc',
        'Cả hai khung đều trống rỗng',
        'Khung trái để tắt máy tính'
      ],
      correct: 0,
      explanation: 'Bố cục hai khung trong File Explorer giúp em vừa quan sát toàn bộ cây thư mục vừa mở xem nội dung từng thư mục.'
    },
    {
      id: 3166,
      semester: 2,
      lesson: 'Bài 9: Thực hành với tệp và thư mục trong máy tính',
      difficulty: 'easy',
      type: 'match',
      question: 'Nối nút lệnh trong thẻ Home của cửa sổ quản lí thư mục với chức năng tương ứng:',
      leftItems: ['New folder', 'Rename', 'Delete'],
      rightItems: ['Đổi tên thư mục', 'Xóa thư mục đã chọn', 'Tạo thư mục mới'],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'New folder: tạo mới; Rename: đổi tên; Delete: xóa.'
    },
    {
      id: 3167,
      semester: 2,
      lesson: 'Bài 9: Thực hành với tệp và thư mục trong máy tính',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Trước khi nhấn nút Delete để xóa một thư mục, em phải kiểm tra thật kĩ để tránh xóa nhầm bài làm của mình hoặc dữ liệu của người khác. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Xóa nhầm tệp hoặc thư mục có thể gây mất dữ liệu học tập quan trọng.'
    },
    {
      id: 3168,
      semester: 2,
      lesson: 'Bài 10: Bảo vệ thông tin khi dùng máy tính',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Những thông tin nào sau đây thuộc thông tin riêng tư của cá nhân và gia đình cần được bảo mật khi sử dụng máy tính?',
      options: [
        'Họ tên, địa chỉ nhà, số điện thoại, mật khẩu, tài khoản ngân hàng, ảnh gia đình',
        'Bảng cửu chương trong sách toán',
        'Tên các hành tinh trong Hệ Mặt Trời',
        'Quy tắc đánh răng 5 bước'
      ],
      correct: 0,
      explanation: 'Thông tin cá nhân, mật khẩu, địa chỉ và ảnh gia đình cần được giữ kín, không chia sẻ cho người lạ.'
    },
    {
      id: 3169,
      semester: 2,
      lesson: 'Bài 10: Bảo vệ thông tin khi dùng máy tính',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Không nên mở hoặc tải xuống các tệp lạ được gửi từ người không quen biết vì có thể chứa mã độc gây hỏng máy hoặc đánh cắp thông tin. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Tệp đính kèm từ người lạ có thể mang theo phần mềm độc hại.'
    },
    {
      id: 3170,
      semester: 2,
      lesson: 'Bài 10: Bảo vệ thông tin khi dùng máy tính',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Điều nguy hiểm nào có thể xảy ra nếu thông tin cá nhân và mật khẩu của gia đình bị lộ cho kẻ xấu trên mạng?',
      questionVisual: 'hazard',
      options: [
        'Kẻ xấu có thể mạo danh, lừa đảo, đe dọa hoặc tống tiền',
        'Máy tính tự động chạy nhanh hơn',
        'Tự động nhận thêm phần mềm học tập miễn phí',
        'Không gây ra bất kì tác hại nào'
      ],
      correct: 0,
      explanation: 'Lộ thông tin cá nhân tạo cơ hội cho kẻ xấu lừa đảo, đe dọa hoặc xâm phạm tài sản.'
    },
    {
      id: 3171,
      semester: 2,
      lesson: 'Bài 12: Tìm hiểu về thế giới tự nhiên',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Phần mềm Kids Games Learning Science giúp học sinh khám phá kiến thức nào một cách sinh động?',
      options: [
        'Khoa học tự nhiên như Hệ Mặt Trời và vòng đời phát triển của động vật',
        'Soạn thảo văn bản hành chính',
        'Sửa chữa quạt điện gia đình',
        'Tính tiền điện nước hàng tháng'
      ],
      correct: 0,
      explanation: 'Kids Games Learning Science là phần mềm học tập tương tác giúp khám phá thế giới tự nhiên.'
    },
    {
      id: 3172,
      semester: 2,
      lesson: 'Bài 12: Tìm hiểu về thế giới tự nhiên',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong Hệ Mặt Trời có 8 hành tinh quay quanh Mặt Trời, hành tinh nào được mệnh danh là sáng nhất và nóng nhất?',
      options: ['Kim tinh (Sao Kim)', 'Trái Đất', 'Thổ tinh', 'Hải Vương tinh'],
      correct: 0,
      explanation: 'Theo bài học khoa học, Kim tinh (Sao Kim) có bầu khí quyển dày giữ nhiệt nên rất sáng và nóng nhất trong Hệ Mặt Trời.'
    },
    {
      id: 3173,
      semester: 2,
      lesson: 'Bài 12: Tìm hiểu về thế giới tự nhiên',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Trong mục Hệ Mặt Trời (Solar System) của Kids Games Learning Science, học sinh được thực hành lắp ghép tên lửa phóng vào không gian. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Trò chơi ghép tên lửa giúp em vừa rèn thao tác chuột vừa khám phá 8 hành tinh.'
    },
    {
      id: 3174,
      semester: 2,
      lesson: 'Bài 13: Luyện tập sử dụng chuột',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong 5 mức của phần mềm Basic Mouse Skills, Mức 5 giúp em luyện tập thành thạo thao tác chuột nào?',
      questionVisual: 'mouse',
      options: [
        'Kéo thả chuột đưa biểu tượng vào ô cửa sổ nhỏ',
        'Chỉ di chuyển chuột không bấm nút',
        'Lăn nút cuộn trang web',
        'Gõ phím Enter'
      ],
      correct: 0,
      explanation: '5 mức tương ứng 5 thao tác: 1. Di chuyển, 2. Nháy chuột, 3. Nháy đúp, 4. Nháy nút phải, 5. Kéo thả chuột.'
    },
    {
      id: 3175,
      semester: 2,
      lesson: 'Bài 13: Luyện tập sử dụng chuột',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khi đọc văn bản dài, lăn nút cuộn chuột về phía trước sẽ giúp trang màn hình cuộn xuống xem phần tiếp theo. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Lăn nút cuộn về phía trước để xem trang sau (cuộn xuống), lăn về phía sau để quay lại trang trước.'
    },
    {
      id: 3176,
      semester: 2,
      lesson: 'Bài 14: Em thực hiện công việc như thế nào?',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Chia một công việc lớn thành nhiều việc nhỏ hơn giúp em dễ hiểu, dễ thực hiện và dễ kiểm tra lỗi sai hơn. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Chia nhỏ công việc còn giúp nhiều bạn cùng phối hợp thực hiện nhanh chóng (ví dụ trực nhật lớp).'
    },
    {
      id: 3177,
      semester: 2,
      lesson: 'Bài 14: Em thực hiện công việc như thế nào?',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong công việc "Đánh răng", bước "Chải răng" lại có thể chia thành những việc nhỏ hơn nào?',
      options: [
        'Chải mặt ngoài, mặt trong và mặt nhai của hàm trên, hàm dưới',
        'Vứt bàn chải đi trước khi lấy kem',
        'Súc miệng trước khi bôi kem đánh răng',
        'Không cần chia bước nào cả'
      ],
      correct: 0,
      explanation: 'Một bước lớn có thể tiếp tục chia thành các thao tác nhỏ rõ ràng để làm sạch đều mọi vùng răng.'
    },
    {
      id: 3178,
      semester: 2,
      lesson: 'Bài 14: Em thực hiện công việc như thế nào?',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi viết chỉ dẫn từng bước cho rô-bốt đi trên lưới ô vuông tới vị trí kho báu, nếu ta hoán đổi nhầm thứ tự "Quay phải" và "Tiến 1 ô", điều gì sẽ xảy ra?',
      options: [
        'Rô-bốt đi sai hướng và không tới được đúng vị trí cần đến',
        'Rô-bốt vẫn luôn đi tới đúng vị trí như cũ',
        'Rô-bốt bay lên bầu trời',
        'Lưới ô vuông tự biến đổi theo rô-bốt'
      ],
      correct: 0,
      explanation: 'Thực hiện đúng thứ tự từng bước là điều kiện bắt buộc để đạt được kết quả đúng.'
    },
    {
      id: 3179,
      semester: 2,
      lesson: 'Bài 15: Công việc được thực hiện theo điều kiện',
      difficulty: 'easy',
      type: 'text',
      question: 'Để diễn đạt rõ ràng một công việc được thực hiện theo điều kiện, ta dùng mẫu câu: "____ <điều kiện xảy ra> thì <thực hiện việc>".',
      correct: 'nếu',
      explanation: 'Mẫu câu chuẩn diễn đạt điều kiện là "Nếu <điều kiện xảy ra> thì <thực hiện việc>".'
    },
    {
      id: 3180,
      semester: 2,
      lesson: 'Bài 15: Công việc được thực hiện theo điều kiện',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Tình huống nào dưới đây thể hiện rõ công việc được thực hiện theo điều kiện?',
      options: [
        'Nếu gặp cô giáo ở sân trường thì em cúi đầu lễ phép chào cô',
        'Mỗi tuần đều có bảy ngày từ thứ Hai đến Chủ nhật',
        'Quyển sách giáo khoa Tin học 3 có bìa màu xanh',
        'Con mèo có bốn chân và một chiếc đuôi'
      ],
      correct: 0,
      explanation: 'Hành động "lễ phép chào cô" được thực hiện khi thỏa mãn điều kiện "gặp cô giáo".'
    },
    {
      id: 3181,
      semester: 2,
      lesson: 'Bài 16: Công việc của em và sự trợ giúp của máy tính',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trước khi bắt đầu giải quyết một công việc hay bài toán, em cần xác định rõ hai yếu tố nào?',
      options: [
        'Những gì đã có (dữ liệu ban đầu) và kết quả cần đạt được',
        'Giá tiền máy tính và màu sơn tường lớp học',
        'Chỉ cần đoán kết quả mà không cần dữ liệu ban đầu',
        'Chỉ cần mở phần mềm lên rồi tắt đi'
      ],
      correct: 0,
      explanation: 'Xác định rõ "những gì đã có" và "kết quả cần đạt" là bước đầu tiên giúp lập kế hoạch giải quyết vấn đề hiệu quả.'
    },
    {
      id: 3182,
      semester: 2,
      lesson: 'Bài 16: Công việc của em và sự trợ giúp của máy tính',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi làm dự án "Tạo bài trình chiếu 6 trang về quy trình trồng hoa", việc nhỏ nào dưới đây cần trực tiếp thực hiện trên máy tính?',
      questionVisual: 'powerpoint',
      options: [
        'Tìm hình ảnh minh họa, gõ nội dung lên các trang chiếu và lưu tệp PowerPoint',
        'Xúc đất cho vào chậu hoa ở ngoài vườn',
        'Tưới nước hằng ngày cho hạt nảy mầm',
        'Lau bảng đen của lớp học'
      ],
      correct: 0,
      explanation: 'Máy tính hỗ trợ tìm tư liệu ảnh, soạn nội dung, thiết kế trình chiếu đẹp và lưu trữ sản phẩm.'
    },
    {
      id: 3183,
      semester: 1,
      lesson: 'Bài 1: Thông tin và quyết định',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trên đường đi học về, nghe thấy tiếng còi xe cứu hỏa vang lên phía sau, bạn Nam nhanh chóng đi sát vào lề đường bên phải để nhường đường. Thông tin Nam vừa thu nhận được là gì?',
      options: [
        'Nam đi sát vào lề đường bên phải',
        'Tiếng còi xe cứu hỏa',
        'Chiếc xe cứu hỏa đang chạy rất nhanh',
        'Nam nhường đường cho xe đi qua'
      ],
      correct: 1,
      explanation: 'Thông tin bạn Nam thu nhận qua thính giác là "tiếng còi xe cứu hỏa"; còn việc đi sát lề đường là quyết định hành động.'
    },
    {
      id: 3184,
      semester: 1,
      lesson: 'Bài 5: Sử dụng bàn phím',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khi gõ phím xong, em cần đưa hai bàn tay trở về vị trí xuất phát trên hàng phím cơ sở. ĐÚNG hay SAI?',
      questionVisual: 'keyboard',
      correct: true,
      explanation: 'Đúng! Đưa các ngón tay về hàng phím cơ sở (A-S-D-F và J-K-L-;) giúp gõ nhanh, chính xác và không bị mỏi tay.'
    },
    {
      id: 3185,
      semester: 1,
      lesson: 'Bài 6: Khám phá thông tin trên Internet',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khi sử dụng Internet, học sinh cần có sự đồng ý và hướng dẫn của thầy cô hoặc cha mẹ để bảo đảm an toàn. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Không phải mọi thông tin trên Internet đều chính xác hoặc phù hợp lứa tuổi nên cần có người lớn đồng hành, hướng dẫn.'
    },
    {
      id: 3186,
      semester: 1,
      lesson: 'Bài 4: Làm việc với máy tính',
      difficulty: 'medium',
      type: 'match',
      question: 'Hãy nối thao tác với chuột ở cột trái với cách thực hiện thích hợp ở cột phải.',
      leftItems: [
        'Nháy chuột',
        'Nháy nút phải chuột',
        'Nháy đúp chuột',
        'Kéo thả chuột'
      ],
      rightItems: [
        'Dùng ngón trỏ nhấn nút trái chuột hai lần liên tiếp thật nhanh',
        'Dùng ngón giữa nhấn nút phải chuột một lần',
        'Nhấn giữ nút trái chuột, di chuyển con trỏ đến vị trí mới rồi thả tay',
        'Dùng ngón trỏ nhấn nút trái chuột một lần rồi thả tay'
      ],
      correct: { 0: 3, 1: 1, 2: 0, 3: 2 },
      explanation: 'Nháy chuột: trái 1 lần; Nháy nút phải: giữa nhấn phải 1 lần; Nháy đúp: trái 2 lần liên tiếp thật nhanh; Kéo thả: giữ nút trái, kéo và thả.'
    }
  ],
  congnghe: [
    // HK1: Phần 1 - Công nghệ và đời sống (Bài 1 - 6)
    {
      id: 3201,
      semester: 1,
      lesson: 'Bài 1: Tự nhiên và công nghệ',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Nhóm nào sau đây chỉ gồm các SẢN PHẨM CÔNG NGHỆ do con người tạo ra?',
      options: [
        'Cây phượng, hòn đá, dòng sông',
        'Đèn học, quạt điện, ti vi, tủ lạnh',
        'Mặt trời, đám mây, con chim',
        'Cát, đất, nước mưa'
      ],
      correct: 1,
      explanation: 'Đèn học, quạt điện, ti vi, tủ lạnh đều do con người chế tạo để phục vụ cuộc sống.'
    },
    {
      id: 3202,
      semester: 1,
      lesson: 'Bài 1: Tự nhiên và công nghệ',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Cây xanh, đất, nước, đá là những đối tượng tự nhiên có sẵn, không phải sản phẩm công nghệ. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Đối tượng tự nhiên tồn tại sẵn trong tự nhiên, không do con người sản xuất.'
    },
    {
      id: 3203,
      semester: 1,
      lesson: 'Bài 1: Tự nhiên và công nghệ',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối sản phẩm công nghệ với tác dụng chính của nó trong gia đình:',
      leftItems: ['Đèn học', 'Tủ lạnh', 'Quạt điện'],
      rightItems: ['Tạo gió làm mát', 'Chiếu sáng, bảo vệ mắt khi học', 'Bảo quản thực phẩm tươi lâu'],
      correct: { 0: 1, 1: 2, 2: 0 },
      explanation: 'Đèn học để chiếu sáng học tập; Tủ lạnh bảo quản thực phẩm; Quạt điện làm mát.'
    },
    {
      id: 3204,
      semester: 1,
      lesson: 'Bài 2: Sử dụng đèn học',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Bộ phận nào của đèn học giúp tập trung ánh sáng xuống bàn và tránh chói mắt?',
      questionVisual: 'lamp',
      options: ['Đế đèn', 'Chụp đèn', 'Dây nguồn', 'Phích cắm'],
      correct: 1,
      explanation: 'Chụp đèn bao quanh bóng đèn giúp hướng ánh sáng xuống trang sách và giảm lóa mắt.'
    },
    {
      id: 3205,
      semester: 1,
      lesson: 'Bài 2: Sử dụng đèn học',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Để tránh bóng bàn tay che khuất chữ khi viết bài bằng tay phải, em nên đặt đèn học ở phía nào?',
      questionVisual: 'lamp',
      options: [
        'Phía bên trái của bàn học',
        'Phía bên phải sát tay cầm bút',
        'Chiếu thẳng từ trước mặt vào mắt',
        'Đặt dưới gầm bàn'
      ],
      correct: 0,
      explanation: 'Đặt đèn phía đối diện tay thuận (bên trái nếu viết tay phải) giúp ánh sáng không bị tay che bóng.'
    },
    {
      id: 3206,
      semester: 1,
      lesson: 'Bài 2: Sử dụng đèn học',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Khi bóng đèn học vừa tắt xong, em có thể chạm tay ngay vào bóng đèn để lau bụi. ĐÚNG hay SAI?',
      correct: false,
      explanation: 'Sai! Bóng đèn vừa sáng thường vẫn còn nóng, chạm vào có thể gây bỏng tay.'
    },
    {
      id: 3207,
      semester: 1,
      lesson: 'Bài 3: Sử dụng quạt điện',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trên chiếc quạt bàn, bộ phận nào dùng để điều chỉnh quạt quay sang trái, sang phải giúp tỏa gió đều?',
      questionVisual: 'fan',
      options: ['Đế quạt', 'Tuốc năng', 'Lồng quạt', 'Dây nguồn'],
      correct: 1,
      explanation: 'Tuốc năng (nút ấn/kéo phía sau hộp động cơ) giúp đầu quạt quay đổi hướng gió.'
    },
    {
      id: 3208,
      semester: 1,
      lesson: 'Bài 3: Sử dụng quạt điện',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Loại quạt không cánh hiện đại (Air Multiplier) được nhà sáng chế James Dyson giới thiệu vào năm 2009 có ưu điểm nổi bật nào?',
      options: [
        'Không dùng điện',
        'An toàn hơn cho trẻ nhỏ vì không có cánh quạt quay lộ ra ngoài',
        'Chỉ quay được bằng tay',
        'Làm nóng không khí thay vì làm mát'
      ],
      correct: 1,
      explanation: 'Quạt không cánh giấu bộ phận tạo gió bên trong đế nên an toàn và dễ vệ sinh hơn.'
    },
    {
      id: 3209,
      semester: 1,
      lesson: 'Bài 3: Sử dụng quạt điện',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi quạt điện đang quay mà phát ra tiếng kêu lạ hoặc rung lắc mạnh, em cần làm gì?',
      options: [
        'Thọc que vào lồng quạt kiểm tra',
        'Tắt quạt ngay và báo cho người lớn',
        'Đổ nước vào hộp động cơ',
        'Vẫn để quạt chạy bình thường'
      ],
      correct: 1,
      explanation: 'Tắt nguồn và báo người lớn là cách xử lí an toàn khi thiết bị điện có dấu hiệu hỏng hóc.'
    },
    {
      id: 3210,
      semester: 1,
      lesson: 'Bài 4: Sử dụng máy thu thanh',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Máy thu thanh (Ra-đi-ô) truyền tải đến người nghe loại thông tin nào?',
      questionVisual: 'radio',
      options: ['Chỉ có hình ảnh', 'Chỉ có âm thanh', 'Cả hình ảnh và âm thanh', 'Văn bản in trên giấy'],
      correct: 1,
      explanation: 'Máy thu thanh thu sóng từ đài phát thanh và phát ra âm thanh qua loa.'
    },
    {
      id: 3211,
      semester: 1,
      lesson: 'Bài 4: Sử dụng máy thu thanh',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối nút điều khiển trên máy thu thanh với chức năng đúng:',
      leftItems: ['ON / OFF', 'VOLUME', 'TUNING'],
      rightItems: ['Xoay dò kênh/tần số đài', 'Bật hoặc tắt máy', 'Điều chỉnh âm lượng to nhỏ'],
      correct: { 0: 1, 1: 2, 2: 0 },
      explanation: 'ON/OFF bật tắt máy; VOLUME chỉnh âm lượng; TUNING xoay dò kênh phát thanh.'
    },
    {
      id: 3212,
      semester: 1,
      lesson: 'Bài 4: Sử dụng máy thu thanh',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi nghe máy thu thanh thấy âm thanh bị ù, rè hoặc bắt sóng yếu, em có thể làm gì để nghe rõ hơn?',
      options: [
        'Đập mạnh vào vỏ máy',
        'Điều chỉnh lại hướng ăng-ten hoặc đặt máy ở nơi thông thoáng hơn',
        'Nhúng máy vào nước',
        'Tháo loa ra ngoài'
      ],
      correct: 1,
      explanation: 'Kéo dài, xoay hướng ăng-ten và di chuyển vị trí đặt máy giúp thu tín hiệu sóng tốt hơn.'
    },
    {
      id: 3213,
      semester: 1,
      lesson: 'Bài 5: Sử dụng máy thu hình',
      difficulty: 'easy',
      type: 'mcq',
      question: 'So với máy thu thanh, máy thu hình (Ti vi) phát ra thông tin dưới dạng nào?',
      questionVisual: 'tv',
      options: ['Chỉ có âm thanh', 'Cả hình ảnh và âm thanh', 'Chỉ có chữ viết', 'Chỉ có hình ảnh tĩnh'],
      correct: 1,
      explanation: 'Máy thu hình (ti vi) thu tín hiệu từ đài truyền hình để phát ra cả hình ảnh lẫn âm thanh.'
    },
    {
      id: 3214,
      semester: 1,
      lesson: 'Bài 5: Sử dụng máy thu hình',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Đài Truyền hình Việt Nam (VTV) phát sóng buổi đầu tiên vào ngày tháng năm nào?',
      options: ['Ngày 7/9/1970', 'Ngày 2/9/1945', 'Ngày 19/5/1990', 'Ngày 1/6/2000'],
      correct: 0,
      explanation: 'Theo SGK Công nghệ 3, Đài Truyền hình Việt Nam (VTV) phát sóng buổi đầu tiên vào ngày 7/9/1970.'
    },
    {
      id: 3215,
      semester: 1,
      lesson: 'Bài 5: Sử dụng máy thu hình',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khi xem ti vi, em nên ngồi chính diện và giữ khoảng cách an toàn, không ngồi quá sát màn hình. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Ngồi chính diện và giữ khoảng cách hợp lí giúp bảo vệ thị lực và cột sống.'
    },
    {
      id: 3216,
      semester: 1,
      lesson: 'Bài 6: An toàn với môi trường công nghệ trong gia đình',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Biển cảnh báo hình tam giác nền vàng, viền đỏ có hình tia sét thường cảnh báo nguy hiểm gì?',
      questionVisual: 'traffic_warning',
      options: ['Nguy hiểm về điện', 'Đường dành cho người đi bộ', 'Nơi cất đồ chơi', 'Khu vực trồng hoa'],
      correct: 0,
      explanation: 'Hình tam giác vàng viền đỏ có tia sét là biển cảnh báo nguy hiểm có điện.'
    },
    {
      id: 3217,
      semester: 1,
      lesson: 'Bài 6: An toàn với môi trường công nghệ trong gia đình',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi phát hiện người bị điện giật trong nhà, việc ĐẦU TIÊN em cần làm là gì?',
      options: [
        'Chạy lại nắm tay kéo người đó ra ngay',
        'Ngắt nguồn điện (tắt cầu dao/aptomat) hoặc gọi người lớn, sau đó gọi 115',
        'Tạt nước vào người bị nạn',
        'Đứng im không gọi ai'
      ],
      correct: 1,
      explanation: 'Tuyệt đối không chạm trực tiếp vào người đang bị điện giật khi chưa ngắt nguồn điện.'
    },
    {
      id: 3218,
      semester: 1,
      lesson: 'Bài 6: An toàn với môi trường công nghệ trong gia đình',
      difficulty: 'medium',
      type: 'text',
      question: 'Nếu trong nhà xảy ra cháy có nhiều khói, em dùng khăn ẩm che mũi miệng, cúi khom người thoát ra ngoài và gọi số cứu hỏa nào? (Nhập 3 chữ số)',
      correct: '114',
      explanation: '114 là số điện thoại khẩn cấp gọi lực lượng Cảnh sát Phòng cháy chữa cháy và Cứu nạn cứu hộ.'
    },
    {
      id: 3219,
      semester: 1,
      lesson: 'Bài 6: An toàn với môi trường công nghệ trong gia đình',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Cách sử dụng điều hòa nhiệt độ nào sau đây vừa tốt cho sức khỏe vừa tiết kiệm điện?',
      options: [
        'Bật nhiệt độ 16°C suốt cả ngày và mở toang cửa sổ',
        'Cài đặt nhiệt độ khoảng 26 – 28°C và đóng kín cửa phòng',
        'Bật tắt liên tục mỗi 5 phút',
        'Để cửa phòng mở để làm mát cả sân nhà'
      ],
      correct: 1,
      explanation: 'Mức 26–28°C trong phòng kín giúp cơ thể dễ chịu và tiết kiệm điện năng.'
    },
    // HK2: Phần 2 - Thủ công kĩ thuật (Bài 7 - 10)
    {
      id: 3220,
      semester: 2,
      lesson: 'Bài 7: Dụng cụ và vật liệu làm thủ công',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Dụng cụ nào dùng để cắt giấy, bìa khi làm đồ dùng học tập?',
      questionVisual: 'scissors',
      options: ['Thước kẻ', 'Bút chì', 'Kéo', 'Hồ dán'],
      correct: 2,
      explanation: 'Kéo là dụng cụ thủ công chuyên dùng để cắt vật liệu mỏng như giấy, bìa.'
    },
    {
      id: 3221,
      semester: 2,
      lesson: 'Bài 7: Dụng cụ và vật liệu làm thủ công',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong làm thủ công, dụng cụ com-pa được dùng để làm gì?',
      questionVisual: 'compass',
      options: ['Cắt thẳng tờ giấy', 'Vẽ đường tròn đều đẹp', 'Dán hai mảnh bìa', 'Nặn đất sét'],
      correct: 1,
      explanation: 'Com-pa có một chân kim và một chân chì dùng để quay vẽ các đường tròn chính xác.'
    },
    {
      id: 3222,
      semester: 2,
      lesson: 'Bài 7: Dụng cụ và vật liệu làm thủ công',
      difficulty: 'easy',
      type: 'match',
      question: 'Nối dụng cụ thủ công với công dụng tương ứng:',
      leftItems: ['Kéo', 'Thước kẻ', 'Bút chì'],
      rightItems: ['Vẽ phác thảo, đánh dấu nét cắt', 'Đo độ dài và kẻ đường thẳng', 'Cắt rời các chi tiết giấy, bìa'],
      correct: { 0: 2, 1: 1, 2: 0 },
      explanation: 'Kéo để cắt; Thước kẻ để đo và kẻ thẳng; Bút chì để vẽ, đánh dấu.'
    },
    {
      id: 3223,
      semester: 2,
      lesson: 'Bài 7: Dụng cụ và vật liệu làm thủ công',
      difficulty: 'medium',
      type: 'text',
      question: 'Mặt sau của tờ giấy thủ công thường có in các ô vuông (kẻ ô ____) để giúp em đo và cắt thẳng dễ dàng hơn.',
      correct: 'li',
      acceptedAnswers: ['li', 'ly'],
      explanation: 'Các ô li giúp đếm số ô để xác định kích thước chính xác khi gấp hoặc cắt giấy.'
    },
    {
      id: 3224,
      semester: 2,
      lesson: 'Bài 7: Dụng cụ và vật liệu làm thủ công',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Hành động nào thể hiện sự an toàn khi đưa kéo cho bạn?',
      options: [
        'Cầm tay cầm và chĩa mũi nhọn về phía bạn',
        'Ném chiếc kéo qua bàn cho bạn bắt',
        'Gấp khép mũi kéo, cầm vào phần lưỡi kéo và hướng tay cầm về phía bạn',
        'Vừa chạy vừa cầm kéo trên tay'
      ],
      correct: 2,
      explanation: 'Cầm phần lưỡi đã khép kín và đưa tay cầm về phía người nhận giúp tránh làm bạn bị thương.'
    },
    {
      id: 3225,
      semester: 2,
      lesson: 'Bài 7: Dụng cụ và vật liệu làm thủ công',
      difficulty: 'easy',
      type: 'text',
      question: 'Để dán các bộ phận bằng giấy lại với nhau, em dùng hồ dán hoặc ____ dính.',
      correct: 'băng',
      explanation: 'Băng dính và hồ dán là vật liệu kết dính phổ biến trong môn thủ công.'
    },
    {
      id: 3226,
      semester: 2,
      lesson: 'Bài 8: Làm đồ dùng học tập',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi làm chiếc thước kẻ bằng giấy bìa (dài 17 cm, rộng 4 cm) với thang đo từ 0 đến 15 cm, cần kẻ tất cả bao nhiêu vạch dài cách nhau 1 cm?',
      questionVisual: 'ruler',
      options: ['14 vạch', '15 vạch', '16 vạch', '17 vạch'],
      correct: 2,
      explanation: 'Đánh số từ vạch 0 đến vạch 15 gồm tất cả 16 vạch dài cách đều nhau 1 cm.'
    },
    {
      id: 3227,
      semester: 2,
      lesson: 'Bài 8: Làm đồ dùng học tập',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Nếu dùng quá nhiều hồ dán lỏng trên giấy mỏng, giấy sẽ bị ướt sũng, nhăn nheo và dễ rách. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Chỉ cần bôi một lớp hồ dán mỏng đều để sản phẩm phẳng đẹp và dính chắc.'
    },
    {
      id: 3228,
      semester: 2,
      lesson: 'Bài 9: Làm biển báo giao thông',
      difficulty: 'easy',
      type: 'match',
      question: 'Nối đặc điểm nhận dạng biển báo giao thông với đúng nhóm biển báo:',
      leftItems: ['Hình tròn, viền đỏ, nền trắng', 'Hình tam giác vàng, viền đỏ', 'Hình vuông/chữ nhật nền xanh dương'],
      rightItems: ['Biển báo nguy hiểm', 'Biển báo cấm', 'Biển chỉ dẫn'],
      correct: { 0: 1, 1: 0, 2: 2 },
      explanation: 'Tròn viền đỏ: Cấm; Tam giác vàng viền đỏ: Nguy hiểm; Vuông/chữ nhật xanh dương: Chỉ dẫn.'
    },
    {
      id: 3229,
      semester: 2,
      lesson: 'Bài 9: Làm biển báo giao thông',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Biển báo giao thông dưới đây (Cấm đi ngược chiều) thuộc nhóm biển báo nào?',
      questionVisual: 'traffic_stop',
      options: ['Biển chỉ dẫn', 'Biển báo nguy hiểm', 'Biển báo cấm', 'Biển phụ'],
      correct: 2,
      explanation: 'Hình tròn nền đỏ có gạch ngang màu trắng là biển "Cấm đi ngược chiều", thuộc nhóm biển báo cấm.'
    },
    {
      id: 3230,
      semester: 2,
      lesson: 'Bài 9: Làm biển báo giao thông',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Biển báo dưới đây có hình dáng đặc trưng của nhóm biển báo nào?',
      questionVisual: 'traffic_warning',
      options: ['Nhóm biển báo cấm', 'Nhóm biển báo nguy hiểm', 'Nhóm biển chỉ dẫn', 'Biển hiệu lệnh'],
      correct: 1,
      explanation: 'Hình tam giác đều nền vàng, viền đỏ là đặc điểm nhận biết nhóm biển báo nguy hiểm.'
    },
    {
      id: 3231,
      semester: 2,
      lesson: 'Bài 9: Làm biển báo giao thông',
      difficulty: 'easy',
      type: 'text',
      question: 'Biển báo chỉ dẫn thường có nền màu ____ dương (hoặc xanh lam).',
      questionVisual: 'traffic_info',
      correct: 'xanh',
      explanation: 'Các biển chỉ dẫn (như bến xe buýt, chỗ đỗ cho người khuyết tật) có nền màu xanh dương.'
    },
    {
      id: 3232,
      semester: 2,
      lesson: 'Bài 9: Làm biển báo giao thông',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi làm mô hình biển báo giao thông, phần chân đế thường nặn từ đất nặn to và chắc để làm gì?',
      options: [
        'Để làm cột biển báo nhẹ đi',
        'Để giữ trọng tâm giúp cột biển báo đứng vững, không bị đổ',
        'Để vẽ vạch chia lên cột',
        'Để dán thay băng dính'
      ],
      correct: 1,
      explanation: 'Chân đế rộng và nặng vừa phải tạo điểm tựa vững chắc cho thân cột biển báo.'
    },
    {
      id: 3233,
      semester: 2,
      lesson: 'Bài 9: Làm biển báo giao thông',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Theo bài học, khi làm mặt biển báo cấm đi ngược chiều có đường kính 6 cm bằng com-pa, em mở khẩu độ com-pa (bán kính) là bao nhiêu?',
      questionVisual: 'compass',
      options: ['6 cm', '3 cm', '12 cm', '1,5 cm'],
      correct: 1,
      explanation: 'Bán kính bằng một nửa đường kính: 6 cm : 2 = 3 cm.'
    },
    {
      id: 3234,
      semester: 2,
      lesson: 'Bài 10: Làm đồ chơi',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Thông điệp "4Đ" trong việc sử dụng đồ chơi an toàn, văn minh gồm những chữ nào?',
      options: [
        'Đúng lúc, Đúng chỗ, Đúng cách, Đúng thời lượng',
        'Đắt tiền, Đẹp mắt, Độc đáo, Đầy đủ',
        'Đúng giờ, Đúng lớp, Đúng bạn, Đúng tên',
        'Đứng yên, Đi chậm, Đeo kính, Đội mũ'
      ],
      correct: 0,
      explanation: 'Quy tắc 4Đ: chơi đúng lúc, đúng chỗ, đúng cách và đúng thời lượng để vừa vui vừa an toàn, không ảnh hưởng việc học.'
    },
    {
      id: 3235,
      semester: 2,
      lesson: 'Bài 10: Làm đồ chơi',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi làm xe đồ chơi bằng tấm pho-mếch, vì sao người ta luồn que tre (trục bánh xe) qua bên trong một đoạn ống hút gắn vào thân xe?',
      options: [
        'Để bánh xe dính chặt không quay được',
        'Để trục que tre và bánh xe quay trơn tru mà không tuột khỏi thân xe',
        'Để xe nặng gấp đôi',
        'Để trang trí cho đẹp thôi'
      ],
      correct: 1,
      explanation: 'Ống hút đóng vai trò ống lót cố định trên thân xe giúp trục que tre xoay tự do bên trong.'
    },
    {
      id: 3236,
      semester: 2,
      lesson: 'Bài 10: Làm đồ chơi',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Sử dụng vật liệu tái chế như vỏ hộp giấy, ống hút, chai nhựa sạch để làm đồ chơi giúp tiết kiệm và bảo vệ môi trường. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Tận dụng vật liệu tái chế giúp giảm rác thải và phát huy sự sáng tạo.'
    },
    {
      id: 3237,
      semester: 2,
      lesson: 'Bài 10: Làm đồ chơi',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Để tính tổng chi phí làm một món đồ chơi thủ công từ bảng giá, em thực hiện theo trình tự nào?',
      options: [
        'Cộng bừa giá các vật liệu lại',
        'Liệt kê tên & số lượng vật liệu -> Tìm đơn giá -> Tính tiền từng loại -> Cộng tất cả thành tổng chi phí',
        'Chỉ tính tiền kéo và thước kẻ',
        'Lấy số lượng chia cho giá tiền'
      ],
      correct: 1,
      explanation: '4 bước tính chi phí: liệt kê vật liệu & số lượng -> tra giá -> nhân tính từng khoản -> cộng tổng.'
    },
    {
      id: 3238,
      semester: 2,
      lesson: 'Bài 10: Làm đồ chơi',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Sau mỗi giờ học thực hành làm thủ công, việc cuối cùng học sinh cần làm là gì?',
      options: [
        'Để giấy vụn dưới gầm bàn',
        'Thu dọn dụng cụ gọn gàng, nhặt giấy vụn bỏ vào thùng rác và rửa tay sạch',
        'Quét rác sang bàn bên cạnh',
        'Cất kéo đang mở vào cặp sách'
      ],
      correct: 1,
      explanation: 'Thu dọn gọn gàng, giữ vệ sinh lớp học và rửa tay sạch sẽ là thói quen tốt sau khi thực hành.'
    },
    {
      id: 3239,
      semester: 1,
      lesson: 'Bài 2: Sử dụng đèn học',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Đèn học gia đình thường gồm 6 bộ phận cơ bản nào?',
      questionVisual: 'lamp',
      options: [
        'Bóng đèn, chụp đèn, thân đèn, đế đèn, công tắc, dây nguồn',
        'Cánh quạt, lồng quạt, tuốc năng, đế quạt',
        'Ăng-ten, nút dò đài, loa',
        'Màn hình, bàn phím, chuột'
      ],
      correct: 0,
      explanation: '6 bộ phận chính của đèn học gồm: bóng đèn, chụp đèn, thân đèn, đế đèn, công tắc và dây nguồn.'
    },
    {
      id: 3240,
      semester: 1,
      lesson: 'Bài 6: An toàn với môi trường công nghệ trong gia đình',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi bị bỏng nhẹ do chạm phải hơi nước nóng hoặc bề mặt nóng, bước sơ cứu ban đầu đúng là gì?',
      options: [
        'Bôi kem đánh răng hoặc nước mắm lên vết bỏng',
        'Rửa và làm mát vùng da bị bỏng dưới vòi nước sạch nguội rồi băng gạc nhẹ, báo người lớn',
        'Chọc vỡ ngay các nốt phồng rộp',
        'Chườm đá trực tiếp thật lâu'
      ],
      correct: 1,
      explanation: 'Làm mát dưới vòi nước sạch nguội giúp hạ nhiệt vùng da bỏng an toàn và tránh nhiễm trùng.'
    },
    {
      id: 3241,
      semester: 2,
      lesson: 'Bài 8: Làm đồ dùng học tập',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Thước kẻ giấy bìa đạt yêu cầu trong bài thực hành cần đảm bảo điều kiện nào?',
      questionVisual: 'ruler',
      options: [
        'Cắt cong vênh và các vạch chia to nhỏ không đều',
        'Mép thước thẳng, đúng kích thước (17 cm × 4 cm), chắc chắn và các vạch chia đều nhau 1 cm',
        'Không cần đánh số trên thước',
        'Làm bằng giấy ăn mỏng'
      ],
      correct: 1,
      explanation: 'Thước kẻ thẳng mép, vạch chia chính xác giúp đo đạc và kẻ đường thẳng chuẩn xác.'
    },
    {
      id: 3242,
      semester: 2,
      lesson: 'Bài 8: Làm đồ dùng học tập',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Giữa hai vạch chia dài cách nhau 1 cm trên thước kẻ học sinh thường có thêm một vạch chia ngắn ở vị trí 0,5 cm để đo chính xác hơn. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Các vạch ngắn xen kẽ ở giữa giúp chia nửa centimet (5 mm) để đo đạc chi tiết hơn.'
    },
    {
      id: 3243,
      semester: 1,
      lesson: 'Bài 1: Tự nhiên và công nghệ',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Các sản phẩm công nghệ thường được chế tạo từ những vật liệu có sẵn trong tự nhiên hoặc vật liệu nhân tạo do con người tạo ra. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Ví dụ bàn ghế làm từ gỗ tự nhiên, còn vỏ quạt điện hay đèn học làm từ nhựa nhân tạo.'
    },
    {
      id: 3244,
      semester: 1,
      lesson: 'Bài 1: Tự nhiên và công nghệ',
      difficulty: 'medium',
      type: 'match',
      question: 'Phân loại các sự vật sau thuộc nhóm Đối tượng tự nhiên hay Sản phẩm công nghệ:',
      leftItems: ['Dòng sông và hòn đá', 'Chiếc ti vi và tủ lạnh', 'Cây phượng và đám mây'],
      rightItems: ['Sản phẩm công nghệ', 'Đối tượng tự nhiên', 'Đối tượng tự nhiên'],
      correct: { 0: 1, 1: 0, 2: 2 },
      explanation: 'Dòng sông, hòn đá, cây phượng, đám mây là đối tượng tự nhiên; ti vi và tủ lạnh do con người chế tạo là sản phẩm công nghệ.'
    },
    {
      id: 3245,
      semester: 1,
      lesson: 'Bài 2: Sử dụng đèn học',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Nếu em viết bài bằng tay phải thì nên đặt đèn học ở phía bên trái để tránh bóng của bàn tay che khuất chữ đang viết. ĐÚNG hay SAI?',
      questionVisual: 'lamp',
      correct: true,
      explanation: 'Đúng! Luôn đặt đèn học ở phía đối diện với tay thuận của mình.'
    },
    {
      id: 3246,
      semester: 1,
      lesson: 'Bài 3: Sử dụng quạt điện',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Bộ phận nào của chiếc quạt bàn trực tiếp quay để tạo ra luồng gió làm mát không khí?',
      questionVisual: 'fan',
      options: ['Cánh quạt', 'Đế quạt', 'Dây nguồn', 'Nút hẹn giờ'],
      correct: 0,
      explanation: 'Động cơ làm quay cánh quạt giúp luân chuyển không khí tạo thành gió mát.'
    },
    {
      id: 3247,
      semester: 1,
      lesson: 'Bài 3: Sử dụng quạt điện',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Nếu chiếc quạt điện đang chạy bỗng phát ra tiếng kêu lạ, rung lắc mạnh hoặc có mùi khét, em cần làm gì ngay?',
      questionVisual: 'hazard',
      options: [
        'Tắt ngay công tắc quạt và báo cho người lớn kiểm tra',
        'Cứ để quạt chạy tiếp cho đến khi tự dừng',
        'Đổ nước lên hộp động cơ quạt',
        'Thọc ngón tay vào giữ cánh quạt lại'
      ],
      correct: 0,
      explanation: 'Tắt quạt ngay và nhờ người lớn xử lí để phòng tránh chập cháy, hỏng hóc nguy hiểm.'
    },
    {
      id: 3248,
      semester: 1,
      lesson: 'Bài 4: Sử dụng máy thu thanh (Ra-đi-ô)',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Ở Việt Nam, Đài phát thanh quốc gia phát sóng các kênh như VOV1 Thời sự, VOV Giao thông có tên gọi là gì?',
      questionVisual: 'radio',
      options: [
        'Đài Tiếng nói Việt Nam (VOV)',
        'Đài Truyền hình Việt Nam (VTV)',
        'Đài Khí tượng Thủy văn',
        'Trung tâm Điện lực'
      ],
      correct: 0,
      explanation: 'Đài Tiếng nói Việt Nam (VOV) thành lập tháng 9/1945 chuyên phát các chương trình phát thanh qua sóng ra-đi-ô.'
    },
    {
      id: 3249,
      semester: 1,
      lesson: 'Bài 4: Sử dụng máy thu thanh (Ra-đi-ô)',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi nghe ra-đi-ô nhưng âm thanh phát ra bị ù rè, bắt sóng yếu, em khắc phục bằng cách nào?',
      questionVisual: 'radio',
      options: [
        'Kéo dài và xoay đổi hướng ăng-ten hoặc di chuyển ra chỗ thoáng, vặn lại nút dò kênh TUNING',
        'Đập mạnh vào vỏ máy thu thanh',
        'Nhúng chiếc ra-đi-ô vào chậu nước',
        'Cắt bỏ ăng-ten đi'
      ],
      correct: 0,
      explanation: 'Kéo thẳng, xoay hướng ăng-ten và chỉnh chính xác tần số kênh giúp thu sóng rõ nét hơn.'
    },
    {
      id: 3250,
      semester: 1,
      lesson: 'Bài 5: Sử dụng máy thu hình (Ti vi)',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi dùng ti vi xem các chương trình bổ ích cho lứa tuổi học sinh trên Đài Truyền hình Việt Nam (VTV), kênh nào chuyên về Giáo dục quốc gia?',
      questionVisual: 'tv',
      options: ['VTV7', 'VOV Giao thông', 'FM 91 MHz', 'AM 580 kHz'],
      correct: 0,
      explanation: 'VTV7 là kênh truyền hình Giáo dục quốc gia của Đài Truyền hình Việt Nam (bên cạnh VTV1, VTV2, VTV3...).'
    },
    {
      id: 3251,
      semester: 1,
      lesson: 'Bài 5: Sử dụng máy thu hình (Ti vi)',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Ngồi quá sát màn hình ti vi hoặc tắt hết đèn xem ti vi trong phòng tối om rất dễ gây mỏi mắt và cận thị. ĐÚNG hay SAI?',
      questionVisual: 'tv',
      correct: true,
      explanation: 'Đúng! Cần giữ khoảng cách an toàn (từ 2 m trở lên tùy cỡ màn hình) và bật đủ ánh sáng trong phòng.'
    },
    {
      id: 3252,
      semester: 2,
      lesson: 'Bài 8: Làm đồ dùng học tập (Làm thước kẻ)',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trình tự 4 bước làm chiếc thước kẻ bằng giấy bìa đúng theo sách Công nghệ 3 là gì?',
      questionVisual: 'ruler',
      options: [
        'Vẽ, cắt 2 tấm bìa 17×4 cm -> Bôi hồ dán ép phẳng -> Kẻ vạch chia 0–15 cm -> Trang trí và kiểm tra',
        'Kẻ vạch chia lên không khí -> Cắt giấy vụn -> Ném đi',
        'Trang trí trước khi cắt tờ bìa',
        'Chỉ cắt 1 tờ giấy ăn mỏng rồi chia vạch'
      ],
      correct: 0,
      explanation: 'Quy trình 4 bước: Cắt 2 tấm bìa chuẩn kích thước -> Dán chồng cho cứng -> Chia vạch 1 cm đều đặn -> Trang trí và hoàn thiện.'
    },
    {
      id: 3253,
      semester: 1,
      lesson: 'Bài 1: Tự nhiên và công nghệ',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Đối tượng nào dưới đây là đối tượng tự nhiên?',
      options: [
        'Quạt bàn',
        'Nồi cơm điện',
        'Cây bàng',
        'Đèn học'
      ],
      correct: 2,
      explanation: 'Cây bàng có sẵn trong tự nhiên nên là đối tượng tự nhiên; quạt bàn, nồi cơm điện và đèn học do con người tạo ra là sản phẩm công nghệ.'
    },
    {
      id: 3254,
      semester: 1,
      lesson: 'Bài 2: Sử dụng đèn học',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Thứ tự 4 bước sử dụng đèn học đúng cách và an toàn là gì?',
      questionVisual: 'lamp',
      options: [
        'Đặt đèn ở vị trí phù hợp -> Bật đèn -> Điều chỉnh độ cao, độ sáng, hướng chiếu -> Tắt đèn khi không sử dụng',
        'Bật đèn -> Đặt đèn -> Tắt đèn -> Điều chỉnh độ sáng',
        'Tắt đèn -> Điều chỉnh hướng chiếu -> Bật đèn -> Đặt đèn',
        'Điều chỉnh bóng đèn đang nóng bằng tay trần -> Bật đèn -> Tắt đèn'
      ],
      correct: 0,
      explanation: 'Sử dụng đèn học theo 4 bước: Đặt đúng vị trí (đối diện tay thuận) -> Bật đèn -> Điều chỉnh độ cao/độ sáng/hướng -> Tắt khi không dùng.'
    },
    {
      id: 3255,
      semester: 1,
      lesson: 'Bài 4: Sử dụng máy thu thanh (Ra-đi-ô)',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Muốn máy thu thanh (ra-đi-ô) kêu to hơn, em xoay núm dò kênh (TUNING). ĐÚNG hay SAI?',
      questionVisual: 'radio',
      correct: false,
      explanation: 'Sai! Núm dò kênh (TUNING) chỉ dùng để dò/chọn kênh phát thanh; muốn chỉnh âm lượng to nhỏ phải vặn nút Volume.'
    },
    {
      id: 3256,
      semester: 1,
      lesson: 'Bài 6: An toàn với môi trường công nghệ trong gia đình',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Vì sao không nên để bàn là đang nóng ở gần người?',
      questionVisual: 'hazard',
      options: [
        'Vì bàn là có thể làm quần áo bị bẩn',
        'Vì có thể vô tình chạm vào bàn là và bị bỏng',
        'Vì bàn là sẽ nhanh nguội hơn',
        'Vì bàn là sẽ tốn thêm điện'
      ],
      correct: 1,
      explanation: 'Bàn là đang nóng tỏa nhiệt rất cao, nếu để gần người có thể vô tình chạm vào gây bỏng nặng.'
    }
  ]
};

