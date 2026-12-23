import type { Subject, SubjectKnowledge } from '../types/curriculum';

export const knowledgeGrade3: Record<Subject, SubjectKnowledge> = {
  tinhoc: {
    bookTitle: 'Tin học 3 — Kết nối tri thức với cuộc sống',
    summary: 'Toàn bộ kiến thức 6 chủ đề (16 bài học) từ thông tin, xử lí thông tin, máy tính, Internet, tổ chức cây thư mục, an toàn thông tin đến trình chiếu PowerPoint, khám phá tự nhiên và giải quyết vấn đề từng bước.',
    quickTips: [
      { label: 'Tư thế & thời gian', detail: 'Lưng thẳng, vai thả lỏng, mắt ngang tầm cách màn hình 50 – 80 cm; nghỉ giải lao 5 – 10 phút sau mỗi 30 phút dùng máy.' },
      { label: '5 thao tác chuột', detail: 'Di chuyển, Nháy chuột (trái 1 lần chọn), Nháy đúp (trái 2 lần mở), Nháy nút phải (bảng chọn), Kéo thả (di chuyển đối tượng).' },
      { label: 'Phím có gờ định vị', detail: 'Hai phím F và J trên hàng phím cơ sở (đặt 2 ngón trỏ). Phím dài nhất trên bàn phím là phím cách (Spacebar).' },
      { label: 'Cây thư mục', detail: 'Ổ đĩa (thư mục gốc C:, D:, E:) → Thư mục (biểu tượng kẹp giấy vàng) → Thư mục con → Tệp (.docx, .pptx, .jpg...).' },
      { label: 'PowerPoint cơ bản', detail: 'Home → New Slide thêm trang; Insert → Picture chèn ảnh; F5 trình chiếu toàn màn hình; Esc thoát; File → Save lưu bài.' },
      { label: 'Basic Mouse Skills', detail: '5 mức luyện chuột (mỗi mức 10 lượt). Phím tắt: N chuyển mức tiếp theo, F2 luyện lại từ đầu, Q thoát phần mềm.' },
      { label: 'Cấu trúc điều kiện', detail: 'Dùng mẫu câu "Nếu <điều kiện xảy ra> thì <thực hiện việc>". Chia việc lớn thành việc nhỏ để thực hiện từng bước.' }
    ],
    topics: [
      {
        id: 'th3-cd1',
        semester: 1,
        title: 'Chủ đề 1: Máy tính và em (Bài 1 – 5)',
        lessons: [
          {
            id: 'th3-b1',
            title: 'Bài 1: Thông tin và quyết định',
            points: [
              'Thông tin là những điều em biết được từ xung quanh; con người thu nhận thông tin qua các giác quan (thị giác, thính giác, xúc giác, khứu giác, vị giác).',
              'Ba dạng thông tin thường gặp trong đời sống: dạng chữ (văn bản, bảng biển), dạng hình ảnh (biển báo, tranh ảnh, đèn tín hiệu) và dạng âm thanh (tiếng trống trường, còi xe, lời giảng).',
              'Từ thông tin thu nhận được, sau khi suy nghĩ, con người đưa ra quyết định hành động phù hợp (ví dụ: nghe tiếng trống trường thì vào lớp, nghe tiếng còi xe cứu hỏa phía sau thì đi sát vào lề đường phải để nhường đường, thấy đèn đỏ thì dừng lại, nghe dự báo mưa thì mang áo mưa).'
            ],
            remember: 'Thông tin gồm 3 dạng chính (chữ, hình ảnh, âm thanh); thu nhận thông tin đúng giúp con người đưa ra quyết định an toàn và hợp lí.'
          },
          {
            id: 'th3-b2',
            title: 'Bài 2: Xử lí thông tin',
            points: [
              'Quá trình xử lí thông tin của con người gồm 3 bước: Thu nhận thông tin (qua các giác quan) -> Xử lí thông tin (bộ não suy nghĩ) -> Đưa ra quyết định (hành động hoặc cảm xúc).',
              'Bộ não là nơi trực tiếp xử lí thông tin của con người; trong máy tính, bộ xử lí đóng vai trò như "bộ não" thực hiện việc xử lí dữ liệu.',
              'Không chỉ con người mà nhiều máy móc cũng tiếp nhận và xử lí thông tin để phục vụ con người: ti vi nhận tín hiệu bấm số hoặc giọng nói để chuyển kênh; quạt điện nhận lệnh từ điều khiển từ xa; bếp từ tăng công suất khi chạm nút "+"; điện thoại thông minh thu nhận thông tin hình ảnh để chụp ảnh.'
            ],
            remember: 'Sơ đồ xử lí thông tin: Thông tin thu nhận -> Bộ não / Bộ xử lí -> Quyết định (kết quả đầu ra).'
          },
          {
            id: 'th3-b3',
            title: 'Bài 3: Máy tính và em',
            points: [
              'Máy tính để bàn gồm 4 bộ phận cơ bản: Thân máy (chứa bộ xử lí), Màn hình (hiển thị kết quả làm việc), Bàn phím (nhập chữ, số, kí hiệu) và Chuột (điều khiển máy tính). Ngoài ra còn có thiết bị kèm theo như Loa (phát âm thanh).',
              'Máy tính xách tay (laptop) tích hợp vùng cảm ứng chuột ngay dưới bàn phím; máy tính bảng và điện thoại thông minh dùng màn hình cảm ứng vừa hiển thị thông tin, vừa thay thế chuột và bật bàn phím ảo để nhập dữ liệu.',
              'Quy tắc NÊN làm an toàn điện: hỏi ý kiến người lớn trước khi bật/tắt máy; báo ngay cho người lớn khi thấy dây cắm lỏng, bị hở hay có mùi khét; chỉ lau màn hình, bàn phím bằng khăn mềm khô hoặc chổi phủi bụi.',
              'Quy tắc KHÔNG NÊN làm: không tự ý cắm hoặc rút dây nguồn điện; không chạm tay ướt vào thiết bị hay dùng khăn ướt lau máy; không thọc vật sắc nhọn vào khe máy; không ăn uống gần máy tính và không vừa sạc vừa sử dụng điện thoại/máy tính bảng.'
            ],
            remember: '4 bộ phận cơ bản của máy tính để bàn là Thân máy, Màn hình, Bàn phím và Chuột; luôn giữ an toàn điện khi sử dụng.'
          },
          {
            id: 'th3-b4',
            title: 'Bài 4: Làm việc với máy tính',
            points: [
              'Tư thế ngồi đúng: lưng thẳng, vai thả lỏng tự nhiên, mắt nhìn ngang tầm và cách màn hình 50–80 cm, tay đặt ngang tầm bàn phím, chân chạm đất vững vàng. Nguồn sáng không chiếu thẳng vào mắt hoặc màn hình; nghỉ giải lao, nhìn ra xa sau mỗi 30 phút để phòng cận thị và cong vẹo cột sống.',
              'Cách cầm chuột: tay phải cầm chuột, ngón trỏ đặt lên nút trái, ngón giữa đặt lên nút phải, ngón cái và ngón áp út/út giữ hai bên thân chuột.',
              '5 thao tác sử dụng chuột: Di chuyển chuột; Nháy chuột (nhấn nút trái 1 lần để chọn); Nháy nút phải chuột (mở bảng chọn lệnh); Nháy đúp chuột (nhấn nhanh liên tiếp 2 lần nút trái để mở phần mềm/tệp); Kéo thả chuột (giữ nút trái rồi di chuyển để dời biểu tượng). Ngoài ra, con lăn (nút cuộn) ở giữa dùng để cuộn trang lên hoặc xuống.',
              'Khởi động và tắt máy tính đúng cách: Với máy tính để bàn, bật công tắc trên thân máy rồi bật công tắc màn hình (máy tính xách tay chỉ nhấn 1 nút nguồn). Khi tắt, đóng các phần mềm đang mở -> chọn Start -> Power -> Shut down (sau đó tắt công tắc màn hình với máy bàn); không bấm nút nguồn thân máy hoặc rút phích cắm khi máy đang chạy.'
            ],
            remember: 'Ngồi đúng tư thế (cách 50–80 cm, nghỉ sau 30 phút) và luôn tắt máy theo đúng trình tự Start -> Power -> Shut down.'
          },
          {
            id: 'th3-b5',
            title: 'Bài 5: Sử dụng bàn phím',
            points: [
              'Bàn phím gồm 4 khu vực, trong đó khu vực chính có 5 hàng phím từ trên xuống dưới: Hàng phím số, Hàng phím trên, Hàng phím cơ sở (A S D F G H J K L ; \'), Hàng phím dưới và Hàng chứa phím dấu cách (Spacebar — phím dài nhất).',
              'Hai phím có gờ nổi là F và J trên hàng phím cơ sở giúp xác định vị trí đặt hai ngón trỏ; đặt các ngón còn lại trên hàng cơ sở (tay trái: út-A, áp út-S, giữa-D, trỏ-F/G; tay phải: trỏ-J/H, giữa-K, áp út-L, út-;); hai ngón cái đặt nhẹ lên phím dấu cách và luôn đưa ngón về hàng cơ sở sau khi gõ phím ở hàng khác.',
              'Luyện gõ bàn phím bằng phần mềm Kiran’s Typing Tutor: nhập User Name -> chọn Typing Practice -> chọn bài học theo hàng phím trong mục Course: HomeKeys-Qwerty (hàng cơ sở), UpperKeys-Qwerty (hàng trên), LowerKeys-Qwerty (hàng dưới), NumericKeys-Qwerty (hàng số).',
              'Các chỉ số theo dõi bên phải màn hình Kiran’s Typing Tutor: Lesson Number (số thứ tự bài), Accuracy (độ chính xác %), Time Taken (thời gian gõ), Word per Minute (số từ/phút) và Key per Minute (số phím/phút).'
            ],
            remember: 'Đặt 2 ngón trỏ tại F và J, đưa ngón tay về hàng cơ sở sau mỗi lần gõ và luyện tập đúng phân công 10 ngón.'
          }
        ]
      },
      {
        id: 'th3-cd2',
        semester: 1,
        title: 'Chủ đề 2: Mạng máy tính và Internet (Bài 6)',
        lessons: [
          {
            id: 'th3-b6',
            title: 'Bài 6: Khám phá thông tin trên Internet',
            points: [
              'Internet giúp em xem tin tức thời sự, giải trí lành mạnh (xem phim hoạt hình, nghe nhạc thiếu nhi, xem bóng đá, tìm hiểu địa danh du lịch) và tìm kiếm những thông tin không có sẵn trong máy tính như dự báo thời tiết, hướng dẫn học tập.',
              'Internet là kho thông tin khổng lồ với nhiều dạng chữ, hình ảnh, âm thanh, video được cập nhật thường xuyên, tuy nhiên không phải thông tin nào trên mạng cũng chính xác hoặc phù hợp với lứa tuổi học sinh.',
              'Khi truy cập Internet, em phải xin phép và thực hiện dưới sự hướng dẫn của thầy cô hoặc bố mẹ; tuyệt đối tránh xa các nội dung bạo lực, dọa nạt hoặc trang web không lành mạnh.'
            ],
            remember: 'Internet rất phong phú và tiện ích nhưng cần người lớn hướng dẫn để chọn lọc thông tin đúng đắn, phù hợp lứa tuổi.'
          }
        ]
      },
      {
        id: 'th3-cd3',
        semester: 1,
        title: 'Chủ đề 3: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin (Bài 7)',
        lessons: [
          {
            id: 'th3-b7',
            title: 'Bài 7: Sắp xếp để dễ tìm',
            points: [
              'Sắp xếp là việc phân loại đồ vật hay thông tin vào từng nhóm sao cho các thành phần trong cùng một nhóm có chung một đặc điểm (ví dụ: tủ quần áo chia theo ngăn áo/quần/tất; góc học tập chia 3 ngăn: ngăn sách giáo khoa và vở viết, ngăn truyện/thơ, ngăn đồ dùng bút và thước; phân loại con vật sống dưới nước/trên cạn; phân loại rau-củ-quả).',
              'Một tập đồ vật có thể được sắp xếp theo nhiều cách khác nhau tùy vào quy tắc đặt ra, nhưng khi đã thống nhất quy tắc thì mọi thành viên đều dễ lấy và cất đúng chỗ.',
              'Sắp xếp hợp lí, gọn gàng giúp việc quản lí dễ dàng và tìm kiếm thông tin, đồ vật nhanh chóng hơn rất nhiều so với để lộn xộn.'
            ],
            remember: 'Phân loại và sắp xếp theo các nhóm có đặc điểm chung giúp quản lí khoa học và tìm kiếm nhanh chóng.'
          }
        ]
      },
      {
        id: 'th3-cd3-hk2',
        semester: 2,
        title: 'Chủ đề 3: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin (Bài 8 – 9)',
        lessons: [
          {
            id: 'th3-b8',
            title: 'Bài 8: Sơ đồ hình cây. Tổ chức thông tin trong máy tính',
            points: [
              'Sơ đồ hình cây bắt đầu từ một "gốc", rồi phân thành nhiều nhánh nhỏ và kết thúc ở các "lá", rất thích hợp để biểu diễn cách phân loại nhiều tầng (khác với sơ đồ vòng tròn khép kín).',
              'Thông tin trong máy tính được tổ chức theo cấu trúc cây gồm: Ổ đĩa (là thư mục gốc như C:, D:, E:) -> Thư mục (biểu tượng kẹp giấy màu vàng, có thể chứa tệp và thư mục con) -> Tệp (File — nơi trực tiếp lưu nội dung văn bản .docx, trình chiếu .pptx, bảng tính .xlsx, hình ảnh .jpg, văn bản .pdf...).',
              'Quy tắc đặt tên: các thư mục con nằm trong cùng một thư mục mẹ không được trùng tên nhau; hai tệp hoặc hai thư mục cùng tên có thể nằm trong các thư mục mẹ khác nhau.'
            ],
            remember: 'Sơ đồ hình cây trong máy tính đi từ Ổ đĩa -> Thư mục -> Thư mục con -> Tệp; cùng một thư mục mẹ không được trùng tên.'
          },
          {
            id: 'th3-b9',
            title: 'Bài 9: Thực hành với tệp và thư mục trong máy tính',
            points: [
              'Nháy đúp chuột vào biểu tượng This PC để mở cửa sổ quản lí tệp và thư mục: khung bên trái hiển thị cây thư mục để chọn nhanh đường dẫn, khung bên phải hiển thị các thư mục con và tệp bên trong thư mục đang mở.',
              'Tạo thư mục mới: mở ổ đĩa hoặc thư mục mẹ -> vào dải lệnh Home -> chọn New folder -> gõ tên thư mục -> nhấn Enter.',
              'Đổi tên thư mục: chọn thư mục cần đổi tên -> vào Home -> chọn Rename -> gõ tên mới -> nhấn Enter.',
              'Xóa thư mục: chọn thư mục -> vào Home -> chọn Delete (hoặc nhấn phím Delete trên bàn phím). Luôn cân nhắc kĩ trước khi xóa để tránh làm mất dữ liệu quan trọng hoặc xóa nhầm thông tin của người khác.'
            ],
            remember: 'Thao tác cơ bản trong This PC: New folder (tạo mới), Rename (đổi tên), Delete (xóa); luôn kiểm tra kĩ trước khi xóa.'
          }
        ]
      },
      {
        id: 'th3-cd4',
        semester: 2,
        title: 'Chủ đề 4: Đạo đức, pháp luật và văn hóa trong môi trường số (Bài 10)',
        lessons: [
          {
            id: 'th3-b10',
            title: 'Bài 10: Bảo vệ thông tin khi dùng máy tính',
            points: [
              'Trong máy tính thường lưu giữ nhiều thông tin cá nhân và gia đình như họ tên, ngày sinh, địa chỉ nhà, số điện thoại, mật khẩu, tài khoản ngân hàng, giọng nói, ảnh chụp, video; các thông tin này có thể trao đổi qua USB, thẻ nhớ hoặc Internet.',
              'Nếu thông tin cá nhân bị lộ, kẻ xấu có thể lợi dụng để đe dọa, bắt nạt, mạo danh, lừa đảo hoặc tống tiền em và gia đình.',
              'Quy tắc bảo vệ thông tin: không chia sẻ họ tên, địa chỉ, số điện thoại, hình ảnh gia đình cho người lạ; không gửi hay mở tệp nhận từ người không quen biết; đặt mật khẩu bảo vệ máy tính/tài khoản và giữ bí mật mật khẩu.'
            ],
            remember: 'Giữ bí mật thông tin cá nhân, mật khẩu và tuyệt đối không gửi hay mở tệp từ người lạ.'
          }
        ]
      },
      {
        id: 'th3-cd5',
        semester: 2,
        title: 'Chủ đề 5: Ứng dụng tin học (Bài 11 – 13)',
        lessons: [
          {
            id: 'th3-b11',
            title: 'Bài 11: Bài trình chiếu của em',
            points: [
              'Phần mềm PowerPoint (biểu tượng chữ P màu cam) có giao diện gồm dải lệnh, khung các trang chiếu thu nhỏ (bên trái), vùng soạn thảo (ở giữa) và khung văn bản (nhập tiêu đề, nội dung, tên người trình bày).',
              'Các thao tác tạo bài trình chiếu: chọn Home -> New Slide để thêm trang chiếu mới; chọn Insert -> Picture (Pictures) để chèn hình ảnh vào trang chiếu; dùng phím Backspace để xóa sửa kí tự gõ nhầm và nhóm Font trong thẻ Home để đổi phông chữ, cỡ chữ, màu chữ cho rõ đẹp.',
              'Chỉnh sửa kích thước và vị trí ảnh: nháy chuột vào ảnh để hiện 8 nút tròn nhỏ xung quanh, kéo ở các nút góc để phóng to/thu nhỏ ảnh mà không bị méo hình; đưa con trỏ vào ảnh khi xuất hiện mũi tên 4 chiều rồi kéo thả để di chuyển vị trí.',
              'Nhấn phím F5 hoặc biểu tượng Slide show để trình chiếu toàn màn hình (dùng phím mũi tên trái/phải để chuyển trang, nhấn Esc để thoát); chọn File -> Save để lưu bài trình chiếu (.pptx).'
            ],
            remember: 'Home -> New Slide (thêm trang), Insert -> Picture (chèn ảnh), kéo nút góc để đổi cỡ ảnh, F5 trình chiếu và Esc để thoát.'
          },
          {
            id: 'th3-b12',
            title: 'Bài 12: Tìm hiểu về thế giới tự nhiên',
            points: [
              'Phần mềm Kids Games Learning Science cung cấp các bài học và trò chơi giúp khám phá khoa học tự nhiên sinh động qua hình ảnh, âm thanh và tương tác trực tiếp.',
              'Mục Hệ Mặt Trời (Solar System): thực hành lắp ghép tên lửa phóng vào không gian và tìm hiểu 8 hành tinh quay quanh Mặt Trời (Thủy tinh, Kim tinh, Trái Đất, Hỏa tinh, Mộc tinh, Thổ tinh, Thiên Vương tinh, Hải Vương tinh); trong đó Kim tinh (Sao Kim) là hành tinh sáng nhất và nóng nhất.',
              'Mục Vòng đời động vật (Life Cycle): tìm hiểu vòng đời sinh trưởng của bướm qua 4 giai đoạn: Trứng (Eggs) -> Sâu bướm (Caterpillar) -> Nhộng (Pupa) -> Bướm trưởng thành (Butterfly), cùng vòng đời của gà, cá, rùa, bọ rùa và ếch.'
            ],
            remember: 'Trong Hệ Mặt Trời, Sao Kim sáng và nóng nhất; vòng đời của bướm gồm 4 giai đoạn: Trứng -> Sâu bướm -> Nhộng -> Bướm.'
          },
          {
            id: 'th3-b13',
            title: 'Bài 13: Luyện tập sử dụng chuột',
            points: [
              'Phần mềm Basic Mouse Skills giúp luyện tập thành thạo cả 5 thao tác chuột thông qua 5 mức độ (mỗi mức gồm 10 lượt thực hành): Mức 1 Di chuyển chuột; Mức 2 Nháy chuột; Mức 3 Nháy đúp chuột; Mức 4 Nháy nút phải chuột; Mức 5 Kéo thả biểu tượng vào ô cửa sổ nhỏ.',
              'Khi hoàn thành đủ 10 điểm ở một mức (Stage), phần mềm tự động chuyển sang mức tiếp theo; cuối bài hiện bảng tổng kết điểm (Overall Score) với lựa chọn Try Again (chơi lại) hoặc Quit (thoát).',
              'Các phím tắt điều khiển nhanh trong phần mềm: nhấn phím N để chuyển sang mức tiếp theo, nhấn phím F2 để bắt đầu luyện lại từ đầu, nhấn phím Q để thoát.',
              'Ôn thêm thao tác cuộn chuột (nút cuộn ở giữa): lăn nút cuộn về phía trước để chuyển sang trang sau (cuộn xuống), lăn về phía sau để trở về trang trước (cuộn lên).'
            ],
            remember: 'Basic Mouse Skills có 5 mức luyện tập; nhớ 3 phím tắt N (mức tiếp theo), F2 (luyện lại), Q (thoát).'
          }
        ]
      },
      {
        id: 'th3-cd6',
        semester: 2,
        title: 'Chủ đề 6: Giải quyết vấn đề với sự trợ giúp của máy tính (Bài 14 – 16)',
        lessons: [
          {
            id: 'th3-b14',
            title: 'Bài 14: Em thực hiện công việc như thế nào?',
            points: [
              'Mọi công việc trong đời sống (chuẩn bị buổi sáng, vẽ ngôi nhà, vẽ máy bay, bơm mực bút máy, hay chỉ đường cho rô-bốt bằng các bước Tiến 1 ô / Quay trái / Quay phải) đều được thực hiện từng bước theo một thứ tự nhất định.',
              'Có thể chia một công việc lớn thành nhiều việc nhỏ hơn (ví dụ việc Đánh răng gồm 5 bước, trong đó bước Chải răng lại chia thành chải hàm trái, hàm phải, răng cửa) để dễ hiểu, dễ thực hiện, dễ kiểm tra lỗi hoặc phân công nhiều người cùng làm (như trực nhật lớp).',
              'Nếu đảo lộn thứ tự các bước bắt buộc (như chưa nhúng ngòi bút đã vặn ruột gà hay đi giày trước khi đi tất), công việc sẽ không đạt kết quả đúng.'
            ],
            remember: 'Chia việc lớn thành các việc nhỏ và thực hiện đúng thứ tự từng bước giúp hoàn thành công việc dễ dàng, chính xác.'
          },
          {
            id: 'th3-b15',
            title: 'Bài 15: Công việc được thực hiện theo điều kiện',
            points: [
              'Trong thực tế, nhiều công việc có được thực hiện hay không phụ thuộc vào một điều kiện cụ thể (ví dụ: trời mưa mới mặc áo mưa, đèn giao thông chuyển xanh mới sang đường, gặp cô giáo thì lễ phép chào, khi sốt thì cặp nhiệt độ hoặc gặp khẩn cấp gọi số 111–115).',
              'Cách diễn đạt ngắn gọn, rõ ràng một công việc thực hiện theo điều kiện là dùng mẫu câu: "Nếu <điều kiện xảy ra> thì <thực hiện việc>".',
              'Cấu trúc điều kiện giúp con người phản ứng an toàn trước tình huống và là cơ sở để máy tính đưa ra các hành động khác nhau.'
            ],
            remember: 'Diễn đạt việc làm theo điều kiện bằng mẫu câu chuẩn: "Nếu <điều kiện xảy ra> thì <thực hiện việc>".'
          },
          {
            id: 'th3-b16',
            title: 'Bài 16: Công việc của em và sự trợ giúp của máy tính',
            points: [
              'Trước khi bắt đầu giải quyết bất kì công việc nào, cần xác định rõ hai yếu tố: những gì đã có (dữ liệu ban đầu) và kết quả cần đạt được.',
              'Khi thực hiện một dự án học tập (như tạo bài trình chiếu 6 trang về dự án trồng hoa gồm 4 việc nhỏ: Lên ý tưởng -> Chuẩn bị nội dung và ảnh -> Tạo bài trình chiếu -> Hoàn thiện sản phẩm), ta cần xác định rõ việc nhỏ nào làm thủ công và việc nhỏ nào cần sự trợ giúp của máy tính.',
              'Máy tính hỗ trợ đắc lực trong việc tìm thông tin, chỉnh sửa ảnh, soạn văn bản, trình chiếu đẹp mắt nhưng không thể tự làm thay toàn bộ tư duy sáng tạo của con người.'
            ],
            remember: 'Luôn xác định rõ "những gì đã có" và "kết quả cần đạt được", đồng thời phân chia phần việc nhờ máy tính hỗ trợ hợp lí.'
          }
        ]
      }
    ]
  },
  congnghe: {
    bookTitle: 'Công nghệ 3 — Kết nối tri thức với cuộc sống',
    summary: 'Toàn bộ kiến thức 2 phần (10 bài học) về đối tượng tự nhiên - sản phẩm công nghệ, sử dụng an toàn các thiết bị gia đình (đèn học, quạt, ra-đi-ô, ti vi) và thực hành thủ công làm thước kẻ, biển báo, xe đồ chơi.',
    quickTips: [
      { label: 'Đèn học (6 bộ phận)', detail: 'Đế, thân, bóng, chụp, công tắc, dây nguồn. Đặt đèn phía đối diện tay thuận (tay phải viết → đặt bên trái).' },
      { label: 'Quạt điện (8 bộ phận)', detail: 'Lồng, cánh, hộp động cơ, thân, đế, nút điều khiển, tuốc năng (chuyển hướng gió), dây nguồn. Không cánh: James Dyson (2009).' },
      { label: 'Ra-đi-ô vs Ti vi', detail: 'Ra-đi-ô (VOV): chỉ âm thanh, Volume chỉnh âm lượng, Tuning dò kênh AM/FM. Ti vi (VTV, 7/9/1970): cả hình & tiếng, P+/P- chuyển kênh.' },
      { label: 'An toàn & số khẩn cấp', detail: '3 biển tam giác cảnh báo điện, vật sắc nhọn, khí ga. Điều hòa 26–28°C. Cháy gọi 114, cấp cứu y tế gọi 115.' },
      { label: '3 nhóm biển báo GT', detail: 'Tròn viền đỏ nền trắng: Biển cấm · Tam giác đều viền đỏ nền vàng: Nguy hiểm · Vuông/chữ nhật xanh dương: Chỉ dẫn.' },
      { label: 'Thước kẻ & Xe đồ chơi 4Đ', detail: 'Thước kẻ giấy bìa 17×4 cm (vạch 0–15 cm). Xe pho-mếch 15×10 cm, trục 18 cm lồng ống hút 14 cm. Đồ chơi 4Đ: Đúng lúc, chỗ, cách, thời lượng.' }
    ],
    topics: [
      {
        id: 'cn3-p1',
        semester: 1,
        title: 'Phần 1: Công nghệ và đời sống (Bài 1 – 6)',
        lessons: [
          {
            id: 'cn3-b1',
            title: 'Bài 1: Tự nhiên và công nghệ',
            points: [
              'Đối tượng tự nhiên là những sự vật có sẵn trong tự nhiên như đất, đá, nước, không khí, cây cối (ví dụ: cây bàng), động vật...',
              'Sản phẩm công nghệ là những vật dụng do con người tạo ra nhằm phục vụ cuộc sống, học tập và lao động (đèn học, quạt điện, nồi cơm điện, ti vi, tủ lạnh, nón lá, bàn ghế...).',
              'Một sản phẩm công nghệ thường được chế tạo từ các vật liệu tự nhiên hoặc nhân tạo; em cần giữ gìn sạch sẽ, sử dụng đúng cách để sản phẩm bền đẹp.'
            ],
            remember: 'Đối tượng tự nhiên có sẵn trong tự nhiên; sản phẩm công nghệ do con người tạo ra để phục vụ đời sống.'
          },
          {
            id: 'cn3-b2',
            title: 'Bài 2: Sử dụng đèn học',
            points: [
              'Tác dụng của đèn học: cung cấp ánh sáng đầy đủ, ổn định cho góc học tập, giúp bảo vệ mắt và tránh cận thị.',
              '6 bộ phận chính của đèn học: bóng đèn, chụp đèn, thân đèn, đế đèn, công tắc (nút nhấn, nút xoay hoặc cảm ứng) và dây nguồn.',
              '4 bước sử dụng đúng: Đặt đèn ở vị trí phù hợp (phía đối diện tay thuận để tránh bóng tay che chữ) -> Bật công tắc -> Điều chỉnh độ cao, độ sáng, hướng chiếu sáng -> Tắt đèn khi không sử dụng.',
              'An toàn khi dùng đèn học: không đặt ở nơi ẩm ướt, không cầm dây điện giật phích cắm, không chạm tay vào bóng đèn đang sáng nóng, không chiếu thẳng ánh sáng vào mắt.'
            ],
            remember: 'Đặt đèn phía đối diện tay thuận; tắt đèn khi không dùng và tuyệt đối không chạm tay vào bóng đèn đang nóng.'
          },
          {
            id: 'cn3-b3',
            title: 'Bài 3: Sử dụng quạt điện',
            points: [
              'Quạt điện tạo ra luồng gió giúp làm mát và thông thoáng không khí; gồm nhiều loại như quạt bàn, quạt cây, quạt hộp, quạt trần, quạt treo tường và quạt không cánh (do James Dyson phát minh năm 2009).',
              '8 bộ phận chính của quạt bàn: lồng quạt, cánh quạt, hộp động cơ, thân quạt, đế quạt, nút điều khiển tốc độ gió, tuốc năng (bật/tắt chế độ quay đổi hướng gió) và dây nguồn.',
              'Các bước sử dụng: đặt quạt trên bề mặt phẳng vững chắc -> bật nút nguồn/tốc độ phù hợp -> nhấn/kéo tuốc năng nếu muốn quay tỏa gió -> tắt quạt khi không dùng.',
              'An toàn: không thọc ngón tay hay que qua lồng quạt; không ngồi quá sát luồng gió mạnh liên tục; nếu quạt có tiếng kêu lạ, rung lắc mạnh hoặc có mùi khét phải tắt ngay và báo người lớn.'
            ],
            remember: 'Tuốc năng điều khiển quạt quay đổi hướng gió; luôn đặt quạt nơi bằng phẳng và không thọc tay vào lồng quạt.'
          },
          {
            id: 'cn3-b4',
            title: 'Bài 4: Sử dụng máy thu thanh (Ra-đi-ô)',
            points: [
              'Đài phát thanh sản xuất chương trình và phát tín hiệu qua ăng-ten truyền trong không gian; máy thu thanh (ra-đi-ô) thu tín hiệu đó và phát ra loa để nghe tin tức, thời sự, ca nhạc thiếu nhi, kể chuyện.',
              'Đài Tiếng nói Việt Nam (VOV) thành lập tháng 9/1945; một số kênh quen thuộc: VOV1 Thời sự (FM 100 MHz), VOV2 Văn hóa - Xã hội (AM 580 kHz), VOV Giao thông (FM 91 MHz).',
              '4 bước sử dụng ra-đi-ô: Bật công tắc nguồn (ON/OFF) -> Vặn nút Volume điều chỉnh âm lượng vừa nghe (không vặn quá to) -> Chọn băng tần AM hoặc FM rồi xoay nút TUNING để dò/chọn kênh phát thanh (không phải núm chỉnh âm lượng) -> Tắt nguồn sau khi nghe.',
              'Cách khắc phục khi nghe bị ù rè: kéo dài ăng-ten, đổi hướng ăng-ten hoặc di chuyển máy đến vị trí thoáng hơn; điều chỉnh âm lượng vừa đủ tránh làm phiền xung quanh.'
            ],
            remember: 'Máy thu thanh chỉ truyền âm thanh; dùng Volume chỉnh to nhỏ và Tuning để dò đúng tần số đài.'
          },
          {
            id: 'cn3-b5',
            title: 'Bài 5: Sử dụng máy thu hình (Ti vi)',
            points: [
              'Đài truyền hình truyền tín hiệu qua sóng vô tuyến, cáp truyền hình hoặc Internet; ti vi thu nhận tín hiệu để phát đồng thời cả hình ảnh và âm thanh.',
              'Đài Truyền hình Việt Nam (VTV) phát sóng buổi đầu tiên ngày 7/9/1970; có các kênh phổ biến như VTV1 (Thời sự - Chính trị), VTV2 (Khoa học - Giáo dục), VTV3 (Giải trí), VTV7 (Giáo dục quốc gia).',
              '4 bước sử dụng điều khiển từ xa: Bấm nút nguồn (đỏ) bật ti vi -> Điều chỉnh âm lượng (+ / -) -> Chọn kênh bằng phím số hoặc nút chuyển kênh P+/P- -> Bấm nút nguồn tắt khi xem xong.',
              'Bảo vệ sức khỏe: ngồi xem chính diện màn hình, giữ khoảng cách hợp lí (tối thiểu 2 m trở lên tùy cỡ ti vi), không xem quá lâu hoặc xem trong phòng tối om.'
            ],
            remember: 'Ti vi truyền cả hình ảnh và âm thanh; ngồi xem đúng tư thế, đủ ánh sáng và giữ khoảng cách an toàn cho mắt.'
          },
          {
            id: 'cn3-b6',
            title: 'Bài 6: An toàn với môi trường công nghệ trong gia đình',
            points: [
              'Nhận biết nguy cơ mất an toàn trong nhà: phòng tránh bỏng (không để bàn là đang nóng gần người, không để lửa gần bình ga, không với tay lấy phích nước nóng trên cao) và phòng tránh điện giật (không chọc đồ vật vào ổ điện, không chạm dây điện bị hở, không tự ý sửa chữa thiết bị điện khi không có người lớn hướng dẫn), mảnh thủy tinh vỡ, dao kéo sắc nhọn.',
              '3 biển cảnh báo hình tam giác nền vàng viền đỏ thường gặp: Cảnh báo có điện (tia sét), Cảnh báo vật sắc nhọn, Cảnh báo chất dễ cháy nổ (khí ga).',
              'Sử dụng thiết bị tiết kiệm và an toàn: không cắm nhiều thiết bị công suất lớn chung một ổ điện; đóng kín cửa tủ lạnh ngay sau khi lấy đồ; để điều hòa ở mức 26–28°C; không dùng điện thoại nơi thiếu sáng quá lâu.',
              'Xử lí sự cố khẩn cấp: Gặp cháy/khói -> hô lớn báo động, dùng khăn ẩm che mũi miệng, cúi khom thoát ra ngoài và gọi 114; Người bị điện giật -> ngắt cầu dao/aptomat nguồn điện (tuyệt đối không chạm tay trần vào nạn nhân), gọi cấp cứu 115; Bỏng nhẹ -> ngâm rửa dưới vòi nước sạch nguội rồi băng gạc.'
            ],
            remember: 'Thuộc số khẩn cấp: 114 (Cứu hỏa), 115 (Cấp cứu y tế); phải ngắt nguồn điện trước khi cứu người bị điện giật.'
          }
        ]
      },
      {
        id: 'cn3-p2',
        semester: 2,
        title: 'Phần 2: Thủ công kĩ thuật (Bài 7 – 10)',
        lessons: [
          {
            id: 'cn3-b7',
            title: 'Bài 7: Dụng cụ và vật liệu làm thủ công',
            points: [
              'Phân biệt Vật liệu (thứ tạo nên sản phẩm, dùng xong hết): giấy thủ công (mặt sau có kẻ ô li để căn cắt thẳng), giấy bìa, hồ dán, băng dính, dây buộc, ống hút giấy, tấm pho-mếch (Formex), que gỗ, đất nặn.',
              'Phân biệt Dụng cụ (phương tiện hỗ trợ cắt, vẽ, đo, dùng xong cất giữ): kéo thủ công, thước kẻ, bút chì, bút màu, com-pa (dùng để vẽ hình tròn).',
              'Quy tắc an toàn khi làm thủ công: chọn dụng cụ vừa tay; không đùa nghịch hay chạy nhảy khi cầm kéo, mũi nhọn com-pa; khi đưa kéo cho người khác phải khép mũi kéo, tay mình cầm phần lưỡi và hướng phần tay cầm về phía bạn.',
              'Giữ vệ sinh nơi học tập, thu gom giấy vụn và cất dụng cụ gọn gàng sau khi hoàn thành sản phẩm.'
            ],
            remember: 'Vật liệu là thứ tạo nên sản phẩm (giấy, hồ dán...); Dụng cụ là đồ dùng hỗ trợ (kéo, thước, com-pa); đưa kéo phải hướng cán về phía bạn.'
          },
          {
            id: 'cn3-b8',
            title: 'Bài 8: Làm đồ dùng học tập (Làm thước kẻ)',
            points: [
              'Quy chuẩn chiếc thước kẻ bằng giấy bìa: hình chữ nhật kích thước dài 17 cm × rộng 4 cm, mép cắt thẳng phẳng và có hai lớp bìa dán chồng tạo độ cứng chắc chắn.',
              'Cách chia vạch đo chính xác: vạch số 0 đặt cách đầu thước một khoảng 1 cm, kẻ liên tiếp 16 vạch dài từ 0 đến 15 cm (mỗi vạch cách nhau đúng 1 cm) và các vạch ngắn hơn ở chính giữa (0,5 cm).',
              'Quy trình 4 bước làm thước kẻ: Vẽ và cắt 2 tấm bìa 17 × 4 cm -> Bôi một lớp hồ dán mỏng đều (tránh bôi quá nhiều làm nhăn bìa) rồi dán ép phẳng 2 tấm bìa -> Đo và kẻ vạch chia từ 0 đến 15 cm chính xác -> Trang trí thước và kiểm tra độ thẳng, chắc chắn.'
            ],
            remember: 'Thước kẻ giấy bìa chuẩn dài 17 cm, rộng 4 cm, vạch chia từ 0 đến 15 cm gồm 16 vạch chính cách nhau đúng 1 cm.'
          },
          {
            id: 'cn3-b9',
            title: 'Bài 9: Làm biển báo giao thông',
            points: [
              '3 nhóm biển báo giao thông đường bộ thường gặp: Biển báo cấm (hình tròn, viền đỏ, nền trắng, hình vẽ màu đen: cấm đi ngược chiều, cấm xe đạp, cấm người đi bộ); Biển báo nguy hiểm (hình tam giác đều, viền đỏ, nền vàng: giao nhau với đường sắt có rào chắn, đi chậm, giao nhau với đường ưu tiên); Biển chỉ dẫn (hình vuông hoặc chữ nhật nền xanh dương: bến xe buýt, chỗ đỗ xe người khuyết tật, đường người đi bộ sang ngang).',
              'Kích thước làm mô hình biển báo cấm đi ngược chiều: mặt biển tròn đường kính 6 cm (bán kính 3 cm) nền đỏ có vạch ngang trắng 4 × 1 cm; cột biển cao 15 cm trang trí kẻ sọc đỏ trắng; chân đế nặn khối đất nặn chắc chắn.',
              '4 bước làm mô hình biển báo: Chuẩn bị vật liệu dụng cụ -> Làm mặt biển báo -> Làm cột và chân đế -> Lắp ghép hoàn chỉnh và kiểm tra độ vững.'
            ],
            remember: 'Tròn viền đỏ = Biển cấm; Tam giác vàng viền đỏ = Nguy hiểm; Vuông/chữ nhật xanh dương = Chỉ dẫn.'
          },
          {
            id: 'cn3-b10',
            title: 'Bài 10: Làm đồ chơi (Làm xe đồ chơi)',
            points: [
              'Thông điệp sử dụng đồ chơi an toàn, văn minh — 4Đ: Đúng lúc (không chơi trong giờ học), Đúng chỗ (sân chơi an toàn, không chơi dưới lòng đường), Đúng cách (theo hướng dẫn, không gây nguy hiểm), Đúng thời lượng (nghỉ ngơi hợp lí).',
              'Kích thước mô hình xe đồ chơi bằng pho-mếch: thân xe hình chữ nhật 15 × 10 cm, 4 bánh xe đường kính 4 cm, hai trục bằng que tre dài 18 cm được lồng vào hai đoạn ống hút dài 14 cm dán chặt dưới gầm xe để bánh quay trơn tru.',
              '4 bước tính chi phí làm một sản phẩm thủ công: Liệt kê tên và số lượng từng vật liệu đã dùng -> Tra đơn giá của mỗi loại -> Tính thành tiền từng loại (Đơn giá × Số lượng) -> Cộng tất cả thành tiền để ra tổng chi phí.'
            ],
            remember: 'Nhớ thông điệp 4Đ khi chơi đồ chơi, lồng trục bánh xe vào ống hút để bánh quay nhẹ và tính tổng chi phí qua 4 bước.'
          }
        ]
      }
    ]
  }
};
