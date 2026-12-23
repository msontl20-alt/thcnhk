import type { Question, Subject } from '../types/curriculum';

export const questionsGrade5: Record<Subject, Question[]> = {
  tinhoc: [
    // HK1: Chủ đề 1 - 5 (Bài 1 - 9A/9B)
    {
      id: 5101,
      semester: 1,
      lesson: 'Bài 1: Em làm được những gì nhờ máy tính?',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Những phần mềm nào sau đây hỗ trợ học sinh hợp tác, học tập và trao đổi trực tuyến với thầy cô, bạn bè?',
      options: [
        'Zoom, Google Meet, Microsoft Teams',
        'Chỉ có Paint và Calculator',
        'Chỉ có Recycle Bin',
        'Chỉ có Notepad'
      ],
      correct: 0,
      explanation: 'Zoom, Google Meet và Microsoft Teams giúp họp nhóm, học trực tuyến và chia sẻ màn hình từ xa.'
    },
    {
      id: 5102,
      semester: 1,
      lesson: 'Bài 1: Em làm được những gì nhờ máy tính?',
      difficulty: 'easy',
      type: 'match',
      question: 'Nối phần mềm với sản phẩm số hoặc mục đích sử dụng phù hợp:',
      leftItems: ['Word', 'PowerPoint', 'Scratch'],
      rightItems: [
        'Tạo bài trình chiếu',
        'Lập trình trò chơi, câu chuyện tương tác',
        'Soạn thảo văn bản'
      ],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'Word soạn thảo văn bản; PowerPoint tạo bài trình chiếu; Scratch lập trình trò chơi và hoạt hình.'
    },
    {
      id: 5103,
      semester: 1,
      lesson: 'Bài 2: Tìm kiếm thông tin trên website',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Để tải một bức ảnh đẹp tìm được trên trang web về lưu trong máy tính, em nháy chuột phải vào ảnh rồi chọn lệnh nào?',
      questionVisual: 'edge',
      options: ['Delete image', 'Save image as...', 'Print page', 'Refresh'],
      correct: 1,
      explanation: 'Lệnh "Save image as..." (Lưu hình ảnh thành...) cho phép chọn thư mục và đặt tên lưu ảnh về máy tính.'
    },
    {
      id: 5104,
      semester: 1,
      lesson: 'Bài 2: Tìm kiếm thông tin trên website',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trước khi rút USB chứa dữ liệu ra khỏi cổng máy tính, em nên làm gì để tránh hỏng dữ liệu?',
      options: [
        'Rút thật nhanh ra ngay lập tức',
        'Chọn lệnh Eject và chờ thông báo "Safe To Remove Hardware" rồi mới rút',
        'Tắt màn hình trước rồi rút',
        'Xóa hết tệp trong USB rồi rút'
      ],
      correct: 1,
      explanation: 'Thực hiện lệnh Eject ngắt kết nối an toàn giúp dữ liệu đang ghi không bị lỗi hay mất.'
    },
    {
      id: 5105,
      semester: 1,
      lesson: 'Bài 3: Thông tin trong giải quyết vấn đề',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Khi làm việc nhóm giải quyết một vấn đề, cần thu thập thông tin đáng tin cậy và phân công công việc dựa trên điểm mạnh của từng thành viên. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Thông tin chính xác và phân công hợp lí giúp cả nhóm hoàn thành nhiệm vụ hiệu quả.'
    },
    {
      id: 5106,
      semester: 1,
      lesson: 'Bài 4: Tổ chức cây thư mục lưu trữ thông tin',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong cửa sổ File Explorer, để tìm nhanh một tệp bị quên vị trí lưu trong máy tính, em gõ tên tệp vào ô nào?',
      questionVisual: 'folder',
      options: ['Ô Search (Search This PC)', 'Nút Minimize', 'Thanh cuộn dọc', 'Biểu tượng thùng rác'],
      correct: 0,
      explanation: 'Ô Search ở góc trên bên phải File Explorer cho phép tìm kiếm nhanh tệp và thư mục theo tên.'
    },
    {
      id: 5107,
      semester: 1,
      lesson: 'Bài 4: Tổ chức cây thư mục lưu trữ thông tin',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Cách đặt tên tệp và tổ chức cây thư mục nào sau đây là khoa học, dễ tìm kiếm nhất?',
      options: [
        'Đặt tên ngẫu nhiên như "abc", "123", "moi" và lưu tất cả ngoài Desktop',
        'Phân loại thư mục theo môn học/chủ đề và đặt tên tệp ngắn gọn, thống nhất, gợi nhớ nội dung',
        'Đặt tên tệp dài cả một đoạn văn 50 từ',
        'Lưu chung vào thư mục Windows trong ổ C:'
      ],
      correct: 1,
      explanation: 'Phân loại cây thư mục rõ ràng và đặt tên gợi nhớ giúp quản lí và tìm lại tệp nhanh chóng.'
    },
    {
      id: 5108,
      semester: 1,
      lesson: 'Bài 5: Bản quyền nội dung thông tin',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi em muốn sử dụng một đoạn thơ hoặc bức ảnh sưu tầm trên Internet đưa vào bài trình chiếu của mình, hành động nào thể hiện sự tôn trọng bản quyền?',
      options: [
        'Ghi tên mình là tác giả bức ảnh đó',
        'Chỉ sử dụng nội dung được phép và ghi rõ tên tác giả hoặc nguồn (ví dụ: "Sưu tầm", "Phỏng theo...")',
        'Xóa tên tác giả ở góc ảnh đi',
        'Không cần ghi nguồn vì trên mạng là của chung'
      ],
      correct: 1,
      explanation: 'Tôn trọng bản quyền là chỉ dùng nội dung được phép và ghi rõ nguồn gốc, tên tác giả.'
    },
    {
      id: 5109,
      semester: 1,
      lesson: 'Bài 5: Bản quyền nội dung thông tin',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Mở xem lén tin nhắn riêng tư hoặc tệp nhật kí của bạn khi bạn quên khóa máy là hành vi vi phạm tính riêng tư. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Không tự ý xem thông tin, tin nhắn, tài khoản cá nhân của người khác là quy tắc đạo đức quan trọng.'
    },
    {
      id: 5110,
      semester: 1,
      lesson: 'Bài 6: Định dạng kí tự và bố trí hình ảnh trong văn bản',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong Microsoft Word, để chữ tự động dàn đều xung quanh hình ảnh đã chèn, em nháy chọn ảnh -> Layout Options -> chọn kiểu nào trong nhóm With Text Wrapping?',
      questionVisual: 'word',
      options: ['In Line with Text', 'Square (hoặc Tight)', 'Delete Picture', 'Font Color'],
      correct: 1,
      explanation: 'Kiểu Square hoặc Tight trong nhóm With Text Wrapping giúp văn bản bao quanh hình ảnh gọn đẹp.'
    },
    {
      id: 5111,
      semester: 1,
      lesson: 'Bài 8A: Làm quen với phần mềm đồ họa',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong phần mềm Paint, hộp màu Color 1 và Color 2 có chức năng gì?',
      questionVisual: 'paint',
      options: [
        'Color 1 là màu nét vẽ/tô chính; Color 2 là màu nền/màu tẩy (Eraser)',
        'Cả hai đều chỉ để tô màu đỏ',
        'Color 1 để xóa hình; Color 2 để tắt máy',
        'Color 1 chỉ dùng để gõ chữ'
      ],
      correct: 0,
      explanation: 'Trong Paint, Color 1 quy định màu vẽ/đổ màu khi bấm chuột trái, còn Color 2 quy định màu nền và màu của cục tẩy.'
    },
    {
      id: 5112,
      semester: 1,
      lesson: 'Bài 8A: Làm quen với phần mềm đồ họa',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi sao chép và ghép một hình vẽ trong Paint lên nền màu khác mà bị dính theo một khung nền trắng che mất hình phía sau, em cần bật tùy chọn nào ở công cụ Select?',
      questionVisual: 'paint',
      options: ['Rotate 90°', 'Transparent selection (Chọn trong suốt)', 'Resize 200%', 'Crop'],
      correct: 1,
      explanation: 'Bật Transparent selection giúp loại bỏ phần nền màu Color 2 (màu trắng) khi di chuyển vùng chọn.'
    },
    {
      id: 5113,
      semester: 2,
      lesson: 'Bài 8B: Làm sản phẩm thủ công theo video hướng dẫn',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Origami là nghệ thuật gấp giấy truyền thống nổi tiếng của quốc gia nào?',
      options: ['Nhật Bản', 'Pháp', 'Ai Cập', 'Brazil'],
      correct: 0,
      explanation: 'Origami là nghệ thuật gấp giấy nổi tiếng của Nhật Bản, thường được hướng dẫn qua các video thủ công.'
    },
    {
      id: 5114,
      semester: 2,
      lesson: 'Bài 8B: Làm sản phẩm thủ công theo video hướng dẫn',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi xem video hướng dẫn gấp giấy nhưng thao tác trên video nhanh quá, em nên dùng nút nào trên trình phát video?',
      options: [
        'Tắt máy tính luôn',
        'Nhấn nút Tạm dừng (Pause) và kéo thanh tiến trình để tua lại đoạn vừa xem',
        'Tăng âm lượng loa lên tối đa',
        'Đóng trình duyệt web'
      ],
      correct: 1,
      explanation: 'Dùng nút Pause và thanh tiến trình tua lại giúp em quan sát kĩ từng nếp gấp khó.'
    },
    // HK2: Chủ đề 6 - Lập trình Scratch nâng cao (Bài 10 - 16)
    {
      id: 5115,
      semester: 2,
      lesson: 'Bài 10: Cấu trúc tuần tự',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Cấu trúc tuần tự trong chương trình Scratch có nghĩa là gì?',
      options: [
        'Các lệnh thực hiện lộn xộn ngẫu nhiên',
        'Các lệnh được thực hiện lần lượt từng bước từ trên xuống dưới',
        'Một lệnh lặp đi lặp lại mãi mãi',
        'Chỉ thực hiện lệnh khi có điều kiện đúng'
      ],
      correct: 1,
      explanation: 'Cấu trúc tuần tự thực hiện các khối lệnh theo đúng thứ tự xếp từ trên xuống dưới.'
    },
    {
      id: 5116,
      semester: 2,
      lesson: 'Bài 10: Cấu trúc tuần tự',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khối lệnh "trang phục kế tiếp" (Next costume) giúp nhân vật tạo ra hiệu ứng gì?',
      options: [
        'Thay đổi lần lượt các hình dáng của nhân vật tạo chuyển động hoạt hình',
        'Xóa nhân vật khỏi sân khấu',
        'Tạo ra một biến số mới',
        'Đổi ngôn ngữ Scratch'
      ],
      correct: 0,
      explanation: 'Khi đổi qua lại giữa các trang phục liên tiếp, nhân vật sẽ trông như đang bước đi hoặc vỗ cánh.'
    },
    {
      id: 5117,
      semester: 2,
      lesson: 'Bài 11: Cấu trúc lặp',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khối lệnh lặp dưới đây giúp chương trình ngắn gọn hơn, tránh phải ghép lặp lại cùng một đoạn lệnh nhiều lần. ĐÚNG hay SAI?',
      questionVisual: 'scratch_repeat',
      correct: true,
      explanation: 'Đúng! Cấu trúc lặp tự động thực hiện lại khối lệnh bên trong nhiều lần rất gọn gàng.'
    },
    {
      id: 5118,
      semester: 2,
      lesson: 'Bài 11: Cấu trúc lặp',
      difficulty: 'medium',
      type: 'text',
      question: 'Trong nhóm Điều khiển (Control), khối lệnh lặp "Liên ____" (Forever) sẽ chạy kịch bản bên trong nó lặp lại mãi mãi cho đến khi dừng chương trình.',
      correct: 'tục',
      explanation: 'Vòng lặp "liên tục" chạy mãi không dừng trừ khi người dùng bấm nút dừng hoặc gặp lệnh "dừng lại tất cả".'
    },
    {
      id: 5119,
      semester: 2,
      lesson: 'Bài 11: Cấu trúc lặp',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong nhóm Điều khiển của Scratch, 3 khối lệnh lặp cơ bản gồm những khối nào?',
      options: [
        'lặp lại N lần, liên tục, lặp lại cho đến khi <điều kiện>',
        'nếu... thì..., kết hợp, hỏi và đợi',
        'di chuyển, xoay, bật lại nếu chạm cạnh',
        'đặt biến thành, thay đổi biến, lấy ngẫu nhiên'
      ],
      correct: 0,
      explanation: '3 cấu trúc lặp trong Scratch: lặp với số lần biết trước (repeat N), lặp vô hạn (forever), và lặp có điều kiện dừng (repeat until).'
    },
    {
      id: 5120,
      semester: 2,
      lesson: 'Bài 13: Cấu trúc rẽ nhánh',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong lập trình, cấu trúc "Nếu ... thì ..." và "Nếu ... thì ... nếu không thì ..." thuộc loại cấu trúc nào?',
      options: ['Cấu trúc tuần tự', 'Cấu trúc lặp', 'Cấu trúc rẽ nhánh', 'Cấu trúc biến'],
      correct: 2,
      explanation: 'Cấu trúc rẽ nhánh giúp chương trình chọn hướng thực hiện tùy thuộc vào điều kiện Đúng hay Sai.'
    },
    {
      id: 5121,
      semester: 2,
      lesson: 'Bài 13: Cấu trúc rẽ nhánh',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khối lệnh cấu trúc rẽ nhánh dạng đủ dưới đây có tất cả mấy nhánh thực thi?',
      questionVisual: 'scratch_ifelse',
      options: ['1 nhánh', '2 nhánh', '3 nhánh', '4 nhánh'],
      correct: 1,
      explanation: 'Khối "nếu ... thì ... nếu không thì ..." có 2 nhánh: nhánh 1 chạy khi điều kiện đúng, nhánh 2 chạy khi điều kiện sai.'
    },
    {
      id: 5122,
      semester: 2,
      lesson: 'Bài 13: Cấu trúc rẽ nhánh',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối tên cấu trúc điều khiển với chức năng tương ứng trong lập trình:',
      leftItems: ['Cấu trúc Tuần tự', 'Cấu trúc Lặp', 'Cấu trúc Rẽ nhánh'],
      rightItems: [
        'Kiểm tra điều kiện để chọn nhánh lệnh thực hiện',
        'Thực hiện các lệnh lần lượt từ trên xuống dưới',
        'Thực hiện lại một đoạn lệnh nhiều lần'
      ],
      correct: { 0: 1, 1: 2, 2: 0 },
      explanation: 'Tuần tự: lần lượt; Lặp: nhiều lần; Rẽ nhánh: dựa theo điều kiện.'
    },
    {
      id: 5123,
      semester: 2,
      lesson: 'Bài 14: Sử dụng biến',
      difficulty: 'easy',
      type: 'text',
      question: 'Trong lập trình, _____ (Variable) là một vùng nhớ được đặt tên dùng để lưu trữ giá trị có thể thay đổi trong khi chạy chương trình.',
      questionVisual: 'box',
      correct: 'biến',
      explanation: 'Biến giống như chiếc hộp có nhãn tên dùng để lưu giữ dữ liệu như Điểm, Thời gian, Tên người chơi.'
    },
    {
      id: 5124,
      semester: 2,
      lesson: 'Bài 14: Sử dụng biến',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khối lệnh dưới đây có ý nghĩa gì đối với biến [điểm]?',
      questionVisual: 'scratch_change_var',
      options: [
        'Đặt giá trị biến điểm bằng 0',
        'Tăng giá trị biến điểm thêm 1 đơn vị',
        'Giảm biến điểm đi 1 đơn vị',
        'Xóa bỏ biến điểm'
      ],
      correct: 1,
      explanation: 'Khối "thay đổi [điểm] một lượng 1" cộng thêm 1 vào giá trị hiện tại của biến điểm.'
    },
    {
      id: 5125,
      semester: 2,
      lesson: 'Bài 14: Sử dụng biến',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi người dùng nhập câu trả lời cho khối lệnh "hỏi ... và đợi", giá trị đó được lưu sẵn vào khối lệnh nào trong nhóm Cảm biến?',
      options: ['khối "trả lời" (Answer)', 'khối "tên nhân vật"', 'khối "tọa độ x"', 'khối "âm lượng"'],
      correct: 0,
      explanation: 'Biến có sẵn "trả lời" luôn chứa nội dung mà người dùng vừa nhập từ bàn phím.'
    },
    {
      id: 5126,
      semester: 2,
      lesson: 'Bài 14: Sử dụng biến',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khối lệnh "đặt [điểm] thành 0" thường đặt ở ngay sau "Khi bấm vào lá cờ xanh" để làm gì?',
      options: [
        'Khởi tạo giá trị ban đầu cho biến điểm bằng 0 khi bắt đầu lượt chơi mới',
        'Kết thúc ngay trò chơi',
        'Ẩn nhân vật khỏi sân khấu',
        'Tăng điểm lên 10'
      ],
      correct: 0,
      explanation: 'Khởi tạo biến giúp đảm bảo mỗi lần chơi lại từ đầu, điểm số luôn bắt đầu từ 0.'
    },
    {
      id: 5127,
      semester: 2,
      lesson: 'Bài 15: Sử dụng biểu thức trong chương trình',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khối lệnh biểu thức màu xanh lá dưới đây cho kết quả là gì?',
      questionVisual: 'scratch_operator',
      options: [
        'Luôn luôn là số 5',
        'Một số nguyên ngẫu nhiên nằm trong khoảng từ 1 đến 10',
        'Tổng của 1 và 10 là 11',
        'Một chữ cái bất kì'
      ],
      correct: 1,
      explanation: 'Khối "lấy ngẫu nhiên từ 1 đến 10" chọn ra một số ngẫu nhiên từ 1 đến 10 mỗi lần chạy.'
    },
    {
      id: 5128,
      semester: 2,
      lesson: 'Bài 15: Sử dụng biểu thức trong chương trình',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối biểu thức trong nhóm Các phép toán với công dụng đúng:',
      leftItems: ['[Điểm] > 10', 'kết hợp [Xin chào ] [Lan]', '15 chia lấy dư 4'],
      rightItems: [
        'Ghép hai đoạn chữ thành "Xin chào Lan"',
        'Trả về phần dư của phép chia là 3',
        'So sánh xem biến Điểm có lớn hơn 10 không'
      ],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'Dấu > dùng để so sánh; "kết hợp" dùng nối chuỗi; "chia lấy dư" trả về số dư.'
    },
    {
      id: 5129,
      semester: 2,
      lesson: 'Bài 15: Sử dụng biểu thức trong chương trình',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong Scratch không có dấu ngoặc đơn; với biểu thức lồng nhau: [ (2 + 3) * 4 ], máy tính thực hiện theo thứ tự nào và ra kết quả bao nhiêu?',
      options: [
        'Tính khối ngoài trước, kết quả là 14',
        'Tính khối nằm sâu bên trong (2 + 3 = 5) trước rồi nhân 4, kết quả là 20',
        'Chỉ tính 3 * 4 = 12',
        'Báo lỗi không tính được'
      ],
      correct: 1,
      explanation: 'Biểu thức lồng nhau trong Scratch luôn được tính từ khối bên trong ra khối bên ngoài: (2 + 3) = 5, sau đó 5 * 4 = 20.'
    },
    {
      id: 5130,
      semester: 2,
      lesson: 'Bài 16: Từ kịch bản đến chương trình',
      difficulty: 'easy',
      type: 'text',
      question: 'Quá trình chạy thử, phát hiện và sửa các lỗi sai trong chương trình máy tính được gọi là Gỡ ____.',
      correct: 'lỗi',
      explanation: 'Gỡ lỗi (Debug) giúp chương trình hoạt động chính xác như kịch bản đã đề ra.'
    },
    {
      id: 5131,
      semester: 2,
      lesson: 'Bài 16: Từ kịch bản đến chương trình',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Bước đầu tiên khi xây dựng một trò chơi hoặc câu chuyện Scratch (như trò chơi Mèo bắt bóng) là gì?',
      options: [
        'Lập kịch bản: xác định bối cảnh, nhân vật và hành động tương tác',
        'Kéo thả bừa các khối lệnh',
        'Xóa nhân vật chú mèo',
        'Tắt máy tính'
      ],
      correct: 0,
      explanation: 'Xây dựng kịch bản rõ ràng giúp việc chuyển sang ghép các khối lệnh nhanh chóng và chính xác.'
    },
    // 5+ Câu hỏi Vận dụng (Hard) chuyên sâu về thuật toán, biến & cấu trúc điều khiển
    {
      id: 5132,
      semester: 2,
      lesson: 'Vận dụng Thuật toán & Biến',
      difficulty: 'hard',
      type: 'mcq',
      question: '[Vận dụng] Cho đoạn lệnh: Đặt [X] thành 10; sau đó thực hiện vòng lặp "Lặp lại 4 lần" khối lệnh "Thay đổi [X] một lượng -2". Sau khi vòng lặp kết thúc, giá trị của biến [X] bằng bao nhiêu?',
      questionVisual: 'box',
      options: ['8', '4', '2', '0'],
      correct: 2,
      explanation: 'Ban đầu X = 10. Mỗi vòng lặp giảm X đi 2. Sau 4 lần lặp: 10 - (4 × 2) = 2.'
    },
    {
      id: 5133,
      semester: 2,
      lesson: 'Vận dụng Cấu trúc Rẽ nhánh & Logic',
      difficulty: 'hard',
      type: 'mcq',
      question: '[Vận dụng] Kịch bản: "Nếu (Đang chạm màu Đỏ?) VÀ (Phím trắng được nhấn?) thì Di chuyển 10 bước". Nhân vật sẽ di chuyển khi nào?',
      questionVisual: 'logic',
      options: [
        'Chỉ cần chạm màu đỏ là di chuyển',
        'Chỉ cần nhấn phím trắng là di chuyển',
        'Phải ĐỒNG THỜI vừa chạm màu đỏ vừa nhấn phím trắng',
        'Không bao giờ di chuyển'
      ],
      correct: 2,
      explanation: 'Phép toán logic VÀ (AND) chỉ cho kết quả Đúng khi tất cả các điều kiện thành phần đều Đúng cùng lúc.'
    },
    {
      id: 5134,
      semester: 2,
      lesson: 'Vận dụng Vòng lặp lồng nhau',
      difficulty: 'hard',
      type: 'mcq',
      question: '[Vận dụng] Khi đặt một khối "Lặp lại 10 lần: [Di chuyển 5 bước]" nằm bên trong khối "Lặp lại 5 lần", lệnh "Di chuyển 5 bước" được thực hiện tổng cộng bao nhiêu lần?',
      questionVisual: 'scratch_repeat',
      options: ['15 lần', '50 lần', '5 lần', '10 lần'],
      correct: 1,
      explanation: 'Với vòng lặp lồng nhau, mỗi 1 lần chạy vòng ngoài thì vòng trong chạy 10 lần. Tổng số lần thực hiện: 5 × 10 = 50 lần.'
    },
    {
      id: 5135,
      semester: 2,
      lesson: 'Vận dụng Gỡ lỗi Vòng lặp',
      difficulty: 'hard',
      type: 'mcq',
      question: '[Vận dụng] Khi chạy lệnh "Lặp lại cho đến khi [Điểm] = 10: [Di chuyển 10 bước]" mà bên trong vòng lặp không có lệnh thay đổi biến [Điểm] (lúc đầu Điểm = 0), điều gì sẽ xảy ra?',
      questionVisual: 'loop_infinite',
      options: [
        'Vòng lặp dừng ngay sau 1 lần',
        'Xảy ra lỗi vòng lặp vô tận (chạy mãi không dừng) vì điều kiện Điểm = 10 không bao giờ đạt được',
        'Biến Điểm tự động tăng thành 10',
        'Chương trình tự xóa nhân vật'
      ],
      correct: 1,
      explanation: 'Nếu biến điều kiện dừng không được cập nhật trong thân vòng lặp, điều kiện dừng không bao giờ đúng nên vòng lặp chạy mãi.'
    },
    {
      id: 5136,
      semester: 2,
      lesson: 'Vận dụng Thuật toán Hoán đổi Biến',
      difficulty: 'hard',
      type: 'mcq',
      question: '[Vận dụng] Cho hai biến A = 5 và B = 8. Để hoán đổi giá trị sao cho A = 8 và B = 5 bằng một biến trung gian T, trình tự lệnh nào ĐÚNG?',
      questionVisual: 'box',
      options: [
        'Đặt A thành B -> Đặt B thành A',
        'Đặt T thành A -> Đặt A thành B -> Đặt B thành T',
        'Đặt A thành T -> Đặt B thành A -> Đặt T thành B',
        'Đặt B thành T -> Đặt T thành A -> Đặt A thành B'
      ],
      correct: 1,
      explanation: 'Nếu gán thẳng A = B thì giá trị cũ của A (5) bị mất. Phải cất tạm A vào T (T=5), gán A = B (A=8), rồi gán B = T (B=5).'
    },
    {
      id: 5137,
      semester: 2,
      lesson: 'Vận dụng Phân tích Thuật toán',
      difficulty: 'hard',
      type: 'mcq',
      question: '[Vận dụng] Một chương trình có: Đặt [Tổng] = 0; Đặt [i] = 1; Lặp lại 4 lần: [Thay đổi Tổng một lượng (i); Thay đổi i một lượng 1]. Kết thúc vòng lặp, [Tổng] bằng bao nhiêu?',
      options: ['4', '6', '10', '15'],
      correct: 2,
      explanation: 'Ở 4 lần lặp, i nhận giá trị 1, 2, 3, 4. Tổng cộng dồn: 0 + 1 + 2 + 3 + 4 = 10.'
    },
    {
      id: 5138,
      semester: 1,
      lesson: 'Bài 1: Em làm được những gì nhờ máy tính?',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Công cụ trực tuyến nào giúp em dịch nhanh từ hoặc câu tiếng Anh sang tiếng Việt để hỗ trợ học tập?',
      options: ['Google Translate', 'Recycle Bin', 'Paint', 'Windows Media Player'],
      correct: 0,
      explanation: 'Google Translate (hoặc từ điển trực tuyến) hỗ trợ tra nghĩa, nghe phát âm và dịch ngôn ngữ tiện lợi.'
    },
    {
      id: 5139,
      semester: 1,
      lesson: 'Bài 2: Tìm kiếm thông tin trên website',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trang web đầu tiên xuất hiện khi em truy cập vào địa chỉ của một website (thường giới thiệu tổng quan và các mục chính) gọi là gì?',
      questionVisual: 'edge',
      options: ['Trang chủ (Homepage)', 'Thư mục gốc', 'Trang chiếu cuối', 'Bản vẽ nháp'],
      correct: 0,
      explanation: 'Trang chủ (Homepage) là trang chính giúp người dùng duyệt theo chủ đề hoặc tìm kiếm thông tin trên website.'
    },
    {
      id: 5140,
      semester: 1,
      lesson: 'Bài 3: Thông tin trong giải quyết vấn đề',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi cả nhóm tìm kiếm thông tin chuẩn bị cho bài thuyết trình, cách làm việc nào hiệu quả nhất?',
      options: [
        'Mỗi bạn tự tìm một kiểu không thống nhất chủ đề',
        'Phân công rõ nhiệm vụ theo sở trường từng thành viên, chọn lọc nguồn tin tin cậy rồi tổng hợp thống nhất',
        'Chỉ một bạn làm hết toàn bộ việc của cả nhóm',
        'Sao chép bừa một trang web bất kì mà không đọc lại'
      ],
      correct: 1,
      explanation: 'Hợp tác nhóm hiệu quả cần phân công phù hợp năng lực, kiểm chứng thông tin và trao đổi thống nhất.'
    },
    {
      id: 5141,
      semester: 1,
      lesson: 'Bài 4: Tổ chức cây thư mục lưu trữ thông tin',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Em có thể phân loại cây thư mục lưu trữ bài học theo môn học, theo thời gian (năm học/học kì) hoặc theo loại tệp để dễ quản lí. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Có nhiều tiêu chí phân loại cây thư mục tùy theo nhu cầu sử dụng, miễn là nhất quán và gợi nhớ.'
    },
    {
      id: 5142,
      semester: 1,
      lesson: 'Bài 5: Bản quyền nội dung thông tin',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi sử dụng lại một đoạn văn hoặc hình ảnh của người khác (trong phạm vi được phép) cho bài học, cách ghi nguồn nào sau đây đúng quy tắc tôn trọng bản quyền?',
      options: [
        'Ghi rõ tên tác giả/nguồn dẫn, hoặc ghi "Sưu tầm" / "Phỏng theo..." nếu chưa rõ tên tác giả',
        'Không cần ghi gì cả',
        'Đổi tên tác giả thành tên bạn thân của mình',
        'Cắt bỏ dòng chú thích nguồn ở dưới ảnh'
      ],
      correct: 0,
      explanation: 'Luôn ghi rõ nguồn gốc, tên tác giả (hoặc ghi Sưu tầm / Phỏng theo) khi trích dẫn tài liệu.'
    },
    {
      id: 5143,
      semester: 1,
      lesson: 'Bài 6: Định dạng kí tự và bố trí hình ảnh trong văn bản',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong phần mềm soạn thảo văn bản Word, mục đích của việc định dạng kí tự (phông chữ, cỡ chữ, màu chữ, in đậm) là gì?',
      questionVisual: 'word',
      options: [
        'Làm văn bản rõ ràng, thẩm mĩ hơn và nhấn mạnh các tiêu đề, từ khóa quan trọng',
        'Làm máy tính phát ra âm thanh',
        'Chuyển văn bản thành trò chơi Scratch',
        'Tự động sửa mọi lỗi chính tả'
      ],
      correct: 0,
      explanation: 'Định dạng hợp lí giúp phân cấp tiêu đề – nội dung rõ ràng và giúp người đọc dễ theo dõi.'
    },
    {
      id: 5144,
      semester: 1,
      lesson: 'Bài 8A: Làm quen với phần mềm đồ họa',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong phần mềm Paint, công cụ nào dùng để lật ngang hình vẽ hoặc xoay hình theo góc 90°, 180°?',
      questionVisual: 'paint',
      options: ['Rotate (Flip horizontal / Rotate)', 'Eraser', 'Fill with color', 'Text'],
      correct: 0,
      explanation: 'Công cụ Rotate trong Paint cho phép xoay hình 90°, 180° hoặc lật đối xứng ngang/dọc.'
    },
    {
      id: 5145,
      semester: 1,
      lesson: 'Bài 1: Em có thể làm gì với máy tính?',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Nhóm phần mềm nào thường được dùng để trao đổi, học trực tuyến và họp nhóm từ xa qua Internet?',
      options: [
        'Zoom, Google Meet, Microsoft Teams',
        'Paint và Notepad',
        'Máy tính bỏ túi Calculator',
        'Windows Media Player'
      ],
      correct: 0,
      explanation: 'Zoom, Google Meet và Microsoft Teams hỗ trợ gọi video, chia sẻ màn hình và làm việc nhóm trực tuyến.'
    },
    {
      id: 5146,
      semester: 1,
      lesson: 'Bài 1: Em có thể làm gì với máy tính?',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong trò chơi Mê cung trên Scratch (giới thiệu ở Bài 1), em thường sử dụng 3 ngón tay nào của bàn tay phải để bấm các phím mũi tên điều khiển nhân vật?',
      questionVisual: 'keyboard',
      options: [
        'Ngón trỏ (mũi tên trái), ngón giữa (mũi tên lên/xuống), ngón áp út (mũi tên phải)',
        'Cả bàn tay trái giữ phím Esc',
        'Chỉ dùng một ngón út tay trái',
        'Dùng thước kẻ nhấn bàn phím'
      ],
      correct: 0,
      explanation: 'Phân công 3 ngón tay phải đặt lên cụm 4 phím mũi tên giúp thao tác điều khiển nhanh và chính xác.'
    },
    {
      id: 5147,
      semester: 1,
      lesson: 'Bài 2: Tìm kiếm thông tin trên website',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trên một website, trang đầu tiên hiển thị khi truy cập (thường có biểu tượng hình ngôi nhà để quay lại) được gọi là gì?',
      questionVisual: 'edge',
      options: ['Trang chủ (Homepage)', 'Thùng rác', 'Thanh công cụ Paint', 'Trang cuối cùng'],
      correct: 0,
      explanation: 'Trang chủ (Homepage) chứa menu các chuyên mục chính và ô tìm kiếm kính lúp của website đó.'
    },
    {
      id: 5148,
      semester: 1,
      lesson: 'Bài 2: Tìm kiếm thông tin trên website',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Trước khi rút USB khỏi máy tính, em nên chọn lệnh Eject và chờ thông báo "Safe To Remove Hardware" để tránh hỏng thiết bị hoặc mất dữ liệu. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Thao tác ngắt kết nối an toàn Eject giúp dữ liệu trên USB được ghi hoàn tất trước khi rút.'
    },
    {
      id: 5149,
      semester: 1,
      lesson: 'Bài 3: Tìm kiếm thông tin trong giải quyết vấn đề',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Để chuẩn bị cho chuyến du lịch của gia đình tới Đà Lạt hoặc Sa Pa, em cần tìm kiếm những thông tin nào trên mạng để chuẩn bị phù hợp?',
      options: [
        'Dự báo thời tiết, các địa điểm tham quan, trang phục phù hợp và chi phí đi lại',
        'Giá bán xe máy ở châu Phi',
        'Bảng điểm môn Toán của lớp khác',
        'Không cần tìm hiểu thông tin gì trước khi đi'
      ],
      correct: 0,
      explanation: 'Thu thập đủ thông tin về thời tiết, lịch trình và chi phí giúp chuyến đi an toàn, chủ động.'
    },
    {
      id: 5150,
      semester: 1,
      lesson: 'Bài 3: Tìm kiếm thông tin trong giải quyết vấn đề',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khi làm việc nhóm giải quyết một vấn đề chung, các thành viên cần cùng thảo luận, đối chiếu thông tin tin cậy và phân công việc theo sở trường từng người. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Hợp tác nhóm và phân công hợp lí giúp hoàn thành nhiệm vụ nhanh và chất lượng.'
    },
    {
      id: 5151,
      semester: 1,
      lesson: 'Bài 3: Tìm kiếm thông tin trong giải quyết vấn đề',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi thấy một bài viết trên mạng đưa thông tin trái ngược nhau về thời tiết ngày mai, em nên làm gì trước khi quyết định mang đồ dùng?',
      options: [
        'Kiểm tra đối chiếu thêm trên trang web dự báo thời tiết chính thống (như Trung tâm Dự báo Khí tượng Thủy văn)',
        'Tin ngay bài viết có tiêu đề giật gân nhất',
        'Tự đoán bừa mà không cần kiểm chứng',
        'Chia sẻ tin chưa kiểm chứng cho mọi người'
      ],
      correct: 0,
      explanation: 'Đối chiếu nguồn chính thống đáng tin cậy giúp tránh quyết định sai lầm từ tin giả.'
    },
    {
      id: 5152,
      semester: 1,
      lesson: 'Bài 4: Cây thư mục',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Có thể phân loại các tệp trong cây thư mục một cách khoa học theo những tiêu chí nhất quán nào?',
      questionVisual: 'folder',
      options: [
        'Theo loại tệp (ảnh, văn bản), theo thời gian (năm/học kì), theo chủ đề môn học hoặc theo người sở hữu',
        'Đặt tên ngẫu nhiên bằng chuỗi số dài 123456',
        'Dồn tất cả hàng nghìn tệp ra màn hình nền Desktop',
        'Không đặt tên thư mục'
      ],
      correct: 0,
      explanation: 'Sắp xếp cây thư mục theo chủ đề, thời gian hoặc loại tệp giúp dễ quản lí và tìm lại nhanh chóng.'
    },
    {
      id: 5153,
      semester: 1,
      lesson: 'Bài 4: Cây thư mục',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Nên đặt tên tệp và thư mục ngắn gọn, gợi nhớ nội dung và định kì dọn dẹp xóa bớt các tệp rác, tệp trùng thừa. ĐÚNG hay SAI?',
      questionVisual: 'folder',
      correct: true,
      explanation: 'Đúng! Thói quen đặt tên rõ nghĩa và dọn dẹp giúp cây thư mục luôn gọn gàng, tiết kiệm bộ nhớ.'
    },
    {
      id: 5154,
      semester: 1,
      lesson: 'Bài 5: Bản quyền nội dung thông tin',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Để bảo vệ bản quyền sản phẩm số (bài văn, bức tranh, bài trình chiếu) do chính em sáng tạo ra, em nên làm gì?',
      options: [
        'Giữ bí mật sản phẩm khi chưa hoàn thiện, ghi tên tác giả/kí hiệu bản quyền © lên tác phẩm hoặc đăng kí bản quyền',
        'Gửi mật khẩu máy tính cho tất cả người lạ',
        'Xóa tên mình khỏi sản phẩm',
        'Cho phép người khác tự nhận là tác giả'
      ],
      correct: 0,
      explanation: 'Ghi rõ tên tác giả, kí hiệu © và giữ bảo mật sản phẩm đang làm giúp bảo vệ quyền tác giả.'
    },
    {
      id: 5155,
      semester: 1,
      lesson: 'Bài 5: Bản quyền nội dung thông tin',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Sao chép nguyên văn bài làm hoặc tranh vẽ của bạn rồi ghi tên mình nộp cho cô giáo là hành vi vi phạm bản quyền và thiếu trung thực. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Cần tôn trọng công sức sáng tạo của người khác và không sao chép gian dối.'
    },
    {
      id: 5156,
      semester: 1,
      lesson: 'Bài 6: Định dạng kí tự và bố trí hình ảnh trong văn bản',
      difficulty: 'easy',
      type: 'match',
      question: 'Nối biểu tượng nút lệnh trong nhóm Font (Word) với kiểu định dạng tương ứng:',
      leftItems: ['Nút B (Bold)', 'Nút I (Italic)', 'Nút U (Underline)'],
      rightItems: ['Chữ gạch chân', 'Chữ in đậm', 'Chữ in nghiêng'],
      correct: { 0: 1, 1: 2, 2: 0 },
      explanation: 'B: In đậm; I: In nghiêng; U: Gạch chân.'
    },
    {
      id: 5157,
      semester: 1,
      lesson: 'Bài 6: Định dạng kí tự và bố trí hình ảnh trong văn bản',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong phần mềm Word, sau khi chèn hình ảnh, để mở bảng chọn bố trí vị trí chữ xung quanh ảnh, em nháy chọn ảnh rồi bấm vào biểu tượng nào ở góc trên phải ảnh?',
      questionVisual: 'word',
      options: ['Layout Options (hình cầu vồng có các dòng kẻ)', 'Font Color', 'Backspace', 'Undo'],
      correct: 0,
      explanation: 'Nút Layout Options xuất hiện ngay cạnh góc trên bên phải của hình ảnh khi em nháy chọn ảnh.'
    },
    {
      id: 5158,
      semester: 1,
      lesson: 'Bài 6: Định dạng kí tự và bố trí hình ảnh trong văn bản',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khi định dạng một bài thơ hay văn bản trong Word, phần tiêu đề thường đặt cỡ chữ lớn hơn, in đậm để phân biệt rõ với phần nội dung và tên tác giả. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Định dạng phân cấp giúp người đọc dễ nhận biết bố cục tiêu đề, nội dung và tác giả.'
    },
    {
      id: 5159,
      semester: 1,
      lesson: 'Bài 7: Thực hành soạn thảo văn bản',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi thực hành soạn thảo một bài thơ hoặc bài hát có điệp khúc lặp lại nhiều lần trong Word, cách nào giúp em làm nhanh và chính xác nhất?',
      questionVisual: 'word',
      options: [
        'Sao chép (Ctrl + C) đoạn lặp lại rồi dán (Ctrl + V) vào vị trí tiếp theo',
        'Xóa cả văn bản đi gõ lại từ đầu',
        'Đổi tên tệp 5 lần',
        'In ra giấy rồi viết tay thêm vào'
      ],
      correct: 0,
      explanation: 'Vận dụng Copy (Ctrl+C) và Paste (Ctrl+V) giúp tiết kiệm thời gian và tránh lỗi gõ lại.'
    },
    {
      id: 5160,
      semester: 1,
      lesson: 'Bài 7: Thực hành soạn thảo văn bản',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi gõ chữ cái viết hoa đầu câu hoặc tên riêng địa danh (như Hà Nội, Nha Trang) trong văn bản Word, em kết hợp giữ phím nào?',
      questionVisual: 'keyboard',
      options: ['Phím Shift', 'Phím Esc', 'Phím Delete', 'Phím F5'],
      correct: 0,
      explanation: 'Nhấn giữ phím Shift bằng ngón út tay đối diện khi gõ chữ cái đầu câu hoặc tên riêng.'
    },
    {
      id: 5161,
      semester: 1,
      lesson: 'Bài 7: Thực hành soạn thảo văn bản',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Sau khi chèn hình ảnh sưu tầm minh họa vào bài văn bản thực hành, em nên bổ sung chú thích ảnh và ghi rõ nguồn trích dẫn. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Chú thích giúp ảnh rõ nghĩa hơn và ghi nguồn là hành động tôn trọng bản quyền.'
    },
    {
      id: 5162,
      semester: 1,
      lesson: 'Bài 7: Thực hành soạn thảo văn bản',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trước khi bấm File -> Save để hoàn thành lưu bài thực hành soạn thảo văn bản, em nên kiểm tra lại điều gì?',
      questionVisual: 'word',
      options: [
        'Rà soát lỗi chính tả, kiểm tra định dạng chữ, bố trí hình ảnh hài hòa và lưu đúng thư mục quy định',
        'Xóa hết các dấu câu đi',
        'Rút dây nguồn máy tính luôn không cần lưu',
        'Đổi toàn bộ chữ thành màu trắng trên nền trắng'
      ],
      correct: 0,
      explanation: 'Rà soát lỗi chính tả và trình bày giúp sản phẩm văn bản hoàn chỉnh, đẹp mắt trước khi lưu.'
    },
    {
      id: 5163,
      semester: 1,
      lesson: 'Bài 7: Thực hành soạn thảo văn bản',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối phím/tổ hợp phím hữu ích khi thực hành soạn thảo Word với công dụng đúng:',
      leftItems: ['Backspace', 'Delete', 'Ctrl + C rồi Ctrl + V'],
      rightItems: [
        'Sao chép và dán đoạn văn bản',
        'Xóa kí tự nằm bên phải con trỏ soạn thảo',
        'Xóa kí tự nằm bên trái con trỏ soạn thảo'
      ],
      correct: { 0: 2, 1: 1, 2: 0 },
      explanation: 'Backspace xóa bên trái; Delete xóa bên phải; Ctrl+C/Ctrl+V để sao chép và dán.'
    },
    {
      id: 5164,
      semester: 1,
      lesson: 'Bài 8A: Làm quen với phần mềm đồ họa',
      difficulty: 'easy',
      type: 'match',
      question: 'Nối công cụ trong nhóm Tools của phần mềm Paint với chức năng tương ứng:',
      leftItems: ['Pencil (Bút chì)', 'Fill with color (Thùng sơn)', 'Text (Chữ A)'],
      rightItems: [
        'Tô màu kín một vùng hình vẽ',
        'Viết chữ lên trang vẽ',
        'Vẽ nét tự do trên trang vẽ'
      ],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'Pencil: vẽ nét tự do; Fill with color: đổ màu vùng kín; Text: gõ chữ.'
    },
    {
      id: 5165,
      semester: 1,
      lesson: 'Bài 8A: Làm quen với phần mềm đồ họa',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong phần mềm Paint, nếu hình ảnh vừa dán vào trang vẽ quá to so với khung cảnh, em dùng lệnh nào trong nhóm Image để thu nhỏ lại theo tỉ lệ?',
      questionVisual: 'paint',
      options: ['Resize', 'Eraser', 'Brushes', 'Color 2'],
      correct: 0,
      explanation: 'Công cụ Resize cho phép thay đổi kích thước theo phần trăm hoặc pixel.'
    },
    {
      id: 5166,
      semester: 2,
      lesson: 'Bài 9A: Sử dụng phần mềm đồ họa tạo sản phẩm số',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Các bước hợp lí để thiết kế một tấm thiệp chúc mừng sinh nhật hoặc ngày 20-11 bằng phần mềm Paint là gì?',
      questionVisual: 'paint',
      options: [
        'Xác định chủ đề & bố cục -> Vẽ khung thiệp & chi tiết trang trí -> Viết lời chúc bằng công cụ Text -> Lưu tệp ảnh',
        'Lưu tệp ảnh trắng trước rồi đóng Paint',
        'Chỉ mở Paint rồi bấm tắt máy',
        'Xóa hết trang vẽ bằng công cụ Eraser'
      ],
      correct: 0,
      explanation: 'Quy trình thiết kế thiệp gồm: Lên ý tưởng bố cục -> Vẽ khung và họa tiết -> Gõ lời chúc -> Lưu sản phẩm.'
    },
    {
      id: 5167,
      semester: 2,
      lesson: 'Bài 9A: Sử dụng phần mềm đồ họa tạo sản phẩm số',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi vẽ khung viền hình chữ nhật cho tấm thiệp trong Paint, để chọn độ dày mỏng của đường viền khung, em chọn mục nào?',
      questionVisual: 'paint',
      options: ['Size (Cỡ nét)', 'Rotate', 'Crop', 'Zoom out'],
      correct: 0,
      explanation: 'Sau khi chọn hình Rectangle, nút Size giúp chỉnh độ dày đường viền phù hợp cho khung thiệp.'
    },
    {
      id: 5168,
      semester: 2,
      lesson: 'Bài 9A: Sử dụng phần mềm đồ họa tạo sản phẩm số',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi dùng công cụ Text (Chữ A) viết lời chúc lên thiệp trong Paint, em cần lưu ý điều gì về thời điểm đổi phông chữ, cỡ chữ, màu chữ?',
      questionVisual: 'paint',
      options: [
        'Phải chỉnh phông, cỡ và màu chữ ngay khi khung nét đứt nhập chữ vẫn đang mở (trước khi nháy chuột ra ngoài)',
        'Phải nháy chuột ra ngoài để mất khung chữ rồi mới sửa lại như Word',
        'Không thể đổi màu chữ trong Paint',
        'Chỉ viết được chữ màu đen'
      ],
      correct: 0,
      explanation: 'Trong Paint, khi đã nháy chuột ra ngoài khung Text thì chữ trở thành hình ảnh cố định, không sửa kiểu chữ được nữa (chỉ có thể Undo).'
    },
    {
      id: 5169,
      semester: 2,
      lesson: 'Bài 9A: Sử dụng phần mềm đồ họa tạo sản phẩm số',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khi vẽ xong một quả bóng bay hoặc bông hoa đẹp trên Paint, em có thể dùng Copy/Paste kết hợp Transparent selection để nhân bản thành chùm bóng bay nhanh chóng. ĐÚNG hay SAI?',
      questionVisual: 'paint',
      correct: true,
      explanation: 'Đúng! Nhân bản họa tiết bằng Copy/Paste và Transparent selection giúp trang trí thiệp nhanh và đều đẹp.'
    },
    {
      id: 5170,
      semester: 2,
      lesson: 'Bài 9A: Sử dụng phần mềm đồ họa tạo sản phẩm số',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Để tạo chùm trái tim trang trí thiệp chúc mừng ngày 20-11 trong Paint, em tìm biểu tượng hình trái tim (Heart) ở nhóm công cụ nào?',
      questionVisual: 'paint',
      options: ['Nhóm Shapes (Các hình mẫu)', 'Nhóm Clipboard', 'Nhóm View', 'Công cụ Eraser'],
      correct: 0,
      explanation: 'Nhóm Shapes chứa sẵn nhiều mẫu hình như hình chữ nhật, hình tròn, ngôi sao, trái tim để vẽ nhanh.'
    },
    {
      id: 5171,
      semester: 2,
      lesson: 'Bài 8B: Làm sản phẩm thủ công theo video hướng dẫn',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Nghệ thuật gấp giấy Origami truyền thống của Nhật Bản có đặc điểm cơ bản nào?',
      options: [
        'Tạo hình từ một tờ giấy hình vuông hoặc chữ nhật bằng các nếp gấp mà thường không cắt hay dán keo',
        'Phải cắt nhỏ tờ giấy thành hàng trăm mảnh vụn',
        'Chỉ làm bằng thanh sắt và ốc vít',
        'Phải dùng máy in 3D'
      ],
      correct: 0,
      explanation: 'Origami truyền thống khéo léo gấp từ tờ giấy nguyên vẹn tạo nên các hình con vật, đồ vật sinh động.'
    },
    {
      id: 5172,
      semester: 2,
      lesson: 'Bài 8B: Làm sản phẩm thủ công theo video hướng dẫn',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khi xem video hướng dẫn gấp hạc giấy có nhiều chi tiết nhỏ, em có thể bấm biểu tượng Toàn màn hình (Full screen) để quan sát rõ thao tác tay của người hướng dẫn. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Phóng to toàn màn hình giúp nhìn rõ từng nếp gấp chính xác.'
    },
    {
      id: 5173,
      semester: 2,
      lesson: 'Bài 8B: Làm sản phẩm thủ công theo video hướng dẫn',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Để tìm nhanh video hướng dẫn gấp con hạc giấy trên trang web chia sẻ video như YouTube, em nên nhập từ khóa nào?',
      options: [
        'hướng dẫn gấp hạc giấy origami đơn giản',
        'trò chơi điện tử',
        'bài hát mùa hè',
        'hình ảnh máy tính'
      ],
      correct: 0,
      explanation: 'Từ khóa cụ thể, rõ mục tiêu giúp tìm đúng video hướng dẫn phù hợp với lứa tuổi học sinh.'
    },
    {
      id: 5174,
      semester: 2,
      lesson: 'Bài 9B: Thực hành tạo đồ dùng gia đình theo video hướng dẫn',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trình tự 3 bước thực hành làm đồ dùng gia đình theo video hướng dẫn gồm những bước nào?',
      options: [
        'Tìm mở đúng video -> Xem lướt tổng thể nắm vật liệu, dụng cụ -> Xem từng đoạn và tạm dừng làm theo từng bước',
        'Cắt giấy bừa bãi trước khi mở video -> Xem video sau cùng',
        'Mở video tắt màn hình đi -> Ngồi tưởng tượng',
        'Chỉ xem 5 giây đầu rồi dừng'
      ],
      correct: 0,
      explanation: 'Xem tổng thể trước để chuẩn bị đủ vật liệu tái chế rồi bấm Pause làm theo từng đoạn giúp sản phẩm chuẩn đẹp.'
    },
    {
      id: 5175,
      semester: 2,
      lesson: 'Bài 9B: Thực hành tạo đồ dùng gia đình theo video hướng dẫn',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Vì sao trước khi cắt dán theo video hướng dẫn làm ống đựng bút tái chế, em nên xem qua toàn bộ video một lượt trước?',
      options: [
        'Để biết trước danh sách vật liệu, dụng cụ cần chuẩn bị và hình dung các công đoạn cần làm',
        'Để làm hao pin máy tính',
        'Để không cần làm sản phẩm nữa',
        'Để bỏ qua bước chuẩn bị'
      ],
      correct: 0,
      explanation: 'Nắm trước toàn bộ quy trình và nguyên vật liệu tránh việc đang làm dở lại bị thiếu đồ dùng.'
    },
    {
      id: 5176,
      semester: 2,
      lesson: 'Bài 9B: Thực hành tạo đồ dùng gia đình theo video hướng dẫn',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Tận dụng lõi giấy vệ sinh, vỏ hộp sữa sạch hoặc chai nhựa đã rửa khô để làm hộp đựng bút, khung ảnh theo video hướng dẫn giúp bảo vệ môi trường. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Tái chế vật liệu sẵn có trong gia đình vừa tiết kiệm vừa giảm rác thải nhựa, giấy.'
    },
    {
      id: 5177,
      semester: 2,
      lesson: 'Bài 9B: Thực hành tạo đồ dùng gia đình theo video hướng dẫn',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi làm đồ dùng gia đình từ bìa các-tông hoặc chai nhựa theo video, nếu cần cắt phần vật liệu cứng khó cắt bằng kéo học sinh, em nên làm gì?',
      questionVisual: 'scissors',
      options: [
        'Nhờ bố mẹ hoặc thầy cô cắt giúp phần khó, không tự ý dùng dao sắc nhọn',
        'Cố dùng răng cắn đứt chai nhựa',
        'Vừa chạy vừa cầm dao rọc giấy',
        'Bỏ qua bước an toàn'
      ],
      correct: 0,
      explanation: 'Luôn bảo đảm an toàn khi làm thủ công và nhờ người lớn hỗ trợ với vật liệu cứng hoặc dụng cụ sắc bén.'
    },
    {
      id: 5178,
      semester: 2,
      lesson: 'Bài 9B: Thực hành tạo đồ dùng gia đình theo video hướng dẫn',
      difficulty: 'easy',
      type: 'text',
      question: 'Từ vỏ chai nhựa hay lõi giấy sạch, em có thể xem video hướng dẫn để tự tay làm hộp đựng ____ đặt trên bàn học.',
      correct: 'bút',
      explanation: 'Ống hoặc hộp đựng bút từ vật liệu tái chế là sản phẩm quen thuộc, hữu ích trong góc học tập.'
    },
    {
      id: 5179,
      semester: 2,
      lesson: 'Bài 10: Cấu trúc tuần tự',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Trong một khối kịch bản cấu trúc tuần tự của Scratch, khối lệnh nằm ở phía trên luôn được máy tính thực hiện trước khối lệnh ghép phía dưới nó. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Cấu trúc tuần tự thi hành các câu lệnh lần lượt từng bước từ trên xuống dưới.'
    },
    {
      id: 5180,
      semester: 2,
      lesson: 'Bài 10: Cấu trúc tuần tự',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Nếu một đoạn chương trình tuần tự ghép liên tiếp: "Nói [Xin chào!] trong 2 giây" -> "di chuyển 50 bước" -> "phát âm thanh Meow đến hết", hành động nào diễn ra cuối cùng?',
      options: [
        'Phát âm thanh Meow đến hết',
        'Nói Xin chào! trong 2 giây',
        'Di chuyển 50 bước',
        'Tất cả dừng ngay từ đầu'
      ],
      correct: 0,
      explanation: 'Theo thứ tự từ trên xuống dưới: nói trước -> di chuyển -> phát âm thanh Meow cuối cùng.'
    },
    {
      id: 5181,
      semester: 2,
      lesson: 'Bài 10: Cấu trúc tuần tự',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong chương trình "Xin chào!" ở Bài 10, để nhân vật vừa đi vừa vẫy tay sinh động, em đặt khối lệnh nào xen kẽ với lệnh "di chuyển" và "đợi 0.5 giây"?',
      options: ['trang phục kế tiếp (Next costume)', 'dừng lại tất cả', 'ẩn nhân vật', 'xóa tất cả'],
      correct: 0,
      explanation: 'Chuyển đổi qua lại giữa các trang phục (trang phục kế tiếp) tạo cảm giác nhân vật đang cử động.'
    },
    {
      id: 5182,
      semester: 2,
      lesson: 'Bài 11: Cấu trúc lặp',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi muốn nhân vật đi bộ cho tới khi chạm vào vạch đích (chưa biết trước cần đi bao nhiêu bước), em nên dùng khối lệnh lặp nào trong Scratch?',
      options: [
        'lặp lại cho đến khi <đang chạm vạch đích?>',
        'lặp lại 3 lần',
        'không dùng vòng lặp nào',
        'chỉ dùng lệnh đợi 1 giây'
      ],
      correct: 0,
      explanation: 'Khối "lặp lại cho đến khi <điều kiện>" dùng khi ta chưa biết trước số lần lặp nhưng biết rõ điều kiện dừng.'
    },
    {
      id: 5183,
      semester: 2,
      lesson: 'Bài 11: Cấu trúc lặp',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khối lệnh "lặp lại 10 lần" sẽ thực hiện toàn bộ các lệnh lồng bên trong nó đúng 10 lượt rồi mới chuyển xuống thực hiện lệnh tiếp theo bên dưới. ĐÚNG hay SAI?',
      questionVisual: 'scratch_repeat',
      correct: true,
      explanation: 'Đúng! Vòng lặp với số lần biết trước sẽ kết thúc sau khi chạy đủ số lượt quy định.'
    },
    {
      id: 5184,
      semester: 2,
      lesson: 'Bài 12: Thực hành sử dụng lệnh lặp',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong dự án "Vẹt bay" (nhân vật Parrot), để chú vẹt khi bay chạm mép sân khấu quay ngược lại tự nhiên mà không bị lộn ngược chân lên trời, em dùng lệnh nào?',
      options: [
        'đặt kiểu xoay trái - phải',
        'xoay 180 độ liên tục',
        'ẩn nhân vật vẹt',
        'thay đổi kích thước 200%'
      ],
      correct: 0,
      explanation: 'Khối lệnh "đặt kiểu xoay trái - phải" giữ cho chú vẹt luôn đứng thẳng khi đổi hướng bay sang trái hoặc phải.'
    },
    {
      id: 5185,
      semester: 2,
      lesson: 'Bài 12: Thực hành sử dụng lệnh lặp',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong vòng lặp của chương trình "Vẹt bay", vì sao thường ghép thêm khối "đợi 0.2 giây" sau khối "trang phục kế tiếp"?',
      options: [
        'Để nhịp vỗ cánh của chú vẹt vừa phải, dễ nhìn chứ không chớp quá nhanh',
        'Để chú vẹt biến mất hẳn',
        'Để làm hỏng vòng lặp',
        'Để đổi màu sân khấu'
      ],
      correct: 0,
      explanation: 'Lệnh "đợi" với thời gian nhỏ tạo nhịp chuyển động tự nhiên giữa hai trang phục vỗ cánh.'
    },
    {
      id: 5186,
      semester: 2,
      lesson: 'Bài 12: Thực hành sử dụng lệnh lặp',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Trong Scratch, ta có thể ghép cảm biến "chuột được nhấn?" vào ô điều kiện của khối "lặp lại cho đến khi ..." để chú vẹt bay tới khi người chơi nháy chuột thì dừng. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Khối cảm biến lục giác "chuột được nhấn?" giúp người dùng tương tác điều khiển điểm dừng vòng lặp.'
    },
    {
      id: 5187,
      semester: 2,
      lesson: 'Bài 12: Thực hành sử dụng lệnh lặp',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khối lệnh nào giúp chú vẹt trong bài thực hành tự động bật quay đầu lại khi bay chạm phải cạnh trái hoặc cạnh phải của sân khấu?',
      options: [
        'bật lại nếu chạm cạnh',
        'nói Xin chào trong 2 giây',
        'chờ 5 giây',
        'tạo một biến số mới'
      ],
      correct: 0,
      explanation: 'Khối "bật lại nếu chạm cạnh" nằm trong nhóm Chuyển động ngăn nhân vật bay ra khỏi màn hình.'
    },
    {
      id: 5188,
      semester: 2,
      lesson: 'Bài 12: Thực hành sử dụng lệnh lặp',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Nếu muốn chú vẹt cứ bay qua bay lại và vỗ cánh không ngừng cho đến khi bấm nút Dừng màu đỏ, em dùng khối lặp nào?',
      questionVisual: 'loop_infinite',
      options: ['liên tục (Forever)', 'lặp lại 1 lần', 'nếu... thì...', 'hỏi và đợi'],
      correct: 0,
      explanation: 'Vòng lặp "liên tục" chạy mãi không ngừng các lệnh bay và vỗ cánh cho tới khi dừng chương trình.'
    },
    {
      id: 5189,
      semester: 2,
      lesson: 'Bài 13: Cấu trúc rẽ nhánh',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong bài thực hành "Mèo đổi màu" dùng cấu trúc rẽ nhánh dạng đủ: khi con trỏ chuột KHÔNG chạm vào chú mèo, nhánh "nếu không thì" sẽ gọi lệnh nào?',
      questionVisual: 'scratch_ifelse',
      options: [
        'bỏ các hiệu ứng đồ họa (để mèo trở về màu gốc)',
        'tăng hiệu ứng màu lên 1000',
        'xóa nhân vật mèo khỏi sân khấu',
        'tắt phần mềm Scratch'
      ],
      correct: 0,
      explanation: 'Khi chạm chuột -> đổi hiệu ứng màu; nếu không chạm -> bỏ các hiệu ứng đồ họa để phục hồi màu ban đầu.'
    },
    {
      id: 5190,
      semester: 2,
      lesson: 'Bài 13: Cấu trúc rẽ nhánh',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Ở cấu trúc rẽ nhánh dạng thiếu ("nếu <điều kiện> thì <việc>"), nếu điều kiện kiểm tra là SAI thì máy tính sẽ bỏ qua phần việc bên trong và chạy tiếp lệnh phía dưới. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Rẽ nhánh dạng thiếu chỉ thực hiện khối lệnh bên trong khi điều kiện đúng.'
    },
    {
      id: 5191,
      semester: 2,
      lesson: 'Bài 14: Sử dụng biến trong chương trình',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong nhóm lệnh "Các biến số" của Scratch, làm thế nào để hiển thị hoặc ẩn giá trị của một biến (như biến Điểm) trên sân khấu?',
      questionVisual: 'box',
      options: [
        'Tích chọn hoặc bỏ tích vào ô vuông nhỏ bên cạnh tên biến trong danh sách lệnh',
        'Gõ tên biến vào ô tìm kiếm Windows',
        'Xóa nhân vật đi',
        'Không thể hiển thị giá trị biến lên sân khấu'
      ],
      correct: 0,
      explanation: 'Ô hộp kiểm (checkbox) cạnh tên biến cho phép bật/tắt khung hiển thị giá trị biến trên sân khấu.'
    },
    {
      id: 5192,
      semester: 2,
      lesson: 'Bài 15: Sử dụng biểu thức trong chương trình',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong Scratch, các khối lệnh phép toán số học (+, -, *, /), so sánh (<, =, >) và phép logic (và, hoặc, không phải) nằm ở nhóm lệnh có màu gì?',
      options: ['Màu xanh lá cây (Các phép toán)', 'Màu vàng (Sự kiện)', 'Màu tím (Hiển thị)', 'Màu hồng (Âm thanh)'],
      correct: 0,
      explanation: 'Nhóm Các phép toán (Operators) có màu xanh lá cây nổi bật.'
    },
    {
      id: 5193,
      semester: 2,
      lesson: 'Bài 15: Sử dụng biểu thức trong chương trình',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Với biểu thức tính chu vi hình chữ nhật trong Scratch: ghép khối [a + b] vào ô đầu tiên của khối [ ... * 2 ]. Nếu a = 5 và b = 3, kết quả cuối cùng là bao nhiêu?',
      options: ['16', '11', '13', '30'],
      correct: 0,
      explanation: 'Khối nằm sâu bên trong (5 + 3 = 8) tính trước, rồi nhân với 2 ở khối ngoài được 8 × 2 = 16.'
    },
    {
      id: 5194,
      semester: 2,
      lesson: 'Bài 16: Từ kịch bản đến chương trình',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong trò chơi "Mèo bắt bóng" (Bài 16), ngay khi bấm vào lá cờ xanh bắt đầu ván mới, biến Điểm phải được khởi tạo bằng lệnh nào?',
      questionVisual: 'scratch_flag',
      options: ['đặt Điểm thành 0', 'thay đổi Điểm một lượng 100', 'ẩn biến Điểm mãi mãi', 'dừng lại tất cả'],
      correct: 0,
      explanation: 'Mỗi lượt chơi mới cần đặt lại Điểm = 0 trước khi vào vòng lặp tính điểm.'
    },
    {
      id: 5195,
      semester: 2,
      lesson: 'Bài 16: Từ kịch bản đến chương trình',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi chạy thử trò chơi "Mèo bắt bóng", em thấy chú mèo đã chạm vào quả bóng nhưng biến Điểm vẫn giữ nguyên 0. Nguyên nhân nào có khả năng cao nhất?',
      options: [
        'Quên ghép khối "nếu đang chạm Beachball? thì thay đổi Điểm một lượng 1" vào bên trong vòng lặp "liên tục"',
        'Quên đặt màu nền sân khấu màu đỏ',
        'Do nhân vật quả bóng có hình tròn',
        'Do chưa bật loa máy tính'
      ],
      correct: 0,
      explanation: 'Nếu khối kiểm tra va chạm chỉ chạy 1 lần lúc bắt đầu (không đặt trong vòng lặp liên tục) thì trò chơi sẽ không cộng điểm khi chạm bóng.'
    },
    {
      id: 5196,
      semester: 2,
      lesson: 'Bài 16: Từ kịch bản đến chương trình',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Trước khi kéo ghép khối lệnh Scratch cho một trò chơi hoàn chỉnh, việc lập kịch bản (xác định nhân vật, bối cảnh, hoạt động) giúp lập trình nhanh và ít lỗi hơn. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Lập kịch bản rõ ràng là bước chuẩn bị quan trọng giúp biến ý tưởng thành chương trình chạy đúng.'
    },
    {
      id: 5197,
      semester: 1,
      lesson: 'Bài 1: Em có thể làm gì với máy tính?',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Ý kiến nào giải thích đúng nhất về vai trò của máy tính đối với con người?',
      options: [
        'Máy tính có thể suy nghĩ và thay thế hoàn toàn con người trong mọi công việc',
        'Máy tính hỗ trợ con người học tập, giải trí, làm việc và tạo sản phẩm số nhanh chóng, hiệu quả',
        'Máy tính chỉ dùng để chơi trò chơi và xem phim',
        'Khi dùng máy tính, học sinh không cần suy nghĩ hay rèn luyện kĩ năng khác'
      ],
      correct: 1,
      explanation: 'Máy tính là công cụ hỗ trợ đắc lực nhưng không thể suy nghĩ hay thay thế hoàn toàn con người; ta cần kiểm tra và chọn lọc kết quả.'
    },
    {
      id: 5198,
      semester: 1,
      lesson: 'Bài 2: Tìm kiếm thông tin trên website',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Muốn tìm các bài viết theo từng nhóm nội dung như Học đường, Giải trí, Thể thao trên một website, em nên sử dụng thành phần nào?',
      options: [
        'Thanh địa chỉ trình duyệt',
        'Nút quay lại',
        'Danh mục các chủ đề của website',
        'Nút đóng cửa sổ'
      ],
      correct: 2,
      explanation: 'Danh mục chủ đề của website sắp xếp bài viết theo từng nhóm nội dung giúp người xem tìm nhanh lĩnh vực mình cần.'
    },
    {
      id: 5199,
      semester: 1,
      lesson: 'Bài 4: Cây thư mục',
      difficulty: 'medium',
      type: 'text',
      question: 'Trong ổ đĩa D: có thư mục HocTap; bên trong HocTap có thư mục con TinHoc; trong TinHoc có tệp BaiKiemTra.docx. Hãy viết đường dẫn chính xác dẫn đến tệp BaiKiemTra.docx.',
      correct: 'D:\\HocTap\\TinHoc\\BaiKiemTra.docx',
      acceptedAnswers: ['D:\\HocTap\\TinHoc\\BaiKiemTra.docx', 'd:\\hoctap\\tinhoc\\baikiemtra.docx'],
      explanation: 'Đường dẫn ghi theo thứ tự từ ổ đĩa/thư mục gốc đến thư mục con và tên tệp, ngăn cách bằng dấu gạch chéo ngược (\\): D:\\HocTap\\TinHoc\\BaiKiemTra.docx.'
    },
    {
      id: 5200,
      semester: 1,
      lesson: 'Bài 4: Cây thư mục',
      difficulty: 'medium',
      type: 'match',
      question: 'Hãy nối thành phần/tên tệp ở cột trái với mô tả tương ứng ở cột phải.',
      leftItems: [
        'Ổ đĩa D:',
        'Thu-vien-anh',
        'BaiHat.mp3',
        'BuoiHoc.docx'
      ],
      rightItems: [
        'Tệp văn bản',
        'Thư mục gốc chứa các thư mục con và tệp',
        'Thư mục lưu trữ các tệp hoặc thư mục con khác',
        'Tệp âm thanh'
      ],
      correct: { 0: 1, 1: 2, 2: 3, 3: 0 },
      explanation: 'D: là ổ đĩa (thư mục gốc); Thu-vien-anh là thư mục; BaiHat.mp3 là tệp âm thanh (.mp3); BuoiHoc.docx là tệp văn bản (.docx).'
    }
  ],
  congnghe: [
    // HK1: Phần 1 - Công nghệ và đời sống (Bài 1 - 6)
    {
      id: 5201,
      semester: 1,
      lesson: 'Bài 1: Vai trò của công nghệ',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Vai trò tích cực nào sau đây KHÔNG phải do công nghệ mang lại?',
      options: [
        'Đáp ứng tốt hơn nhu cầu ăn, ở, đi lại, học tập, giải trí',
        'Tăng năng suất lao động và cải thiện môi trường sống',
        'Làm con người hoàn toàn không cần giao tiếp trực tiếp và lệ thuộc thiết bị',
        'Giúp con người kết nối thông tin nhanh chóng'
      ],
      correct: 2,
      explanation: 'Lệ thuộc công nghệ và giảm giao tiếp trực tiếp là mặt trái cần tránh, không phải lợi ích của công nghệ.'
    },
    {
      id: 5202,
      semester: 1,
      lesson: 'Bài 1: Vai trò của công nghệ',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Nếu lạm dụng điện thoại, máy tính quá nhiều, học sinh có thể bị giảm tư duy sáng tạo, hại sức khỏe và hạn chế giao tiếp với bạn bè, gia đình. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Sử dụng thiết bị công nghệ quá mức gây nhiều tác hại tới sức khỏe, mắt và kĩ năng giao tiếp xã hội.'
    },
    {
      id: 5203,
      semester: 1,
      lesson: 'Bài 1: Vai trò của công nghệ',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong sản xuất công nghiệp (như sản xuất giấy), vấn đề môi trường nào cần đặc biệt lưu ý xử lí?',
      options: [
        'Nước thải sản xuất có thể gây ô nhiễm nguồn nước nếu xả thẳng ra môi trường',
        'Giấy làm lạnh dòng sông',
        'Cây xanh mọc quá nhanh',
        'Không khí sạch hơn khi xả thải trực tiếp'
      ],
      correct: 0,
      explanation: 'Nước thải sản xuất phải được xử lí đạt chuẩn trước khi thải ra môi trường để tránh ô nhiễm.'
    },
    {
      id: 5204,
      semester: 1,
      lesson: 'Bài 2: Nhà sáng chế',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối tên nhà sáng chế nổi tiếng với phát minh gắn liền với tên tuổi của ông:',
      leftItems: [
        'James Watt (Giêm Oát)',
        'Alexander Graham Bell',
        'Thomas Edison'
      ],
      rightItems: [
        'Bóng đèn sợi đốt (1879)',
        'Động cơ hơi nước (1784)',
        'Điện thoại (1876)'
      ],
      correct: { 0: 1, 1: 2, 2: 0 },
      explanation: 'James Watt: động cơ hơi nước; Alexander Graham Bell: điện thoại; Thomas Edison: bóng đèn sợi đốt.'
    },
    {
      id: 5205,
      semester: 1,
      lesson: 'Bài 2: Nhà sáng chế',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Nhà sáng chế người Đức Karl Benz (Các Ben) nổi tiếng với phát minh quan trọng nào vào năm 1886?',
      options: ['Ô tô chạy động cơ xăng', 'Máy thu thanh', 'Tủ lạnh', 'Pin mặt trời'],
      correct: 0,
      explanation: 'Karl Benz đã sáng chế ra chiếc ô tô sử dụng động cơ đốt trong đầu tiên vào năm 1886.'
    },
    {
      id: 5206,
      semester: 1,
      lesson: 'Bài 2: Nhà sáng chế',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Đức tính nào KHÔNG phù hợp với một nhà sáng chế thành công?',
      options: [
        'Kiên trì, không ngại thất bại',
        'Tò mò khoa học, chịu khó quan sát',
        'Nóng vội, dễ bỏ cuộc khi gặp khó khăn',
        'Ham học hỏi, sáng tạo'
      ],
      correct: 2,
      explanation: 'Các nhà sáng chế luôn cần sự kiên trì, bền bỉ qua hàng nghìn lần thử nghiệm chứ không nóng vội bỏ cuộc.'
    },
    {
      id: 5207,
      semester: 1,
      lesson: 'Bài 2: Nhà sáng chế',
      difficulty: 'hard',
      type: 'mcq',
      question: 'ENIAC (chế tạo giai đoạn 1943–1946) được biết đến là sản phẩm công nghệ lịch sử nào?',
      options: [
        'Chiếc điện thoại di động đầu tiên',
        'Máy tính điện tử có thể lập trình đầu tiên trên thế giới',
        'Chiếc quạt không cánh đầu tiên',
        'Tàu hỏa hơi nước đầu tiên'
      ],
      correct: 1,
      explanation: 'ENIAC là chiếc máy tính điện tử đa năng lập trình được đầu tiên trên thế giới.'
    },
    {
      id: 5208,
      semester: 1,
      lesson: 'Bài 3: Tìm hiểu thiết kế',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Quy trình thiết kế một sản phẩm công nghệ gồm 4 bước theo thứ tự đúng nào?',
      options: [
        'Hình thành ý tưởng -> Vẽ phác thảo & chọn vật liệu -> Làm sản phẩm mẫu -> Đánh giá & hoàn thiện',
        'Làm sản phẩm mẫu -> Hình thành ý tưởng -> Vẽ phác thảo',
        'Đánh giá hoàn thiện -> Chọn vật liệu -> Hình thành ý tưởng',
        'Chỉ cần làm thẳng sản phẩm mà không cần ý tưởng hay phác thảo'
      ],
      correct: 0,
      explanation: '4 bước thiết kế chuẩn: Hình thành ý tưởng -> Phác thảo & chọn vật liệu/dụng cụ -> Làm mẫu -> Đánh giá & hoàn thiện.'
    },
    {
      id: 5209,
      semester: 1,
      lesson: 'Bài 3: Tìm hiểu thiết kế',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Thiết kế là bước đầu tiên để tạo ra một sản phẩm công nghệ, giúp hình dung hình dáng, kích thước và vật liệu trước khi làm. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Nhờ có bản vẽ phác thảo và kế hoạch vật liệu, sản phẩm làm ra sẽ đúng kích thước, đẹp và ít sai hỏng.'
    },
    {
      id: 5210,
      semester: 1,
      lesson: 'Bài 5: Sử dụng điện thoại',
      difficulty: 'easy',
      type: 'match',
      question: 'Nối số điện thoại khẩn cấp ở Việt Nam với đúng cơ quan tiếp nhận:',
      leftItems: ['111', '113', '114'],
      rightItems: [
        'Cảnh sát phòng cháy chữa cháy (Cứu hỏa)',
        'Tổng đài quốc gia bảo vệ trẻ em',
        'Công an (an ninh trật tự)'
      ],
      correct: { 0: 1, 1: 2, 2: 0 },
      explanation: '111: Bảo vệ trẻ em; 112: Tìm kiếm cứu nạn; 113: Công an; 114: Cứu hỏa; 115: Cấp cứu y tế.'
    },
    {
      id: 5211,
      semester: 1,
      lesson: 'Bài 5: Sử dụng điện thoại',
      difficulty: 'easy',
      type: 'text',
      question: 'Khi cần gọi xe Cấp cứu y tế khẩn cấp tại Việt Nam, em bấm số điện thoại nào? (Nhập 3 chữ số)',
      questionVisual: 'phone',
      correct: '115',
      explanation: 'Số 115 là số điện thoại khẩn cấp gọi Cấp cứu y tế trên toàn quốc.'
    },
    {
      id: 5212,
      semester: 1,
      lesson: 'Bài 5: Sử dụng điện thoại',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Việc làm nào sau đây ĐÚNG và AN TOÀN khi sử dụng điện thoại di động?',
      questionVisual: 'phone',
      options: [
        'Vừa cắm sạc pin vừa gọi điện hoặc chơi game liên tục',
        'Không sử dụng điện thoại khi đang sạc pin; khi gọi điện chào hỏi, xưng danh lịch sự',
        'Gọi trêu đùa vào các số khẩn cấp 113, 114, 115',
        'Đọc mật khẩu ngân hàng của bố mẹ cho người lạ gọi đến'
      ],
      correct: 1,
      explanation: 'Tránh vừa sạc vừa dùng để phòng cháy nổ pin; luôn giao tiếp văn minh và bảo mật thông tin.'
    },
    {
      id: 5213,
      semester: 1,
      lesson: 'Bài 6: Sử dụng tủ lạnh',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Nhiệt độ thích hợp bên trong KHOANG LÀM LẠNH (ngăn mát) của tủ lạnh thường nằm trong khoảng nào?',
      questionVisual: 'fridge',
      options: ['1°C – 7°C', '-18°C – -10°C', '25°C – 30°C', '50°C – 60°C'],
      correct: 0,
      explanation: 'Khoang làm lạnh duy trì khoảng 1°C đến 7°C; còn khoang cấp đông ở mức dưới 0°C.'
    },
    {
      id: 5214,
      semester: 1,
      lesson: 'Bài 6: Sử dụng tủ lạnh',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Cách sử dụng và bảo quản thực phẩm trong tủ lạnh nào sau đây là ĐÚNG?',
      questionVisual: 'fridge',
      options: [
        'Cho ngay nồi canh đang sôi nóng vào tủ lạnh cho nhanh nguội',
        'Để nguội thức ăn, bọc màng bọc hoặc đậy hộp kín rồi mới xếp gọn vào tủ lạnh',
        'Mở cửa tủ lạnh thật lâu để đứng chọn đồ cho mát',
        'Nhồi nhét thật chật kín không còn khe hở lưu thông khí lạnh'
      ],
      correct: 1,
      explanation: 'Để thức ăn nóng vào tủ làm tăng điện năng tiêu thụ và dễ hỏng tủ; bọc kín thức ăn giúp giữ tươi và không ám mùi.'
    },
    {
      id: 5215,
      semester: 1,
      lesson: 'Bài 6: Sử dụng tủ lạnh',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Có thể dùng những nguyên liệu tự nhiên nào để khử mùi hôi trong tủ lạnh một cách an toàn?',
      options: [
        'Chanh tươi, vỏ cam quýt hoặc bã cà phê',
        'Xăng dầu hoặc thuốc tẩy đặc',
        'Nước mắm',
        'Bùn đất'
      ],
      correct: 0,
      explanation: 'Tinh dầu từ lát chanh, vỏ cam quýt hoặc bã cà phê giúp hút ẩm và khử mùi tự nhiên rất hiệu quả.'
    },
    // HK2: Phần 2 - Xe điện, Máy phát điện gió, Điện mặt trời (Bài 7 - 9)
    {
      id: 5216,
      semester: 2,
      lesson: 'Bài 7: Lắp ráp mô hình xe điện chạy bằng pin',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Mô hình xe điện chạy bằng pin chuyển động được là nhờ bộ phận nào?',
      questionVisual: 'battery',
      options: [
        'Pin cung cấp điện cho động cơ (mô-tơ) quay truyền lực tới bánh xe',
        'Sức gió tự nhiên thổi sau xe',
        'Dây thừng kéo bằng tay',
        'Đất nặn gắn dưới gầm xe'
      ],
      correct: 0,
      explanation: 'Pin cấp điện năng cho động cơ điện biến đổi thành cơ năng làm quay bánh xe thông qua hệ truyền động.'
    },
    {
      id: 5217,
      semester: 2,
      lesson: 'Bài 7: Lắp ráp mô hình xe điện chạy bằng pin',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối các bộ phận chính của mô hình xe điện chạy bằng pin với chức năng đúng:',
      leftItems: ['Giá pin (2 pin AA 1,5V)', 'Động cơ (Mô-tơ) & dây đai truyền', 'Công tắc'],
      rightItems: [
        'Đóng hoặc ngắt dòng điện trong mạch',
        'Tạo chuyển động quay truyền tới trục bánh xe',
        'Cung cấp nguồn điện an toàn cho xe'
      ],
      correct: { 0: 2, 1: 1, 2: 0 },
      explanation: 'Pin cấp nguồn; Động cơ và đai truyền làm quay bánh xe; Công tắc đóng ngắt mạch điện.'
    },
    {
      id: 5218,
      semester: 2,
      lesson: 'Bài 7: Lắp ráp mô hình xe điện chạy bằng pin',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi lắp pin vào giá đựng pin của mô hình xe điện, quy ước màu dây điện nối cực pin và trạng thái công tắc nào là ĐÚNG?',
      options: [
        'Dây đỏ nối cực dương (+), dây đen nối cực âm (-); ngắt (tắt) công tắc trước khi lắp pin',
        'Dây nào nối vào cực nào cũng không ảnh hưởng gì và bật sẵn công tắc',
        'Cắm thẳng vào ổ điện 220V trên tường',
        'Dây đen nối cực dương, dây đỏ nối cực âm và không cần công tắc'
      ],
      correct: 0,
      explanation: 'Theo quy ước an toàn kĩ thuật: dây đỏ là cực dương (+), dây đen là cực âm (-), và phải tắt công tắc khi lắp pin.'
    },
    {
      id: 5219,
      semester: 2,
      lesson: 'Bài 7: Lắp ráp mô hình xe điện chạy bằng pin',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nếu lắp xong xe điện và bật công tắc nhưng mô hình chạy LÙI về phía sau thay vì chạy tiến, em xử lí thế nào?',
      options: [
        'Vứt bỏ động cơ đi',
        'Đảo ngược hai đầu dây nối với cực của nguồn pin (hoặc đổi chiều đặt pin phù hợp) để đảo chiều quay động cơ',
        'Đổ nước vào bánh xe',
        'Tháo hết 4 bánh xe ra'
      ],
      correct: 1,
      explanation: 'Đảo cực nguồn điện một chiều sẽ làm động cơ quay theo chiều ngược lại, giúp xe đổi hướng tiến/lùi.'
    },
    {
      id: 5220,
      semester: 2,
      lesson: 'Bài 7: Lắp ráp mô hình xe điện chạy bằng pin',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Nếu đã lắp pin và bật công tắc nhưng xe điện vẫn không chạy, nguyên nhân nào có khả năng xảy ra cao nhất?',
      options: [
        'Pin lắp bị ngược cực/hết pin hoặc mối nối dây điện bị tuột gây hở mạch',
        'Do thân xe sơn màu chưa đẹp',
        'Do bánh xe hình tròn',
        'Do chạy vào ban ngày'
      ],
      correct: 0,
      explanation: 'Kiểm tra lại chiều pin, dung lượng pin và các mối nối dây dẫn là bước kiểm tra đầu tiên khi mạch không hoạt động.'
    },
    {
      id: 5221,
      semester: 2,
      lesson: 'Bài 8: Mô hình máy phát điện gió',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Mô hình máy phát điện gió thực hiện quá trình biến đổi năng lượng nào?',
      questionVisual: 'wind',
      options: [
        'Biến đổi năng lượng gió thành điện năng',
        'Biến đổi điện năng thành năng lượng gió',
        'Biến đổi nhiệt năng thành âm thanh',
        'Biến đổi ánh sáng thành sức gió'
      ],
      correct: 0,
      explanation: 'Gió làm quay cánh quạt kéo theo trục máy phát quay, tạo ra dòng điện làm sáng đèn LED.'
    },
    {
      id: 5222,
      semester: 2,
      lesson: 'Bài 8: Mô hình máy phát điện gió',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi đấu nối đèn LED vào mô hình máy phát điện gió (hoặc pin mặt trời), em phải nối hai dây dẫn với hai chân đèn LED như thế nào?',
      questionVisual: 'lightbulb',
      options: [
        'Dây đỏ nối với chân DÀI (cực dương) của LED, dây đen nối với chân NGẮN (cực âm) của LED',
        'Nối dây đỏ với chân ngắn, dây đen với chân dài',
        'Chập cả hai dây vào cùng một chân LED',
        'Không cần nối dây, chỉ đặt đèn cạnh cánh quạt'
      ],
      correct: 0,
      explanation: 'Đèn LED chỉ cho dòng điện đi qua một chiều: cực dương (dây đỏ) nối chân dài, cực âm (dây đen) nối chân ngắn.'
    },
    {
      id: 5223,
      semester: 2,
      lesson: 'Bài 8: Mô hình máy phát điện gió',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Khi tốc độ gió thổi vào cánh quạt máy phát điện gió tăng mạnh lên thì độ sáng của bóng đèn LED cũng tăng lên. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Gió càng mạnh, cánh quạt và trục máy phát quay càng nhanh, tạo ra dòng điện lớn hơn làm đèn sáng rõ hơn.'
    },
    {
      id: 5224,
      semester: 2,
      lesson: 'Bài 9: Mô hình điện mặt trời',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Tấm pin mặt trời trong mô hình điện mặt trời hoạt động dựa trên nguyên lí nào?',
      questionVisual: 'solar',
      options: [
        'Biến đổi năng lượng ánh sáng mặt trời (quang năng) thành điện năng',
        'Dùng sức gió để thổi sáng bóng đèn',
        'Đốt cháy than đá tạo ra điện',
        'Lấy điện từ nước mưa'
      ],
      correct: 0,
      explanation: 'Pin mặt trời hấp thụ ánh sáng mặt trời và chuyển hóa trực tiếp thành điện năng sạch.'
    },
    {
      id: 5225,
      semester: 2,
      lesson: 'Bài 9: Mô hình điện mặt trời',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Mặc dù điện mặt trời là nguồn năng lượng tái tạo sạch, hạn chế nào của nó cần được lưu ý?',
      questionVisual: 'solar',
      options: [
        'Ánh sáng mặt trời sẽ hết sạch sau 1 năm',
        'Chi phí đầu tư, pin lưu trữ còn cao và tấm pin hết hạn có chứa chất độc hại cần thu gom, quản lí chặt chẽ',
        'Chỉ hoạt động được vào ban đêm khi tắt đèn',
        'Tạo ra rất nhiều khói bụi khi nắng to'
      ],
      correct: 1,
      explanation: 'Theo SGK Công nghệ 5, điện mặt trời có chi phí lưu trữ cao, phụ thuộc thời tiết và tấm pin hỏng cần xử lí rác thải điện tử đúng cách.'
    },
    {
      id: 5226,
      semester: 2,
      lesson: 'Bài 9: Mô hình điện mặt trời',
      difficulty: 'easy',
      type: 'text',
      question: 'Để đèn LED trên các mô hình điện gió hay điện mặt trời phát sáng, các dây nối phải tạo thành một mạch điện ____ (không bị hở).',
      correct: 'kín',
      explanation: 'Dòng điện chỉ chạy qua đèn khi toàn bộ đường dây và thiết bị tạo thành mạch kín.'
    },
    {
      id: 5227,
      semester: 2,
      lesson: 'Bài 9: Mô hình điện mặt trời',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối nguồn năng lượng tái tạo với mô hình ứng dụng tương ứng:',
      leftItems: ['Năng lượng gió', 'Ánh sáng mặt trời', 'Năng lượng hóa học trong pin'],
      rightItems: [
        'Xe điện chạy bằng pin',
        'Mô hình điện mặt trời',
        'Mô hình máy phát điện gió'
      ],
      correct: { 0: 2, 1: 1, 2: 0 },
      explanation: 'Gió -> máy phát điện gió; Ánh sáng mặt trời -> điện mặt trời; Pin -> xe điện chạy bằng pin.'
    },
    {
      id: 5228,
      semester: 2,
      lesson: 'Bài 7 - 9: An toàn với pin và mạch điện',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Để bảo vệ môi trường sau khi các viên pin tiểu dùng trong mô hình đã hết điện, em nên làm gì?',
      questionVisual: 'trash',
      options: [
        'Vứt lẫn vào thùng rác sinh hoạt hoặc ném xuống ao hồ',
        'Thu gom riêng bỏ vào thùng thu hồi pin cũ để xử lí đúng quy định',
        'Đốt cháy cùng lá cây khô',
        'Đập vỡ vỏ pin ra xem bên trong'
      ],
      correct: 1,
      explanation: 'Pin cũ chứa kim loại nặng độc hại, cần thu gom riêng để tránh làm ô nhiễm đất và nguồn nước.'
    },
    {
      id: 5229,
      semester: 1,
      lesson: 'Bài 2: Nhà sáng chế',
      difficulty: 'medium',
      type: 'text',
      question: 'Nhà sáng chế người Mĩ Thomas Edison đã phát minh ra bóng đèn sợi ____ vào năm 1879.',
      questionVisual: 'lightbulb',
      correct: 'đốt',
      explanation: 'Thomas Edison phát minh bóng đèn sợi đốt năm 1879, mang lại ánh sáng điện rộng rãi cho nhân loại.'
    },
    {
      id: 5230,
      semester: 1,
      lesson: 'Bài 2: Nhà sáng chế',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Ai là nhà sáng chế đã phát minh ra chiếc điện thoại đầu tiên vào năm 1876?',
      questionVisual: 'phone',
      options: ['James Watt', 'Alexander Graham Bell', 'Karl Benz', 'Thomas Edison'],
      correct: 1,
      explanation: 'Alexander Graham Bell (người gốc Xcốt-len) sáng chế chiếc điện thoại vào năm 1876.'
    },
    {
      id: 5231,
      semester: 1,
      lesson: 'Bài 3: Tìm hiểu thiết kế',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối bước thiết kế sản phẩm với hoạt động tương ứng:',
      leftItems: ['Bước 1: Hình thành ý tưởng', 'Bước 2: Vẽ phác thảo & chọn vật liệu', 'Bước 4: Đánh giá và hoàn thiện'],
      rightItems: [
        'Kiểm tra lại sản phẩm mẫu và chỉnh sửa cho đẹp, chắc chắn hơn',
        'Xác định sản phẩm muốn làm để giải quyết nhu cầu gì',
        'Vẽ hình dáng, kích thước dự kiến và liệt kê dụng cụ cần dùng'
      ],
      correct: { 0: 1, 1: 2, 2: 0 },
      explanation: 'Ý tưởng xác định mục tiêu -> Phác thảo & chọn vật liệu -> Làm mẫu -> Đánh giá hoàn thiện.'
    },
    {
      id: 5232,
      semester: 1,
      lesson: 'Bài 5: Sử dụng điện thoại',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Ở Việt Nam, số điện thoại 111 và 112 lần lượt dùng để gọi cho cơ quan nào?',
      questionVisual: 'phone',
      options: [
        '111: Tổng đài quốc gia bảo vệ trẻ em; 112: Tìm kiếm cứu nạn',
        '111: Cứu hỏa; 112: Đặt đồ ăn',
        '111: Cấp cứu y tế; 112: Công an',
        'Cả hai đều là số hỏi giờ'
      ],
      correct: 0,
      explanation: '5 số khẩn cấp Việt Nam: 111 (Bảo vệ trẻ em), 112 (Tìm kiếm cứu nạn), 113 (Công an), 114 (Cứu hỏa), 115 (Cấp cứu).'
    },
    {
      id: 5233,
      semester: 1,
      lesson: 'Bài 6: Sử dụng tủ lạnh',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khoang cấp đông (ngăn đá) của tủ lạnh duy trì nhiệt độ dưới 0°C thích hợp để bảo quản thực phẩm trong bao lâu?',
      questionVisual: 'fridge',
      options: [
        'Vài tuần đến vài tháng (thịt, cá, thực phẩm trữ đông)',
        'Chỉ được 10 phút',
        'Dùng để trồng rau xanh',
        'Làm chín cơm nóng'
      ],
      correct: 0,
      explanation: 'Nhiệt độ dưới 0°C giúp cấp đông thực phẩm tươi sống để bảo quản dài ngày (vài tuần – vài tháng), còn ngăn mát giữ thịt cá khoảng 3–5 ngày.'
    },
    {
      id: 5234,
      semester: 1,
      lesson: 'Bài 6: Sử dụng tủ lạnh',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi thấy tủ lạnh có dấu hiệu bất thường như kêu quá to, đóng tuyết quá dày hoặc chảy nước ra sàn, em cần làm gì?',
      options: [
        'Tự mở phía sau tủ để sửa máy nén',
        'Báo ngay cho người lớn biết để kiểm tra, sửa chữa an toàn',
        'Đổ thêm nước vào bên trong tủ',
        'Kệ không quan tâm'
      ],
      correct: 1,
      explanation: 'Học sinh không tự ý tháo sửa thiết bị điện 220V mà cần báo ngay cho người lớn xử lí.'
    },
    {
      id: 5235,
      semester: 2,
      lesson: 'Bài 7: Lắp ráp mô hình xe điện chạy bằng pin',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong bộ lắp ráp mô hình xe điện lớp 5, nguồn điện an toàn thường dùng loại pin nào?',
      questionVisual: 'battery',
      options: [
        '2 viên pin tiểu AA 1,5V lắp vào giá pin',
        'Ắc quy ô tô cỡ lớn',
        'Ổ điện tường 220V',
        'Không dùng nguồn điện nào'
      ],
      correct: 0,
      explanation: 'Giá pin dùng 2 pin tiểu 1,5V (tổng 3V) rất an toàn cho học sinh tiểu học thực hành lắp mạch.'
    },
    {
      id: 5236,
      semester: 2,
      lesson: 'Bài 7: Lắp ráp mô hình xe điện chạy bằng pin',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Trước khi lắp pin vào giá đựng pin của mô hình xe điện, em nên để công tắc ở trạng thái TẮT (ngắt mạch) để đảm bảo an toàn và tránh xe chạy bất ngờ. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Ngắt công tắc khi lắp pin giúp kiểm soát mạch điện an toàn.'
    },
    {
      id: 5237,
      semester: 2,
      lesson: 'Bài 7: Lắp ráp mô hình xe điện chạy bằng pin',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong hệ truyền động bằng bánh đai và dây đai truyền (puli) của xe điện, bộ phận này có tác dụng gì?',
      questionVisual: 'gear',
      options: [
        'Truyền chuyển động quay từ trục động cơ (mô-tơ) sang trục bánh xe',
        'Phát ra âm thanh còi xe',
        'Làm sáng đèn LED',
        'Sạc đầy lại pin tiểu'
      ],
      correct: 0,
      explanation: 'Bánh đai và dây đai truyền giúp truyền lực quay từ trục mô-tơ tới trục bánh xe để xe chạy.'
    },
    {
      id: 5238,
      semester: 2,
      lesson: 'Bài 8: Mô hình máy phát điện gió',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Năng lượng gió là nguồn năng lượng tái tạo, sạch và thân thiện với môi trường. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Điện gió không đốt nhiên liệu hóa thạch nên không thải khí gây ô nhiễm không khí.'
    },
    {
      id: 5239,
      semester: 2,
      lesson: 'Bài 8: Mô hình máy phát điện gió',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Bộ phận nào của mô hình máy phát điện gió trực tiếp đón gió và chuyển động quay khi có luồng gió thổi vào?',
      questionVisual: 'wind',
      options: ['Cánh quạt', 'Đèn LED', 'Giá đỡ nhựa', 'Dây dẫn điện'],
      correct: 0,
      explanation: 'Cánh quạt đón sức gió để quay, kéo theo trục máy phát điện bên trong quay theo.'
    },
    {
      id: 5240,
      semester: 2,
      lesson: 'Bài 9: Mô hình điện mặt trời',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Mô hình điện mặt trời lớp 5 gồm những bộ phận chính nào?',
      questionVisual: 'solar',
      options: [
        'Tấm pin mặt trời, khung giá đỡ, dây dẫn điện và đèn LED',
        'Chỉ có cánh quạt gió và trục quay',
        'Chỉ có 2 viên pin tiểu AA và công tắc',
        'Ống hút nhựa và đất nặn'
      ],
      correct: 0,
      explanation: 'Tấm pin mặt trời gắn trên giá đỡ nối dây dẫn tới đèn LED (dây đỏ chân dài, dây đen chân ngắn).'
    },
    {
      id: 5241,
      semester: 2,
      lesson: 'Bài 9: Mô hình điện mặt trời',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi thử nghiệm mô hình điện mặt trời ngoài trời, yếu tố nào giúp đèn LED sáng rõ nhất?',
      questionVisual: 'solar',
      options: [
        'Đặt tấm pin hướng thẳng về phía ánh nắng mặt trời, không bị bóng che khuất',
        'Úp ngược tấm pin xuống mặt đất tối',
        'Đặt trong phòng tối tắt hết đèn',
        'Lấy giấy đen che kín tấm pin'
      ],
      correct: 0,
      explanation: 'Tấm pin mặt trời cần nhận đủ ánh sáng mạnh chiếu trực tiếp để tạo ra dòng điện tốt nhất.'
    },
    {
      id: 5242,
      semester: 2,
      lesson: 'Bài 9: Mô hình điện mặt trời',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Các tấm pin mặt trời sau khi hết hạn sử dụng hoặc hư hỏng không nên vứt bừa bãi mà cần thu gom xử lí riêng vì chứa một số chất độc hại. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Quản lí và tái chế tấm pin hỏng đúng quy định giúp bảo vệ môi trường đất và nước.'
    },
    {
      id: 5243,
      semester: 1,
      lesson: 'Bài 1: Vai trò của công nghệ',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Công nghệ mang lại 3 vai trò tích cực nổi bật nào cho cuộc sống con người?',
      options: [
        'Mang lại sự tiện nghi; tăng năng suất, giải phóng sức lao động; cải thiện môi trường và bảo vệ sức khỏe',
        'Làm con người lười biếng hơn và gây ô nhiễm mọi nơi',
        'Xóa bỏ hoàn toàn việc học tập ở trường',
        'Chỉ phục vụ duy nhất việc chơi điện tử'
      ],
      correct: 0,
      explanation: 'Công nghệ giúp cuộc sống tiện nghi, nâng cao năng suất lao động và chăm sóc sức khỏe con người tốt hơn.'
    },
    {
      id: 5244,
      semester: 1,
      lesson: 'Bài 1: Vai trò của công nghệ',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Sử dụng điện thoại, máy tính liên tục quá nhiều giờ liền không chỉ làm mỏi mắt, cong vẹo cột sống mà còn làm giảm giao tiếp trực tiếp với mọi người xung quanh. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Cần sử dụng thiết bị công nghệ hợp lí, điều độ để bảo vệ sức khỏe và tình cảm gia đình, bạn bè.'
    },
    {
      id: 5245,
      semester: 1,
      lesson: 'Bài 3: Tìm hiểu thiết kế',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Vòng đời của một sản phẩm công nghệ thường trải qua 4 hoạt động chính theo thứ tự nào?',
      options: [
        'Thiết kế -> Sản xuất -> Vận hành/sử dụng -> Bảo dưỡng, sửa chữa',
        'Vận hành -> Thiết kế -> Bỏ đi',
        'Bảo dưỡng -> Sản xuất -> Thiết kế',
        'Chỉ có khâu bán hàng'
      ],
      correct: 0,
      explanation: 'Thiết kế là khâu khởi đầu sáng tạo giải pháp, tiếp theo là sản xuất, vận hành sử dụng và bảo dưỡng.'
    },
    {
      id: 5246,
      semester: 1,
      lesson: 'Bài 3: Tìm hiểu thiết kế',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Nếu bỏ qua bước vẽ phác thảo và liệt kê vật liệu, người làm sản phẩm dễ cắt sai kích thước, tốn kém vật liệu và mất thời gian sửa chữa. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Bản phác thảo là kim chỉ nam giúp làm sản phẩm mẫu chính xác và tiết kiệm vật liệu.'
    },
    {
      id: 5247,
      semester: 1,
      lesson: 'Bài 4: Thiết kế sản phẩm',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi lập bản phác thảo thiết kế chiếc đồng hồ đồ chơi ở Bài 4, em cần thể hiện rõ những thông tin nào?',
      options: [
        'Tên sản phẩm, yêu cầu cần đạt, các bộ phận chính (mặt số, quai đeo, kim, núm vặn), vật liệu và dụng cụ',
        'Chỉ vẽ một hình tròn trống trơn không ghi chú gì',
        'Chỉ ghi tên người bạn thân',
        'Không cần liệt kê vật liệu và dụng cụ'
      ],
      correct: 0,
      explanation: 'Bản phác thảo đầy đủ thông tin bộ phận, kích thước, yêu cầu và vật liệu giúp thực hiện sản phẩm mẫu thuận lợi.'
    },
    {
      id: 5248,
      semester: 1,
      lesson: 'Bài 4: Thiết kế sản phẩm',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trình tự 4 công đoạn làm sản phẩm mẫu chiếc đồng hồ đeo tay đồ chơi bằng giấy bìa là gì?',
      options: [
        'Cắt các bộ phận -> Vẽ số và vạch chia -> Trang trí lắp kim, núm vặn lên mặt -> Gắn mặt đồng hồ vào dây đeo',
        'Gắn dây đeo trước khi cắt giấy -> Vẽ số sau cùng',
        'Bôi hồ dán hết lên bàn rồi mới vẽ',
        'Không cần làm mặt số và kim đồng hồ'
      ],
      correct: 0,
      explanation: 'Thực hiện lần lượt từ cắt chi tiết -> vẽ mặt số -> gắn kim & núm vặn -> hoàn thiện lắp dây đeo.'
    },
    {
      id: 5249,
      semester: 1,
      lesson: 'Bài 4: Thiết kế sản phẩm',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối tiêu chí trong Phiếu đánh giá sản phẩm đồng hồ đồ chơi với nội dung kiểm tra tương ứng:',
      leftItems: ['Đúng hình dạng thiết kế', 'Độ chắc chắn', 'Tính thẩm mĩ'],
      rightItems: [
        'Màu sắc hài hòa, vẽ số cân đối, cắt dán sạch sẽ gọn gàng',
        'Đủ các bộ phận (mặt số, kim, núm, dây đeo) đúng như bản phác thảo',
        'Các mối dán kim và dây đeo bền chặt, không dễ bung rời'
      ],
      correct: { 0: 1, 1: 2, 2: 0 },
      explanation: 'Đánh giá sản phẩm mẫu cần xét đủ 3 mặt: hình dạng đúng thiết kế, độ chắc chắn và thẩm mĩ.'
    },
    {
      id: 5250,
      semester: 1,
      lesson: 'Bài 4: Thiết kế sản phẩm',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Có thể sử dụng giấy bìa màu, kéo thủ công, hồ dán và bút màu để thực hành thiết kế làm mẫu đồng hồ đồ chơi đeo tay. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Giấy bìa màu vừa cứng cáp lại dễ cắt dán, trang trí sáng tạo cho sản phẩm mẫu.'
    },
    {
      id: 5251,
      semester: 1,
      lesson: 'Bài 4: Thiết kế sản phẩm',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Sau khi dùng Phiếu đánh giá kiểm tra sản phẩm mẫu chiếc đồng hồ và phát hiện phần dây đeo còn hơi lỏng, bước cuối cùng em cần làm là gì?',
      options: [
        'Điều chỉnh, gia cố và hoàn thiện lại sản phẩm cho chắc chắn, đẹp hơn',
        'Vứt bỏ toàn bộ sản phẩm vào thùng rác',
        'Giấu đi không cho ai xem',
        'Cắt hỏng luôn phần mặt đồng hồ'
      ],
      correct: 0,
      explanation: 'Bước 4 của quy trình thiết kế là Đánh giá và hoàn thiện: dựa trên đánh giá để chỉnh sửa sản phẩm đạt chuẩn hơn.'
    },
    {
      id: 5252,
      semester: 1,
      lesson: 'Bài 5: Sử dụng điện thoại',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Quy tắc giao tiếp lịch sự và an toàn khi nghe hoặc gọi điện thoại là gì?',
      questionVisual: 'phone',
      options: [
        'Chào hỏi, xưng danh lễ phép, nói năng rõ ràng vừa nghe và không dùng điện thoại khi đang cắm sạc',
        'Hét thật to vào ống nghe rồi cúp máy ngang',
        'Nghe gọi điện thoại ngay tại cây xăng đang đổ xăng',
        'Vừa sạc pin điện thoại vừa chơi suốt nhiều tiếng'
      ],
      correct: 0,
      explanation: 'Giao tiếp lịch sự (chào hỏi, xưng danh, nói rõ ràng) và tuân thủ an toàn điện là văn hóa sử dụng điện thoại.'
    },
    {
      id: 5253,
      semester: 1,
      lesson: 'Bài 1: Vai trò của công nghệ',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Nhóm sản phẩm công nghệ nào dưới đây góp phần xử lí hoặc hạn chế vấn đề ô nhiễm môi trường?',
      options: [
        'Xe điện, máy lọc không khí, thiết bị xử lí rác',
        'Túi ni-lông dùng một lần và ống hút nhựa',
        'Bếp than tổ ong và ống xả khói đen',
        'Thuốc trừ sâu hóa học đổ thẳng ra ao hồ'
      ],
      correct: 0,
      explanation: 'Các sản phẩm công nghệ thân thiện môi trường như xe điện, máy lọc không khí và thiết bị xử lí rác giúp bảo vệ môi trường sống.'
    },
    {
      id: 5254,
      semester: 1,
      lesson: 'Bài 3: Tìm hiểu thiết kế',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Muốn tạo ra một sản phẩm công nghệ mới, ta cần bắt đầu từ việc nào?',
      options: [
        'Bán sản phẩm ra thị trường',
        'Thiết kế sản phẩm',
        'Cất sản phẩm vào kho',
        'Vứt bỏ bản nháp'
      ],
      correct: 1,
      explanation: 'Thiết kế là khâu khởi đầu trong vòng đời tạo ra sản phẩm công nghệ (Thiết kế -> Sản xuất -> Sử dụng -> Bảo dưỡng).'
    },
    {
      id: 5255,
      semester: 1,
      lesson: 'Bài 5: Sử dụng điện thoại',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi ở nhà một mình mà có người lạ gọi điện hỏi địa chỉ nhà và hỏi bố mẹ có nhà không, em nên làm gì?',
      questionVisual: 'phone',
      options: [
        'Cung cấp ngay địa chỉ nhà cho người lạ',
        'Nói thật rằng mình đang ở nhà một mình',
        'Lịch sự từ chối, không cung cấp thông tin riêng tư, kết thúc cuộc gọi và báo ngay cho bố mẹ/người lớn',
        'Hẹn người lạ đến nhà tặng quà'
      ],
      correct: 2,
      explanation: 'Tuyệt đối không cung cấp địa chỉ nhà, thông tin cá nhân hay nói đang ở nhà một mình cho người lạ qua điện thoại để giữ an toàn.'
    },
    {
      id: 5256,
      semester: 1,
      lesson: 'Bài 1: Vai trò của công nghệ',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Lạm dụng điện thoại, máy tính trong thời gian dài không gây ảnh hưởng đến sức khỏe và thị lực. ĐÚNG hay SAI?',
      correct: false,
      explanation: 'Sai! Lạm dụng điện thoại, máy tính làm mỏi mắt, giảm thị lực (cận thị), đau mỏi cột sống và ảnh hưởng việc học tập, giao tiếp.'
    }
  ]
};

