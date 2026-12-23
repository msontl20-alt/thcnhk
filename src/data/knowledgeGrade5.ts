import type { Subject, SubjectKnowledge } from '../types/curriculum';

export const knowledgeGrade5: Record<Subject, SubjectKnowledge> = {
  tinhoc: {
    bookTitle: 'Tin học 5 — Kết nối tri thức với cuộc sống',
    summary: 'Toàn bộ kiến thức 6 chủ đề (18 bài học) từ vai trò máy tính, tìm kiếm trên website, cây thư mục, bản quyền nội dung, soạn thảo Word, vẽ Paint / làm thủ công theo video đến lập trình Scratch nâng cao với biến và biểu thức.',
    quickTips: [
      { label: 'Ngắt USB an toàn', detail: 'Chọn mũi tên khay hệ thống (hoặc nháy phải ổ USB) → chọn Eject → chờ thông báo "Safe To Remove Hardware" rồi mới rút USB.' },
      { label: 'Bản quyền nội dung số', detail: 'Xin phép khi sử dụng tác phẩm người khác và luôn ghi rõ nguồn (tên tác giả, "Sưu tầm", "Phỏng theo"); không xem lén dữ liệu riêng tư.' },
      { label: 'Word & Ảnh hài hòa', detail: 'Home → Font định dạng chữ phân cấp. Chọn ảnh → Layout Options → nhóm With Text Wrapping (chọn Square) để chữ dàn quanh ảnh.' },
      { label: 'Paint & Video thủ công', detail: 'Paint: Color 1 nét vẽ, Color 2 màu nền/tẩy; chọn Transparent selection bỏ nền trắng. Video thủ công: dùng Pause & thanh tiến trình tua lại.' },
      { label: '3 cấu trúc Scratch', detail: 'Tuần tự (trên xuống dưới) · Lặp (lặp lại N lần / liên tục / lặp lại cho đến khi) · Rẽ nhánh (dạng thiếu & dạng đủ).' },
      { label: 'Biến & Biểu thức Scratch', detail: 'Biến "trả lời" lưu dữ liệu từ lệnh "hỏi ... và đợi". Biểu thức lồng nhau không có ngoặc đơn → máy tính thực hiện từ trong ra ngoài.' }
    ],
    topics: [
      {
        id: 'th5-cd1',
        semester: 1,
        title: 'Chủ đề 1: Máy tính và em (Bài 1)',
        lessons: [
          {
            id: 'th5-b1',
            title: 'Bài 1: Em có thể làm gì với máy tính?',
            points: [
              'Học tập và giải trí lành mạnh: tra cứu từ điển, dịch ngôn ngữ (Google Translate), luyện khoa học (Kids Games Learning Science), xem phim giáo dục, chơi trò chơi rèn luyện tư duy.',
              'Trao đổi và hợp tác trực tuyến: gửi thư điện tử (email), nhắn tin, gọi video, thảo luận làm bài tập nhóm từ xa qua Zoom, Google Meet, Microsoft Teams.',
              'Sáng tạo sản phẩm số: soạn văn bản có ảnh (Word), tạo bài trình chiếu (PowerPoint), vẽ tranh (Paint), lập trình trò chơi hoặc câu chuyện (ví dụ dùng 3 ngón tay phải điều khiển nhân vật bằng các phím mũi tên trong trò chơi Mê cung trên Scratch).',
              'Máy tính không thể suy nghĩ và thay thế hoàn toàn con người trong mọi công việc; con người cần biết lựa chọn, kiểm tra và sử dụng kết quả do máy tính hỗ trợ.'
            ],
            remember: 'Máy tính là công cụ đắc lực giúp em học tập, giải trí lành mạnh, trao đổi - hợp tác nhóm và tạo ra các sản phẩm số.'
          }
        ]
      },
      {
        id: 'th5-cd2',
        semester: 1,
        title: 'Chủ đề 2: Mạng máy tính và Internet (Bài 2)',
        lessons: [
          {
            id: 'th5-b2',
            title: 'Bài 2: Tìm kiếm thông tin trên website',
            points: [
              'Trang chủ (Homepage) là trang đầu tiên hiển thị khi truy cập website (thường có biểu tượng ngôi nhà để quay về). Thanh địa chỉ trình duyệt là nơi nhập địa chỉ website cần truy cập; danh mục chủ đề giúp tìm bài viết theo nhóm (Học đường, Giải trí, Thể thao) và ô kính lúp dùng để nhập từ khóa ngắn gọn, rõ ràng (không nhất thiết nhập cả câu dài).',
              'Lưu tài nguyên từ website: muốn tải ảnh về máy thì nháy chuột phải vào ảnh -> chọn Save image as... -> chọn thư mục lưu -> Save; muốn lấy đoạn văn bản thì chọn chữ -> nhấn Ctrl+C (sao chép) và Ctrl+V (dán).',
              'Chia sẻ thông tin với bạn qua mạng hoặc qua USB; khi rút USB phải thực hiện ngắt kết nối an toàn (bấm mũi tên ở góc dưới phải thanh tác vụ hoặc nháy phải vào ổ USB -> chọn Eject -> đợi hiện thông báo "Safe To Remove Hardware" mới rút).'
            ],
            remember: 'Dùng thanh chủ đề hoặc ô tìm kiếm kính lúp trên website; Save image as... lưu ảnh và luôn nhấn Eject trước khi rút USB.'
          }
        ]
      },
      {
        id: 'th5-cd3',
        semester: 1,
        title: 'Chủ đề 3: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin (Bài 3 – 4)',
        lessons: [
          {
            id: 'th5-b3',
            title: 'Bài 3: Tìm kiếm thông tin trong giải quyết vấn đề',
            points: [
              'Trước khi đưa ra quyết định hoặc giải quyết vấn đề thực tế (ví dụ chuẩn bị trang phục, lộ trình du lịch Nha Trang, Đà Lạt, Sa Pa hay nước Úc), cần thu thập, đối chiếu và chọn lọc thông tin chính xác về thời tiết, địa điểm tham quan, chi phí.',
              'Khi làm việc nhóm giải quyết vấn đề, các thành viên cần bàn bạc chung, tìm kiếm thông tin đáng tin cậy và phân công nhiệm vụ hợp lí theo sở trường, tinh thần trách nhiệm của từng người.'
            ],
            remember: 'Thông tin chính xác, được kiểm chứng và sự phân công hợp tác nhóm là nền tảng để giải quyết đúng mọi vấn đề.'
          },
          {
            id: 'th5-b4',
            title: 'Bài 4: Cây thư mục',
            points: [
              'Tổ chức cây thư mục hợp lí: đặt tên thư mục và tệp ngắn gọn, thống nhất, gợi nhớ nội dung; phân loại khoa học theo một trong các tiêu chí như loại tệp, thời gian, chủ đề nội dung hoặc đối tượng/người sở hữu.',
              'Nên thường xuyên sắp xếp, xóa bớt tệp thừa để cấu trúc cây thư mục luôn gọn gàng, tránh đặt tên chung chung không rõ nghĩa.',
              'Phân biệt thành phần cây thư mục: Ổ đĩa (như D:) là thư mục gốc; thư mục (như Thu-vien-anh) chứa tệp hoặc thư mục con; tệp có phần tên và phần mở rộng (VD: BaiHat.mp3 là tệp âm thanh, BuoiHoc.docx là tệp văn bản). Đường dẫn ghi theo thứ tự từ ổ đĩa đến tên tệp (VD: D:\\HocTap\\TinHoc\\BaiKiemTra.docx).',
              'Tìm nhanh tệp hoặc thư mục bằng ô tìm kiếm (Search) ở góc trên phải cửa sổ File Explorer / This PC; muốn biết tệp đang nằm ở thư mục nào thì nháy nút phải vào kết quả tìm được -> chọn Open file location.'
            ],
            remember: 'Đặt tên tệp/thư mục gợi nhớ, phân loại nhất quán và dùng ô Search + Open file location để tìm nhanh tệp bị quên vị trí.'
          }
        ]
      },
      {
        id: 'th5-cd4',
        semester: 1,
        title: 'Chủ đề 4: Đạo đức, pháp luật và văn hóa trong môi trường số (Bài 5)',
        lessons: [
          {
            id: 'th5-b5',
            title: 'Bài 5: Bản quyền nội dung thông tin',
            points: [
              'Tác giả tạo ra văn bản, tranh ảnh, bài hát, video, phần mềm có quyền quyết định việc cho phép hoặc không cho phép người khác sử dụng, chia sẻ sản phẩm của mình.',
              'Khi sử dụng thông tin, hình ảnh của người khác phải xin phép (hoặc chọn tài nguyên cho phép chia sẻ) và ghi rõ nguồn trích dẫn (tên tác giả, hoặc ghi "Sưu tầm", "Phỏng theo..." nếu không rõ tác giả).',
              'Bảo vệ bản quyền tác phẩm của bản thân bằng cách giữ bí mật sản phẩm đang hoàn thiện, ghi tên tác giả/kí hiệu bản quyền © lên tác phẩm hoặc đăng kí bản quyền.',
              'Tôn trọng tính riêng tư: không tự ý xem lén nhật kí, tin nhắn, sổ ghi chép, email của người khác và không đồng tình với hành vi sao chép, gian dối.'
            ],
            remember: 'Xin phép và ghi rõ nguồn khi dùng nội dung của người khác; luôn tôn trọng sự riêng tư và không sao chép gian dối.'
          }
        ]
      },
      {
        id: 'th5-cd5',
        semester: 1,
        title: 'Chủ đề 5: Ứng dụng tin học (Bài 6 – 8A)',
        lessons: [
          {
            id: 'th5-b6',
            title: 'Bài 6: Định dạng kí tự và bố trí hình ảnh trong văn bản',
            points: [
              'Định dạng kí tự trong Word (thẻ Home -> nhóm Font): thay đổi phông chữ, cỡ chữ, kiểu chữ đậm (B), nghiêng (I), gạch chân (U) và màu chữ (A) giúp phân biệt rõ tiêu đề, tác giả và nội dung bài viết.',
              'Bố trí hình ảnh hài hòa với văn bản: ảnh mới chèn mặc định ở chế độ In Line with Text (cùng dòng với chữ); chọn hình ảnh -> nháy nút Layout Options (góc trên phải ảnh) -> chọn kiểu bố trí thuộc nhóm With Text Wrapping (thường dùng Square để chữ dàn vuông vức quanh ảnh, hoặc Tight ôm sát ảnh, Top and Bottom tách chữ lên trên/xuống dưới).'
            ],
            remember: 'Dùng nhóm Font để định dạng chữ nổi bật và Layout Options -> Square (With Text Wrapping) để chữ ôm gọn xung quanh ảnh.'
          },
          {
            id: 'th5-b7',
            title: 'Bài 7: Thực hành soạn thảo văn bản',
            points: [
              'Vận dụng tổng hợp kĩ năng soạn thảo nhanh và chính xác: giữ phím Shift để gõ chữ in hoa đầu câu/tên riêng, dùng Backspace/Delete xóa lỗi, dùng Ctrl+C và Ctrl+V sao chép các khổ thơ hay đoạn văn bản lặp lại.',
              'Chèn hình ảnh minh họa phù hợp (Insert -> Pictures), đặt kiểu ngắt dòng chữ quanh ảnh (Square) và bổ sung chú thích, ghi rõ nguồn gốc hình ảnh hoặc tác giả bài viết.',
              'Kiểm tra rà soát lỗi chính tả, định dạng phân cấp tiêu đề - thân bài - nguồn trích dẫn và lưu tệp đúng thư mục quy định.'
            ],
            remember: 'Kết hợp sao chép phần lặp lại, chèn ảnh kèm ghi nguồn và rà soát lỗi chính tả trước khi lưu tệp văn bản hoàn chỉnh.'
          },
          {
            id: 'th5-b8a',
            title: 'Bài 8A: Làm quen với phần mềm đồ họa',
            points: [
              'Giao diện Paint gồm: Dải lệnh chứa Hộp công cụ (Clipboard: Copy/Paste; Image: Select, Crop, Resize, Rotate; Tools: Pencil, Fill with color, Text, Eraser; Brushes; Shapes: Line, Oval, Rectangle...), Hộp màu và Trang vẽ.',
              'Phân biệt hộp màu: Color 1 quy định màu nét vẽ/viền và màu tô chính (nháy chuột trái); Color 2 quy định màu nền của trang vẽ và màu của cục tẩy Eraser (nháy chuột phải).',
              'Các kĩ thuật hữu ích khi vẽ ghép hình: dùng Select kèm tùy chọn Transparent selection để loại bỏ phần nền trắng khi kéo ghép hình; dùng Resize để đổi kích thước, Rotate -> Flip horizontal để lật ngược hình theo chiều ngang.'
            ],
            remember: 'Paint dùng Color 1 làm màu vẽ chính, Color 2 làm màu nền/tẩy; bật Transparent selection khi ghép hình để không che mất nền.'
          }
        ]
      },
      {
        id: 'th5-cd5-hk2',
        semester: 2,
        title: 'Chủ đề 5: Ứng dụng tin học (Bài 9A, 8B – 9B)',
        lessons: [
          {
            id: 'th5-b9a',
            title: 'Bài 9A: Sử dụng phần mềm đồ họa tạo sản phẩm số',
            points: [
              'Quy trình tạo sản phẩm số như thiệp chúc mừng sinh nhật, ngày 20-11 hay chúc mừng năm mới trên Paint: xác định chủ đề và bố cục -> vẽ khung thiệp bằng công cụ Rectangle kết hợp chọn độ dày nét Size -> vẽ thêm chi tiết trang trí (hình trái tim Heart, chùm bóng bay nhân bản bằng Copy/Paste và Transparent selection).',
              'Sử dụng công cụ viết chữ Text để gõ lời chúc lên thiệp và chỉnh sửa phông chữ, cỡ chữ, màu sắc ngay trong khung nhập chữ trước khi nháy chuột ra ngoài để cố định chữ.'
            ],
            remember: 'Phối hợp công cụ Shapes, Copy/Paste với Transparent selection và Text để thiết kế tấm thiệp hoàn chỉnh trên Paint.'
          },
          {
            id: 'th5-b8b',
            title: 'Bài 8B: Làm sản phẩm thủ công theo video hướng dẫn',
            points: [
              'Tìm kiếm video hướng dẫn trên mạng (như youtube.com) bằng từ khóa ngắn gọn, cụ thể phù hợp lứa tuổi.',
              'Sử dụng thành thạo các nút điều khiển trình phát video để tự học hiệu quả: nút Phát / Tạm dừng (Pause) để dừng lại làm từng bước; kéo con trỏ trên Thanh tiến trình để tua lại các bước khó; phóng to Toàn màn hình để nhìn rõ thao tác tay; điều chỉnh Âm lượng.',
              'Thực hành gấp hạc giấy theo video và tìm hiểu nghệ thuật gấp giấy Origami truyền thống của Nhật Bản (chỉ gấp từ giấy vuông/chữ nhật mà không cắt hay dán).'
            ],
            remember: 'Tạm dừng (Pause) và tua lại trên thanh tiến trình giúp theo dõi chính xác từng bước gấp giấy Origami theo video.'
          },
          {
            id: 'th5-b9b',
            title: 'Bài 9B: Thực hành tạo đồ dùng gia đình theo video hướng dẫn',
            points: [
              'Tận dụng vật liệu tái chế dễ kiếm như hộp giấy, bìa các-tông, ống hút nhựa, cốc giấy, chai nhựa kết hợp kéo, keo/băng dính để làm đồ dùng hữu ích như hộp đựng rác mini, hộp đựng bút, khung ảnh gia đình.',
              'Quy trình 3 bước làm sản phẩm thủ công theo video: (1) Tìm và mở đúng video hướng dẫn -> (2) Xem lướt tổng thể toàn bộ video để nắm vật liệu, dụng cụ cần chuẩn bị -> (3) Xem chi tiết từng đoạn, bấm tạm dừng hoặc tua lại khi cần để làm theo an toàn, khéo léo.'
            ],
            remember: 'Xem tổng thể video trước để chuẩn bị đủ vật liệu tái chế rồi bấm tạm dừng làm từng bước một cách an toàn.'
          }
        ]
      },
      {
        id: 'th5-cd6',
        semester: 2,
        title: 'Chủ đề 6: Giải quyết vấn đề với sự trợ giúp của máy tính — Lập trình Scratch (Bài 10 – 16)',
        lessons: [
          {
            id: 'th5-b10',
            title: 'Bài 10: Cấu trúc tuần tự',
            points: [
              'Cấu trúc tuần tự là cấu trúc lập trình trong đó các câu lệnh được máy tính thực hiện lần lượt từng bước từ trên xuống dưới theo đúng thứ tự đã ghép.',
              'Thực hành viết chương trình "Xin chào!" điều khiển nhân vật chào hỏi, đổi trang phục và di chuyển theo trình tự xác định.',
              'Sử dụng khối lệnh "trang phục kế tiếp" trong nhóm Hiển thị để chuyển đổi liên tiếp các hình dáng của nhân vật, tạo hiệu ứng bước đi hoặc vẫy tay sinh động.'
            ],
            remember: 'Ở cấu trúc tuần tự, lệnh đặt phía trên thực hiện trước, lệnh đặt phía dưới thực hiện sau.'
          },
          {
            id: 'th5-b11',
            title: 'Bài 11: Cấu trúc lặp',
            points: [
              'Cấu trúc lặp dùng để thực hiện lặp đi lặp lại một công việc hoặc một nhóm lệnh nhiều lần giúp chương trình ngắn gọn và rõ ràng hơn.',
              'Nhóm lệnh Điều khiển (Control) trong Scratch cung cấp 3 loại khối lặp: "lặp lại N lần" (lặp với số lần biết trước), "liên tục" (lặp mãi không dừng trừ khi bấm nút dừng đỏ hoặc thoát) và "lặp lại cho đến khi <điều kiện>" (kiểm tra điều kiện đúng để dừng vòng lặp).'
            ],
            remember: 'Ghi nhớ 3 khối lệnh lặp trong nhóm Điều khiển: lặp lại N lần, liên tục, và lặp lại cho đến khi <điều kiện>.'
          },
          {
            id: 'th5-b12',
            title: 'Bài 12: Thực hành sử dụng lệnh lặp',
            points: [
              'Xây dựng dự án "Vẹt bay": xóa nhân vật Mèo, thêm nhân vật Vẹt (Parrot) có 2 trang phục vỗ cánh.',
              'Ghép lệnh "đặt kiểu xoay trái - phải" cùng lệnh "bật lại nếu chạm cạnh" để chú vẹt khi bay chạm mép sân khấu sẽ quay đầu bay ngược lại tự nhiên mà không bị lộn ngược.',
              'Vận dụng kết hợp các khối "di chuyển 10 bước", "trang phục kế tiếp", "đợi ... giây" đặt vào 3 dạng vòng lặp (trong đó có vòng lặp điều khiển bằng cảm biến "chuột được nhấn?").'
            ],
            remember: 'Đặt kiểu xoay trái - phải kèm "bật lại nếu chạm cạnh" và thay đổi trang phục trong vòng lặp giúp nhân vật bay tự nhiên.'
          },
          {
            id: 'th5-b13',
            title: 'Bài 13: Cấu trúc rẽ nhánh',
            points: [
              'Cấu trúc rẽ nhánh giúp chương trình kiểm tra một điều kiện (Đúng hoặc Sai) để quyết định việc cần thực hiện tiếp theo.',
              'Cấu trúc rẽ nhánh dạng thiếu: "nếu <điều kiện> thì <việc thực hiện>" (chỉ thực hiện việc khi điều kiện đúng; nếu sai thì bỏ qua).',
              'Cấu trúc rẽ nhánh dạng đủ: "nếu <điều kiện> thì <việc 1> nếu không thì <việc 2>" (chọn thực hiện việc 1 khi điều kiện đúng, thực hiện việc 2 khi điều kiện sai).',
              'Thực hành dự án "Mèo đổi màu": dùng cảm biến "đang chạm con trỏ chuột?" kết hợp "thay đổi hiệu ứng màu một lượng" (khi chạm chuột) và "bỏ các hiệu ứng đồ họa" (khi không chạm).'
            ],
            remember: 'Phân biệt rẽ nhánh dạng thiếu (nếu... thì...) và dạng đủ (nếu... thì... nếu không thì...).'
          },
          {
            id: 'th5-b14',
            title: 'Bài 14: Sử dụng biến trong chương trình',
            points: [
              'Biến là một vùng nhớ được đặt tên dùng để lưu trữ giá trị dữ liệu có thể thay đổi trong quá trình chạy chương trình (ví dụ Điểm số, Tên người chơi, Số bước).',
              'Biến có sẵn "trả lời" (nhóm Cảm biến) tự động lưu nội dung mà người dùng nhập vào từ bàn phím khi chạy khối lệnh "hỏi ... và đợi".',
              'Tạo biến tự đặt trong nhóm Các biến số -> chọn Tạo một biến (tích hộp kiểm bên cạnh tên biến để hiển thị giá trị biến lên sân khấu); dùng lệnh "đặt [biến] thành ..." để gán giá trị ban đầu và "thay đổi [biến] một lượng ..." để tăng/giảm giá trị biến.',
              'Có thể dùng phép toán "kết hợp ... ..." để nối câu chữ cố định với giá trị lưu trong biến (ví dụ chào kèm tên người chơi).'
            ],
            remember: 'Biến lưu trữ giá trị thay đổi; biến "trả lời" lưu dữ liệu từ lệnh hỏi, còn biến tự tạo quản lí qua nhóm Các biến số.'
          },
          {
            id: 'th5-b15',
            title: 'Bài 15: Sử dụng biểu thức trong chương trình',
            points: [
              'Nhóm "Các phép toán" (màu xanh lá) cung cấp các biểu thức số học (+, -, *, /), biểu thức so sánh (<, =, >) dùng làm điều kiện rẽ nhánh/lặp, phép logic (và, hoặc, không phải), "lấy ngẫu nhiên từ ... đến ..." và "chia lấy dư".',
              'Scratch không dùng dấu ngoặc đơn: khi ghép lồng nhiều khối phép toán vào nhau, máy tính thực hiện tính toán theo thứ tự từ khối nằm sâu ở bên trong ra ngoài.',
              'Ví dụ tính chu vi hình chữ nhật ((a + b) * 2): ghép khối "a + b" đặt vào vế trái của khối "... * 2" để cộng trước rồi mới nhân đôi.'
            ],
            remember: 'Biểu thức lồng nhau trong Scratch luôn thực hiện khối nằm bên trong trước, khối bên ngoài sau.'
          },
          {
            id: 'th5-b16',
            title: 'Bài 16: Từ kịch bản đến chương trình',
            points: [
              'Lập kịch bản cho chương trình cần trả lời rõ 3 câu hỏi: Chương trình có những nhân vật nào? Bối cảnh sân khấu như thế nào? Hoạt động và sự tương tác giữa các nhân vật ra sao?',
              'Thực hành tạo trò chơi "Mèo bắt bóng" với hai nhân vật Cat và Beachball: quả bóng liên tục "lướt trong 1 giây tới vị trí ngẫu nhiên"; nhân vật mèo đầu tiên "đặt Điểm thành 0", sau đó "liên tục" "đi tới con trỏ chuột" và "nếu đang chạm Beachball? thì thay đổi Điểm một lượng 1".',
              'Sau khi ghép xong khối lệnh, luôn chạy thử nhiều lần để kiểm tra xem chương trình hoạt động đúng kịch bản chưa và kịp thời gỡ lỗi (Debug) nếu có sai sót.'
            ],
            remember: 'Lập kịch bản rõ Nhân vật – Bối cảnh – Hoạt động trước khi ghép khối lệnh và luôn chạy thử để kiểm tra, gỡ lỗi.'
          }
        ]
      }
    ]
  },
  congnghe: {
    bookTitle: 'Công nghệ 5 — Kết nối tri thức với cuộc sống',
    summary: 'Toàn bộ kiến thức 2 phần (9 bài học) từ vai trò công nghệ, nhà sáng chế, quy trình thiết kế sản phẩm, sử dụng điện thoại - tủ lạnh an toàn đến lắp ráp mô hình xe điện pin, máy phát điện gió và điện mặt trời.',
    quickTips: [
      { label: '4 nhà sáng chế tiêu biểu', detail: 'James Watt (động cơ hơi nước, 1784) · A. G. Bell (điện thoại, 1876) · Thomas Edison (bóng đèn sợi đốt, 1879) · Karl Benz (ô tô, 1886). ENIAC (1943–1946).' },
      { label: '4 bước thiết kế sản phẩm', detail: '1. Hình thành ý tưởng → 2. Vẽ phác thảo và chọn vật liệu, dụng cụ → 3. Làm sản phẩm mẫu → 4. Đánh giá và hoàn thiện.' },
      { label: '5 số điện thoại khẩn cấp', detail: '111 (Bảo vệ trẻ em) · 112 (Tìm kiếm cứu nạn) · 113 (Công an) · 114 (Cứu hỏa) · 115 (Cấp cứu y tế).' },
      { label: 'Sử dụng tủ lạnh đúng cách', detail: 'Ngăn mát 1 – 7°C (3–5 ngày); ngăn đông dưới 0°C (vài tuần–tháng). Để đồ nóng nguội hẳn, bọc kín, không nhồi kín tủ.' },
      { label: 'Xe điện pin & Cực điện', detail: 'Dây đỏ cực dương (+), dây đen cực âm (-). Luôn mở (ngắt) công tắc trước khi lắp 2 pin AA 1,5V; đảo cực pin làm đổi chiều quay.' },
      { label: 'Điện gió & Điện mặt trời', detail: 'Đấu đèn LED: dây đỏ → chân dài (+), dây đen → chân ngắn (-). Gió càng mạnh hoặc nắng càng gắt đèn LED càng sáng rõ.' }
    ],
    topics: [
      {
        id: 'cn5-p1',
        semester: 1,
        title: 'Phần 1: Công nghệ và đời sống (Bài 1 – 6)',
        lessons: [
          {
            id: 'cn5-b1',
            title: 'Bài 1: Vai trò của công nghệ',
            points: [
              '3 vai trò tích cực nổi bật của công nghệ: mang lại sự tiện nghi đáp ứng nhu cầu ăn ở, đi lại, học tập, giải trí; tăng năng suất và giải phóng sức lao động nặng nhọc; góp phần giải quyết vấn đề môi trường (xe điện, máy lọc không khí, thiết bị xử lí rác, sản phẩm thân thiện môi trường) và bảo vệ sức khỏe.',
              '4 mặt trái cần nhận biết và phòng tránh: nước thải và chất thải công nghiệp chưa qua xử lí (như trong quy trình làm giấy) gây ô nhiễm môi trường; lệ thuộc thiết bị công nghệ làm giảm tư duy và sáng tạo; hạn chế giao tiếp trực tiếp giữa người với người; gây hại mắt/cột sống và nguy cơ mất an toàn thông tin cá nhân.'
            ],
            remember: 'Sử dụng công nghệ thông minh, điều độ để phát huy tiện ích và hạn chế các mặt trái về sức khỏe, môi trường, giao tiếp.'
          },
          {
            id: 'cn5-b2',
            title: 'Bài 2: Nhà sáng chế',
            points: [
              'Nhà sáng chế là người tạo ra sản phẩm công nghệ mới hoặc cải tiến sản phẩm hiện có giúp cuộc sống văn minh, tiện lợi hơn.',
              '4 nhà sáng chế tiêu biểu: James Watt (hoàn thiện động cơ hơi nước, 1784); Alexander Graham Bell (sáng chế điện thoại, 1876); Thomas Edison (phát minh bóng đèn sợi đốt, 1879); Karl Benz (chế tạo ô tô chạy động cơ xăng đầu tiên, 1886). Giai đoạn 1943–1946 còn có máy tính điện tử đa năng ENIAC (thực hiện 5.000 phép cộng/giây).',
              'Các đức tính đáng quý của nhà sáng chế: tò mò khoa học, chịu khó quan sát, kiên trì bền bỉ, không ngại thất bại, đam mê, chăm chỉ và sáng tạo (ngược lại với sự nóng vội, dễ bỏ cuộc).'
            ],
            remember: 'Nhớ 4 nhà sáng chế tiêu biểu (Watt, Bell, Edison, Benz) cùng đức tính kiên trì, quan sát và không ngại thất bại.'
          },
          {
            id: 'cn5-b3',
            title: 'Bài 3: Tìm hiểu thiết kế',
            points: [
              'Vòng đời của một sản phẩm công nghệ thường trải qua 4 hoạt động chính: Thiết kế -> Sản xuất -> Vận hành/sử dụng -> Bảo dưỡng, sửa chữa; trong đó Thiết kế là khâu đầu tiên mang tính sáng tạo giải pháp.',
              '4 công việc chính khi thiết kế một sản phẩm: (1) Hình thành ý tưởng về sản phẩm -> (2) Vẽ phác thảo sản phẩm và lựa chọn vật liệu, dụng cụ phù hợp -> (3) Làm sản phẩm mẫu -> (4) Đánh giá và hoàn thiện sản phẩm.'
            ],
            remember: 'Thiết kế là bước khởi đầu tạo ra sản phẩm gồm 4 công việc: Ý tưởng -> Phác thảo & chọn vật liệu -> Làm mẫu -> Đánh giá hoàn thiện.'
          },
          {
            id: 'cn5-b4',
            title: 'Bài 4: Thiết kế sản phẩm',
            points: [
              'Thực hành vận dụng đúng 4 bước thiết kế để tạo chiếc đồng hồ đồ chơi: chọn loại đồng hồ để hình thành ý tưởng; vẽ bản phác thảo ghi rõ tên sản phẩm, yêu cầu (đúng hình dạng, chắc chắn, thẩm mĩ), vật liệu (giấy bìa màu), dụng cụ (kéo, hồ dán, màu vẽ) và các bộ phận (mặt số, quai đeo, núm vặn, bộ kim giờ-phút).',
              'Làm sản phẩm mẫu đồng hồ đeo tay gồm 4 công đoạn: cắt các bộ phận -> vẽ số và vạch chia -> trang trí lắp kim, núm vặn lên mặt đồng hồ -> gắn mặt đồng hồ vào dây đeo.',
              'Đánh giá sản phẩm bằng Phiếu đánh giá theo 3 tiêu chí đã đặt ra (hình dạng, độ chắc chắn, tính thẩm mĩ) để điều chỉnh hoàn thiện đẹp hơn.'
            ],
            remember: 'Bản phác thảo cần ghi rõ bộ phận, yêu cầu, vật liệu, dụng cụ để làm sản phẩm mẫu đúng chuẩn và dễ đánh giá.'
          },
          {
            id: 'cn5-b5',
            title: 'Bài 5: Sử dụng điện thoại',
            points: [
              'Điện thoại cố định gồm ống nghe nói và bàn phím gắn dây cố định; điện thoại di động có loa, micro, màn hình cảm ứng, camera, cổng sạc, đèn pin... giúp liên lạc mọi lúc mọi nơi.',
              'Nhận biết 9 biểu tượng quen thuộc trên màn hình: pin yếu, chế độ máy bay, gọi điện, đang sạc pin, máy ảnh, danh bạ, kết nối Wi-Fi, cột sóng di động và kết thúc cuộc gọi.',
              '4 bước thực hiện cuộc gọi và 5 số khẩn cấp Việt Nam: 111 (Tổng đài bảo vệ trẻ em), 112 (Tìm kiếm cứu nạn), 113 (Công an), 114 (Cứu hỏa), 115 (Cấp cứu y tế).',
              '4 lưu ý an toàn và 4 quy tắc giao tiếp: tuyệt đối không sử dụng điện thoại khi đang cắm sạc, không nghe gọi ở trạm xăng hoặc nơi trời sấm sét, bảo mật số/tin nhắn; không cung cấp địa chỉ nhà, thông tin riêng tư hay nói với người lạ rằng em đang ở nhà một mình (cần lịch sự từ chối, kết thúc cuộc gọi và báo người lớn); khi nghe gọi cần chào hỏi, xưng danh lịch sự và nói năng nhỏ nhẹ, rõ ràng.'
            ],
            remember: 'Thuộc 5 số khẩn cấp (111–115), không dùng điện thoại khi đang sạc pin và luôn giao tiếp lịch sự qua điện thoại.'
          },
          {
            id: 'cn5-b6',
            title: 'Bài 6: Sử dụng tủ lạnh',
            points: [
              'Tủ lạnh dùng nhiệt độ thấp để làm chậm sự sinh sôi của vi khuẩn và sự biến chất, giúp bảo quản thực phẩm tươi ngon lâu hơn.',
              '2 khoang chính: Khoang làm lạnh (ngăn mát, nhiệt độ 1–7°C) bảo quản rau củ, sữa, đồ ăn chín, thịt cá dùng trong 3–5 ngày; Khoang cấp đông (ngăn đá, dưới 0°C) trữ đông thịt cá, kem dài ngày từ vài tuần đến vài tháng.',
              '4 lưu ý dùng tủ lạnh đúng cách, tiết kiệm điện: để thức ăn nóng nguội hẳn rồi mới cất; bọc kín thực phẩm bằng màng bọc hoặc hộp có nắp để tránh lẫn mùi; sắp xếp gọn gàng không nhồi quá kín để khí lạnh lưu thông; mở cửa nhanh và đóng kín ngay.',
              '4 dấu hiệu bất thường cần báo người lớn: tủ kêu to bất thường, có mùi hôi khó chịu, đóng tuyết quá dày, bị chảy nước ra sàn. Vệ sinh tủ định kì và khử mùi bằng chanh tươi, vỏ cam quýt hoặc bã cà phê.'
            ],
            remember: 'Ngăn mát 1–7°C, ngăn đông dưới 0°C; luôn bọc kín thực phẩm, để đồ nóng nguội hẳn và không nhồi chật tủ lạnh.'
          }
        ]
      },
      {
        id: 'cn5-p2',
        semester: 2,
        title: 'Phần 2: Thủ công kĩ thuật — Mô hình điện và năng lượng tái tạo (Bài 7 – 9)',
        lessons: [
          {
            id: 'cn5-b7',
            title: 'Bài 7: Lắp ráp mô hình xe điện chạy bằng pin',
            points: [
              '4 bộ phận chính của mô hình xe điện: Khung xe (lắp từ các tấm và thanh chữ L/U), Trục và 4 bánh xe, Động cơ điện (mô-tơ 3V) và hệ truyền động (bánh đai/puli, dây đai truyền), Nguồn điện (giá lắp 2 pin AA 1,5V kèm công tắc).',
              '4 bước lắp ráp: Chuẩn bị chi tiết và dụng cụ -> Lắp giá đỡ động cơ và trục bánh xe lên khung -> Lắp động cơ, hệ truyền động (dây đai truyền) và giá pin có công tắc -> Kiểm tra, chạy thử sản phẩm.',
              'Quy ước đấu nối và an toàn: dây màu đỏ nối cực dương (+), dây màu đen nối cực âm (-); luôn phải mở (ngắt) công tắc nguồn trước khi lắp pin vào giá; khi đảo chiều hai cực pin, động cơ sẽ quay theo chiều ngược lại (xe chạy lùi).',
              'Đánh giá xe điện chạy pin đạt 4 tiêu chí: lắp đúng bộ phận và chắc chắn, dây đai truyền không tuột, xe chuyển động thẳng đều và chạy ổn định khi bật công tắc.'
            ],
            remember: 'Dây đỏ cực dương (+), dây đen cực âm (-); luôn ngắt công tắc khi lắp pin và đảo cực pin sẽ làm đổi chiều quay của mô-tơ.'
          },
          {
            id: 'cn5-b8',
            title: 'Bài 8: Mô hình máy phát điện gió',
            points: [
              'Nguyên lí hoạt động: Gió thổi làm quay cánh quạt -> làm quay trục máy phát điện -> tạo ra dòng điện làm sáng đèn LED; đây là quá trình biến đổi năng lượng gió thành điện năng — nguồn năng lượng sạch, tái tạo, không gây khí thải.',
              '4 bộ phận chính của mô hình: Máy phát điện có cánh quạt, Khung giá đỡ vững chắc, Dây dẫn điện và Đèn LED (kèm bảng mạch/đầu nối).',
              '4 bước lắp ráp và đấu cực LED: Chuẩn bị -> Lắp khung giá đỡ -> Gắn máy phát điện và cánh quạt lên giá -> Đấu nối dây vào đèn LED theo đúng cực (dây đỏ nối chân dài [+], dây đen nối chân ngắn [-]).',
              'Khi đặt trước quạt gió để thử nghiệm: tốc độ gió càng mạnh thì cánh quạt quay càng nhanh và đèn LED phát sáng càng rõ.'
            ],
            remember: 'Máy phát điện gió biến năng lượng gió thành điện năng; nối dây đỏ vào chân dài (+) và dây đen vào chân ngắn (-) của đèn LED.'
          },
          {
            id: 'cn5-b9',
            title: 'Bài 9: Mô hình điện mặt trời',
            points: [
              'Tấm pin mặt trời hoạt động dựa trên nguyên lí biến đổi trực tiếp năng lượng ánh sáng mặt trời (quang năng) thành điện năng.',
              'Ưu điểm và hạn chế: năng lượng mặt trời sạch và vô tận nhưng chi phí đầu tư ban đầu và pin lưu trữ còn cao; đặc biệt các tấm pin hết hạn sử dụng chứa chất độc hại cần thu gom và xử lí đúng quy định bảo vệ môi trường.',
              '4 bộ phận chính của mô hình: Tấm pin mặt trời, Khung giá đỡ (gồm 4 thanh chữ U dài, 1 thanh U ngắn, 4 thanh L dài), Dây dẫn điện và Đèn LED.',
              'Đấu nối đúng cực đèn LED (dây đỏ nối chân dài [+], dây đen nối chân ngắn [-]) và đặt tấm pin hướng thẳng về phía ánh sáng mặt trời/đèn chiếu không bị che bóng: ánh sáng càng mạnh đèn LED sáng càng rõ.'
            ],
            remember: 'Pin mặt trời chuyển quang năng thành điện năng; đấu dây đỏ với chân dài LED và thu gom xử lí pin hỏng đúng quy định.'
          }
        ]
      }
    ]
  }
};
