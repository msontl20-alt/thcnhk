import type { Subject, SubjectKnowledge } from '../types/curriculum';

export const knowledgeGrade4: Record<Subject, SubjectKnowledge> = {
  tinhoc: {
    bookTitle: 'Tin học 4 — Kết nối tri thức với cuộc sống',
    summary: 'Toàn bộ kiến thức 6 chủ đề (17 bài học) từ phần cứng - phần mềm, gõ 10 ngón, trang web - tìm kiếm Internet, bản quyền phần mềm, trình chiếu PowerPoint, soạn thảo Word, đa phương tiện đến lập trình trực quan Scratch.',
    quickTips: [
      { label: 'Phần cứng vs Phần mềm', detail: 'Phần cứng là thiết bị vật lí (thân máy, màn hình, chuột, phím); phần mềm là chương trình điều khiển lưu bên trong (Word, Scratch).' },
      { label: 'Gõ 10 ngón & phím Shift', detail: 'Đặt 8 ngón tại A-S-D-F và J-K-L-;. Gõ kí tự trên của phím 2 kí tự bằng cách giữ phím Shift bằng ngón út tay đối diện.' },
      { label: 'Copy vs Move/Cut', detail: 'Copy + Paste (Ctrl+C / Ctrl+V): tạo bản sao mới, giữ bản gốc. Move to / Cut + Paste (Ctrl+X / Ctrl+V): chuyển chỗ mới, xóa chỗ cũ.' },
      { label: 'Telex & VNI tiếng Việt', detail: 'Telex: aa=â, aw=ă, ee=ê, oo=ô, ow=ơ, uw=ư, dd=đ; dấu s=sắc, f=huyền, r=hỏi, x=ngã, j=nặng. VNI: 6/8/7/9 và dấu 1–5.' },
      { label: 'PowerPoint & Word', detail: 'PowerPoint: Transitions chuyển trang chiếu, Slide Show trình chiếu. Word: Backspace xóa trái, Delete xóa phải, Enter xuống đoạn.' },
      { label: 'Bản quyền & Internet', detail: 'Trỏ vào siêu liên kết thành bàn tay. Chỉ dùng phần mềm miễn phí hoặc có bản quyền, không bẻ khóa hay sao chép trái phép.' },
      { label: 'Nhóm lệnh Scratch', detail: 'Chuyển động (Xanh dương), Hiển thị (Tím), Âm thanh (Hồng), Sự kiện (Vàng), Điều khiển (Cam), Cảm biến (Xanh lơ), Bút vẽ (Mở rộng).' }
    ],
    topics: [
      {
        id: 'th4-cd1',
        semester: 1,
        title: 'Chủ đề 1: Máy tính và em (Bài 1 – 2)',
        lessons: [
          {
            id: 'th4-b1',
            title: 'Bài 1: Phần cứng và phần mềm',
            points: [
              'Phần cứng (Hardware) là những bộ phận vật lí có hình dạng cụ thể mà em nhìn thấy và chạm vào được như thân máy, màn hình, bàn phím, chuột, loa, máy in.',
              'Phần mềm (Software) là các chương trình máy tính không có hình dạng vật lí, được lưu trữ trong phần cứng để điều khiển máy tính hoạt động (hệ điều hành Windows, Word, PowerPoint, Paint, Scratch...).',
              'Phần cứng và phần mềm gắn bó chặt chẽ không thể tách rời: không có phần mềm, phần cứng không thể làm việc; không có phần cứng, phần mềm không có nơi lưu trữ và chạy.',
              'Sử dụng sai cách (ngắt điện đột ngột, làm đổ nước lên máy, va đập mạnh, ấn nút tắt cứng khi máy đang chạy) có thể gây hỏng cả phần cứng lẫn lỗi phần mềm, mất dữ liệu.'
            ],
            remember: 'Phần cứng là thiết bị vật lí hữu hình; phần mềm là chương trình điều khiển; cả hai kết hợp giúp máy tính hoạt động.'
          },
          {
            id: 'th4-b2',
            title: 'Bài 2: Gõ bàn phím đúng cách',
            points: [
              'Lợi ích của gõ bàn phím đúng cách bằng 10 ngón: gõ nhanh hơn, chính xác hơn, không cần nhìn xuống bàn phím nên giảm mỏi mắt, mỏi cổ tay và ngồi đúng tư thế.',
              'Khi gõ hàng phím số (tay trái phụ trách 1–5, tay phải phụ trách 6–0) hay hàng trên/dưới, mỗi ngón tay phụ trách đúng vùng phím quy định; sau khi nhấn phím xong phải đưa ngón tay trở về hàng phím cơ sở (A-S-D-F và J-K-L-;).',
              'Quy tắc gõ chữ hoa và kí tự trên của phím có hai kí tự (như !, @, #, ?, dấu ngoặc): giữ phím Shift bằng ngón út của bàn tay đối diện với tay đang gõ phím kia.',
              'Có thể thực hành gõ văn bản ngắn trực tiếp trên phần mềm Notepad cùng với luyện ngón trên Kiran’s Typing Tutor.'
            ],
            remember: 'Luôn đưa ngón tay về hàng cơ sở sau mỗi phím gõ và giữ phím Shift bằng ngón út tay đối diện.'
          }
        ]
      },
      {
        id: 'th4-cd2',
        semester: 1,
        title: 'Chủ đề 2: Mạng máy tính và Internet (Bài 3)',
        lessons: [
          {
            id: 'th4-b3',
            title: 'Bài 3: Thông tin trên trang web',
            points: [
              'Trang web là một dạng siêu văn bản chứa kết hợp nhiều loại thông tin: văn bản (chữ), hình ảnh, âm thanh, video và các siêu liên kết (Hyperlink).',
              'Siêu liên kết thường là đoạn chữ gạch chân/đổi màu hoặc hình ảnh; khi đưa con trỏ chuột lên siêu liên kết, con trỏ thường đổi thành hình bàn tay và nháy vào sẽ mở ra trang web hoặc nội dung liên quan.',
              '4 tác hại khi xem hoặc tin vào thông tin xấu trên Internet: dễ bị tiêm nhiễm suy nghĩ sai lệch/bạo lực; bị lừa đảo hoặc đánh cắp thông tin; bị bắt nạt, dụ dỗ qua mạng; lãng phí thời gian học tập và ảnh hưởng sức khỏe.'
            ],
            remember: 'Siêu liên kết chuyển con trỏ thành hình bàn tay để mở trang mới; không truy cập các trang web có nội dung độc hại.'
          }
        ]
      },
      {
        id: 'th4-cd3',
        semester: 1,
        title: 'Chủ đề 3: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin (Bài 4 – 5)',
        lessons: [
          {
            id: 'th4-b4',
            title: 'Bài 4: Tìm kiếm thông tin trên Internet',
            points: [
              'Máy tìm kiếm (Search Engine) là website hỗ trợ tìm nhanh thông tin trên Internet thông qua từ khóa, ví dụ phổ biến là google.com, bing.com, ask.com.',
              '4 bước tìm kiếm thông tin: Mở trình duyệt web (Edge, Chrome...) -> Nhập địa chỉ máy tìm kiếm -> Gõ từ khóa ngắn gọn, chính xác vào ô tìm kiếm và nhấn Enter -> Đọc danh sách kết quả và nháy chọn trang phù hợp, đáng tin cậy.',
              'Từ khóa càng rõ ràng, sát với nội dung cần tìm thì máy tìm kiếm càng trả về ít nhiễu và nhanh thấy kết quả đúng.'
            ],
            remember: 'Gõ từ khóa ngắn gọn, đúng trọng tâm vào máy tìm kiếm (Google, Bing...) và chọn lọc nguồn thông tin đáng tin cậy.'
          },
          {
            id: 'th4-b5',
            title: 'Bài 5: Thao tác với tệp và thư mục',
            points: [
              'Di chuyển tệp/thư mục: dùng Home -> Move to -> Choose location (hoặc lệnh Cut Ctrl+X rồi Paste Ctrl+V) để chuyển đối tượng sang vị trí mới, tại vị trí cũ không còn.',
              'Sao chép tệp/thư mục: dùng Copy (Ctrl+C) rồi chuyển đến thư mục đích nhấn Paste (Ctrl+V) để tạo bản sao mới mà vẫn giữ nguyên bản gốc.',
              'Các thao tác cơ bản khác: New folder (tạo thư mục mới), Rename (hoặc nhấn F2 để đổi tên chính xác nội dung), Delete (xóa tệp/thư mục không còn dùng — tệp xóa có thể vào Recycle Bin; giữ Ctrl để chọn rời rạc hoặc giữ Shift để chọn nhiều tệp liên tiếp).',
              '4 hậu quả khi thao tác nhầm: làm mất dữ liệu quan trọng nếu xóa nhầm; gây lỗi phần mềm hoặc treo hệ thống nếu xóa/di chuyển nhầm thư mục hệ thống (như Windows trong ổ C:); làm đảo lộn cây thư mục khó tìm kiếm; tạo nhiều bản sao thừa gây tốn dung lượng lưu trữ.'
            ],
            remember: 'Phân biệt rõ Di chuyển (Move/Cut) và Sao chép (Copy); tuyệt đối không tự ý xóa hoặc di chuyển thư mục hệ thống trong ổ C:.'
          }
        ]
      },
      {
        id: 'th4-cd4',
        semester: 1,
        title: 'Chủ đề 4: Đạo đức, pháp luật và văn hóa trong môi trường số (Bài 6)',
        lessons: [
          {
            id: 'th4-b6',
            title: 'Bài 6: Sử dụng phần mềm khi được phép',
            points: [
              'Phân biệt hai loại: Phần mềm miễn phí (được dùng tự do không mất phí như Unikey, Kiran’s Typing Tutor, Scratch 3, Kids Games Learning Science, Microsoft Edge) và Phần mềm có bản quyền/không miễn phí (phải mua quyền sử dụng hoặc được tác giả cấp phép như Microsoft Word, Microsoft PowerPoint).',
              'Không sử dụng phần mềm bẻ khóa (crack), không sao chép lậu hay dùng trái phép phần mềm của người khác.',
              '4 lí do phải dùng phần mềm có bản quyền/được phép: Bảo đảm an toàn cho máy tính, tránh virus và mất dữ liệu; Không vi phạm pháp luật về sở hữu trí tuệ; Được cập nhật và hỗ trợ kĩ thuật khi gặp lỗi; Tôn trọng công sức sáng tạo của tác giả.'
            ],
            remember: 'Chỉ sử dụng phần mềm miễn phí hoặc phần mềm có bản quyền hợp pháp để bảo vệ máy tính và tôn trọng tác giả.'
          }
        ]
      },
      {
        id: 'th4-cd5-hk1',
        semester: 1,
        title: 'Chủ đề 5: Ứng dụng tin học — Trình chiếu (Bài 7 – 9)',
        lessons: [
          {
            id: 'th4-b7',
            title: 'Bài 7: Tạo bài trình chiếu',
            points: [
              'Để gõ được tiếng Việt có dấu cần mở phần mềm hỗ trợ gõ tiếng Việt như Unikey, Vietkey hoặc EVkey (chọn bảng mã Unicode và bật biểu tượng chữ V màu đỏ).',
              'Hai kiểu gõ tiếng Việt phổ biến: Kiểu Telex (aa=â, aw=ă, ee=ê, oo=ô, ow=ơ, uw=ư, dd=đ; dấu thanh: s=sắc, f=huyền, r=hỏi, x=ngã, j=nặng, z=xóa dấu) và Kiểu VNI (6=mũ, 8=trăng, 7=râu, 9=đ; dấu thanh: 1=sắc, 2=huyền, 3=hỏi, 4=ngã, 5=nặng, 0=xóa dấu).',
              'Tạo bài trình chiếu trên PowerPoint: trang chiếu đầu tiên thường là trang tiêu đề (chứa tên chủ đề và người thực hiện), các trang sau trình bày nội dung; thêm trang mới (New Slide), nhập tiếng Việt có dấu, chèn hình ảnh minh họa và lưu bài bằng File -> Save hoặc File -> Save As.'
            ],
            remember: 'Bật Unikey chế độ tiếng Việt (V) với bảng mã Unicode; nắm chắc quy tắc gõ chữ cái và dấu thanh theo Telex hoặc VNI.'
          },
          {
            id: 'th4-b8',
            title: 'Bài 8: Định dạng văn bản trên trang chiếu',
            points: [
              'Mở bài trình chiếu đã lưu: vào File -> Open -> chọn tệp và nhấn Open.',
              'Định dạng kí tự trong thẻ Home -> nhóm Font: chọn phông chữ (Font), cỡ chữ (Font Size), in đậm (B), in nghiêng (I), gạch chân (U) và màu chữ (Font Color) sao cho nổi bật nhưng hài hòa giữa màu chữ và màu nền.',
              'Tạo danh sách liệt kê trong thẻ Home -> nhóm Paragraph -> nút lệnh Bullets để thêm dấu đầu dòng gọn gàng (chọn None nếu muốn bỏ dấu đầu dòng).'
            ],
            remember: 'Dùng nhóm Font để chỉnh kiểu, cỡ, màu chữ và nhóm Paragraph -> Bullets để trình bày các ý liệt kê rõ ràng.'
          },
          {
            id: 'th4-b9',
            title: 'Bài 9: Hiệu ứng chuyển trang chiếu',
            points: [
              'Hiệu ứng chuyển trang chiếu giúp bài trình bày sinh động hơn khi chuyển từ trang này sang trang khác.',
              'Cách tạo hiệu ứng: chọn trang chiếu -> mở thẻ Transitions -> chọn một hiệu ứng trong nhóm Transition to This Slide (mỗi trang chiếu chỉ áp dụng được 1 kiểu hiệu ứng chuyển trang; chọn None để bỏ hiệu ứng).',
              'Nút Effect Options cho phép chỉnh hướng hoặc cách chạy hiệu ứng chuyển trang; chọn nút Slide Show (biểu tượng chiếc ly) hoặc phím F5 để kiểm tra hiệu ứng. Nên chọn hiệu ứng nhẹ nhàng, thống nhất; không lạm dụng quá nhiều hiệu ứng mạnh, kì lạ liên tục vì gây rối mắt và mất tập trung.'
            ],
            remember: 'Mở thẻ Transitions để chọn hiệu ứng chuyển trang và dùng Effect Options để tùy chỉnh hướng chuyển động.'
          }
        ]
      },
      {
        id: 'th4-cd5',
        semester: 2,
        title: 'Chủ đề 5: Ứng dụng tin học — Soạn thảo & Đa phương tiện (Bài 10 – 12B)',
        lessons: [
          {
            id: 'th4-b10',
            title: 'Bài 10: Phần mềm soạn thảo văn bản',
            points: [
              'Phần mềm Microsoft Word (biểu tượng chữ W màu xanh dương) dùng để soạn thảo, chỉnh sửa và trình bày các loại văn bản như đơn từ, bài thơ, bài báo tường, truyện ngắn.',
              'Cửa sổ Word gồm dải lệnh (Ribbon), vùng soạn thảo (trang trắng ở giữa) và con trỏ soạn thảo (vạch đứng nhấp nháy chỉ vị trí chữ sẽ xuất hiện khi gõ).',
              'Quy tắc gõ phím soạn thảo: gõ dấu tiếng Việt đúng chính tả (chỉ 1 khoảng trắng giữa hai từ, dấu câu đặt sát chữ đứng trước rồi mới cách); nhấn phím Enter để xuống dòng bắt đầu đoạn văn bản mới.',
              'Phân biệt hai phím xóa: phím Backspace xóa kí tự ở bên trái con trỏ soạn thảo; phím Delete xóa kí tự ở bên phải con trỏ soạn thảo.'
            ],
            remember: 'Backspace xóa bên trái con trỏ, Delete xóa bên phải con trỏ, Enter dùng để xuống dòng sang đoạn văn bản mới.'
          },
          {
            id: 'th4-b11',
            title: 'Bài 11: Chỉnh sửa văn bản',
            points: [
              'Mở tệp văn bản có sẵn: File -> Open. Trước khi sao chép, di chuyển hay định dạng một đoạn văn bản, cần kéo thả chuột để chọn (bôi đen) đoạn văn bản đó.',
              'Sao chép văn bản (giữ nguyên ở chỗ cũ): chọn văn bản -> Copy (Ctrl+C) -> đặt con trỏ tới vị trí mới -> Paste (Ctrl+V).',
              'Di chuyển văn bản (chuyển hẳn sang chỗ mới): chọn văn bản -> Cut (Ctrl+X) -> đặt con trỏ tới vị trí mới -> Paste (Ctrl+V).',
              'Chèn hình ảnh minh họa vào văn bản: đặt con trỏ tại vị trí muốn chèn -> chọn thẻ Insert -> Pictures -> chọn tệp ảnh -> Insert. Sau khi chỉnh sửa xong, chọn File -> Save (hoặc Save As để lưu với tên khác).'
            ],
            remember: 'Copy (Ctrl+C) giữ bản gốc, Cut (Ctrl+X) chuyển đi chỗ mới, Paste (Ctrl+V) để dán; Insert -> Pictures để chèn ảnh.'
          },
          {
            id: 'th4-b12a',
            title: 'Bài 12A: Thực hành đa phương tiện',
            points: [
              'Tệp đa phương tiện gồm tệp âm thanh (bài hát, bản thu âm như .mp3, .wav) và tệp video (phim hoạt hình, tư liệu bài học như .mp4, .avi).',
              'Cách mở tệp bằng Windows Media Player: nháy nút phải chuột vào tệp âm thanh hoặc video -> chọn Open with -> chọn Windows Media Player.',
              'Sử dụng các nút điều khiển trong trình phát: Phát / Tạm dừng (Play/Pause), Tua lùi / Tua tới trên thanh tiến trình, Điều chỉnh âm lượng (Volume) và tắt tiếng (Mute), Bật/tắt chế độ phát lặp lại (Repeat) và Chế độ toàn màn hình (Full screen) khi xem video.'
            ],
            remember: 'Nháy phải chuột chọn Open with -> Windows Media Player để mở và điều khiển phát nhạc, xem video.'
          },
          {
            id: 'th4-b12b',
            title: 'Bài 12B: Phần mềm luyện gõ bàn phím',
            points: [
              'Trong Kiran’s Typing Tutor, mục Kids Typing gồm 3 chủ đề luyện gõ từ vựng: Capitals (chữ cái viết hoa), Words (từ đơn giản) và Colours (tên các màu sắc).',
              'Mục Typing Practice -> khóa học NumericKeys-Qwerty (từ bài học số 31 trở đi) giúp luyện gõ hàng phím số và các kí hiệu đặc biệt ở phần trên của phím.',
              'Quy tắc gõ phím Shift chuẩn 10 ngón: bàn phím chia làm hai khu vực trái và phải; khi gõ chữ hoa hoặc kí tự trên nằm bên khu vực này thì dùng ngón út của bàn tay kia nhấn giữ phím Shift.'
            ],
            remember: 'Luyện gõ chữ hoa và hàng phím số trong Kiran’s Typing Tutor; luôn phối hợp phím Shift bằng ngón út tay đối diện.'
          }
        ]
      },
      {
        id: 'th4-cd6',
        semester: 2,
        title: 'Chủ đề 6: Giải quyết vấn đề với sự trợ giúp của máy tính — Scratch (Bài 13 – 16)',
        lessons: [
          {
            id: 'th4-b13',
            title: 'Bài 13: Chơi với máy tính (Làm quen với Scratch)',
            points: [
              'Chương trình máy tính là dãy các câu lệnh chỉ dẫn máy tính thực hiện một công việc theo trình tự xác định.',
              'Khởi động Scratch, nháy vào biểu tượng Quả cầu để đổi giao diện sang Tiếng Việt; chọn Tập tin -> Mở từ máy tính để mở một dự án có sẵn (ví dụ các trò chơi học toán, giải đố).',
              'Các vùng chính trong Scratch: Sân khấu (Stage — nơi nhân vật biểu diễn), Khu vực nhân vật (Sprite), Nhóm lệnh & Khối lệnh, Khu vực lắp ghép chương trình (Script).',
              'Nháy nút Lá cờ xanh để bắt đầu chạy chương trình, nháy nút Tròn đỏ để dừng chương trình; khi thoát khỏi phần mềm, nháy Leave để xác nhận đóng.'
            ],
            remember: 'Lá cờ xanh chạy chương trình, nút tròn đỏ dừng lại; nháy biểu tượng Quả cầu để chọn giao diện Tiếng Việt.'
          },
          {
            id: 'th4-b14',
            title: 'Bài 14: Khám phá môi trường lập trình trực quan',
            points: [
              '9 nhóm lệnh mặc định phân biệt theo màu sắc giúp tìm nhanh: Chuyển động (Xanh dương), Hiển thị (Tím), Âm thanh (Hồng/Tím nhạt), Sự kiện (Vàng), Điều khiển (Cam), Cảm biến (Xanh lơ), Các phép toán (Xanh lá), Các biến số (Cam đậm) và Khối của tôi.',
              'Có thể thêm nhóm lệnh mở rộng (như Bút vẽ / Pen) bằng nút Thêm phần mở rộng ở góc dưới trái; các lệnh "Xóa tất cả", "đặt bút", "chọn màu bút", "nhấc bút" giúp nhân vật vẽ hình trên sân khấu.',
              'Thao tác lập trình: kéo khối lệnh từ bảng lệnh sang vùng lập trình để ghép nối; muốn xóa khối lệnh thì kéo khối lệnh đó thả ngược về vùng bảng lệnh.',
              'Lệnh "đặt kiểu xoay trái - phải" giúp nhân vật quay đầu sang trái/phải tự nhiên không bị lộn ngược; nút phóng to cho phép xem sân khấu toàn màn hình (nhấn ESC để thu nhỏ lại).'
            ],
            remember: 'Ghi nhớ màu của từng nhóm lệnh và dùng nút mở rộng Bút vẽ để điều khiển nhân vật vẽ hình.'
          },
          {
            id: 'th4-b15',
            title: 'Bài 15: Tạo chương trình máy tính để diễn tả ý tưởng',
            points: [
              'Biết cách thay đổi bối cảnh và diễn viên: nháy vào biểu tượng thùng rác trên nhân vật để xóa nhân vật mặc định; nhấn nút Chọn một nhân vật để thêm nhân vật mới và Chọn một phông nền để đổi cảnh sân khấu.',
              'Nhân vật có thể thay đổi hình dáng thông qua các Trang phục (Costumes) khác nhau.',
              'Các khối lệnh sinh động thường dùng trong kịch bản: "đi tới vị trí ngẫu nhiên", "bật lại nếu chạm cạnh" (để nhân vật không đi ra ngoài sân khấu), "phát âm thanh ... đến hết", "nói ... trong ... giây" và "đợi ... giây".'
            ],
            remember: 'Thêm/xóa nhân vật (Sprite), chọn phông nền (Backdrop) và ghép các lệnh di chuyển, phát âm thanh, hội thoại.'
          },
          {
            id: 'th4-b16',
            title: 'Bài 16: Chương trình của em',
            points: [
              'Biết cách xây dựng chương trình hoàn chỉnh có nhiều nhân vật cùng tương tác trên sân khấu theo một kịch bản câu chuyện hoặc trò chơi.',
              'Sử dụng khối lệnh "lướt trong ... giây tới vị trí ngẫu nhiên" (hoặc tới tọa độ xác định) để nhân vật di chuyển mượt mà nhìn thấy được quá trình đi qua sân khấu, hoặc lệnh "đi tới <tên nhân vật>" để nhân vật này bám theo nhân vật khác.',
              'Để điều khiển nhân vật đi lùi về phía sau trong Scratch, sử dụng số âm trong khối lệnh di chuyển (ví dụ "di chuyển -10 bước").'
            ],
            remember: 'Mỗi nhân vật có đoạn chương trình riêng; dùng "lướt trong ... giây" để đi mượt và số âm để nhân vật đi lùi.'
          }
        ]
      }
    ]
  },
  congnghe: {
    bookTitle: 'Công nghệ 4 — Kết nối tri thức với cuộc sống',
    summary: 'Toàn bộ kiến thức 2 phần (12 bài học) từ lợi ích - phân loại hoa và cây cảnh, quy trình gieo hạt - trồng - chăm sóc cây trong chậu đến bộ lắp ghép kĩ thuật 35 chi tiết, mô hình bập bênh, rô-bốt và đồ chơi dân gian.',
    quickTips: [
      { label: 'Quang hợp & Hô hấp', detail: 'Ban ngày: quang hợp (hút CO₂, nhả O₂). Ban đêm: hô hấp (hút O₂, thải CO₂) → không để nhiều cây trong phòng ngủ đóng kín.' },
      { label: 'Ngâm hạt & Gieo trồng', detail: 'Pha nước ấm tỉ lệ 2 phần sôi : 3 phần lạnh, ngâm 2 – 5 giờ. Đặt sỏi/lưới che lỗ thoát nước đáy chậu; giá thể cách miệng chậu 2 – 5 cm.' },
      { label: '4 yếu tố chăm sóc', detail: 'Ánh sáng hợp lí · Tưới đủ ẩm (sáng/chiều mát) · Bón phân đúng cách · Tỉa lá héo, bắt sâu và phòng ốc sên.' },
      { label: 'Bộ lắp ghép (35 loại)', detail: '4 nhóm: Hình tấm (10), Hình thanh (12), Chuyển động (4), Kết nối (9). Dùng cờ-lê giữ đai ốc và tua-vít vặn vít.' },
      { label: 'Bập bênh & Rô-bốt', detail: 'Bập bênh: Chân đế, Trục quay (1 trục ngắn + 4 vòng hãm đặt chính giữa), Thanh đòn + ghế. Rô-bốt: Đầu – Thân – Chân (4 bánh xe).' },
      { label: 'Đồ chơi dân gian', detail: 'Tò he (bột gạo làng Xuân La), Đèn lồng (giấy 22×15 cm, nan 1 cm, quai 16×2 cm), Chuồn chuồn tre Thạch Xá giữ thăng bằng trên mỏ.' }
    ],
    topics: [
      {
        id: 'cn4-p1',
        semester: 1,
        title: 'Phần 1: Công nghệ và đời sống — Hoa và cây cảnh (Bài 1 – 6)',
        lessons: [
          {
            id: 'cn4-b1',
            title: 'Bài 1: Lợi ích của hoa và cây cảnh đối với đời sống',
            points: [
              'Làm đẹp không gian sống: trang trí nhà ở, lớp học, trường học, công viên, đường phố thêm xanh mát và tạo cảm giác thư giãn, giảm căng thẳng.',
              'Làm sạch không khí: nhiều cây như kim tiền, ngọc ngân, nha đam, lan ý, lưỡi hổ, vạn niên thanh giúp giữ bụi và hấp thụ khí độc hại trong nhà.',
              'Cung cấp ô-xi: ban ngày cây quang hợp (hút CO₂, nhả O₂); ban đêm cây hô hấp (hút O₂, thải CO₂) nên không đặt quá nhiều cây xanh trong phòng ngủ đóng kín.',
              'Giá trị tinh thần và kinh tế: hoa dùng tặng chúc mừng dịp lễ 8-3, 20-11, ngày Tết, sinh nhật; ngoài ra còn làm nguyên liệu tinh dầu, nước hoa, trà thảo mộc và vị thuốc.'
            ],
            remember: 'Hoa và cây cảnh làm đẹp, lọc không khí và thể hiện tình cảm; không đặt nhiều cây trong phòng ngủ kín vào ban đêm.'
          },
          {
            id: 'cn4-b2',
            title: 'Bài 2: Một số loại hoa và cây cảnh phổ biến',
            points: [
              'Hoa hồng: thân và cành có gai, lá xanh mép có răng cưa, nhiều màu sắc, nở quanh năm dạng đơn hoặc chùm và có hương thơm.',
              'Hoa đào (thường trồng phổ biến ở miền Bắc với màu hồng, đỏ, trắng) và Hoa mai (phổ biến ở miền Nam với màu vàng rực rỡ) là hai loài hoa đặc trưng nở vào mùa xuân dịp Tết Nguyên đán.',
              'Hoa sen: sống dưới nước ở ao, đầm, hồ; lá to hình tròn, hoa màu hồng hoặc trắng nở vào mùa hè, nhị vàng thơm ngát.',
              'Một số cây cảnh quen thuộc: cây lưỡi hổ (lá dài mọc thẳng đứng, có vằn xanh và thường có viền vàng), cây lan ý (lá xanh, hoa màu trắng), cây xương rồng (thân mọng nước, lá biến thành gai thích nghi khô hạn), cây thiết mộc lan, cây sống đời (mọc mầm từ mép lá), cây sanh, cây cọ cảnh, cây trạng nguyên.'
            ],
            remember: 'Nhận biết đặc điểm thân, lá, màu sắc, môi trường sống và mùa nở của hoa hồng, đào, mai, sen và các cây cảnh phổ biến.'
          },
          {
            id: 'cn4-b3',
            title: 'Bài 3: Vật liệu và dụng cụ trồng hoa, cây cảnh trong chậu',
            points: [
              'Chậu trồng cây có nhiều loại chất liệu (nhựa, gốm sứ, đất nung, xi măng, vật liệu tái chế) với nhiều kích cỡ; đặc điểm bắt buộc là đáy chậu phải có lỗ thoát nước để rễ cây không bị úng thối.',
              'Giá thể trồng hoa, cây cảnh: là vật liệu hoặc hỗn hợp tơi xốp giúp giữ ẩm, thoáng khí và nâng đỡ rễ cây như đất thịt tơi, xơ dừa, trấu hun, mùn cưa, than bùn hoặc giá thể trộn sẵn.',
              'Dụng cụ trồng và chăm sóc: xẻng nhỏ dùng để xúc giá thể/đất, găng tay làm vườn giúp bảo vệ tay sạch sẽ và tránh trầy xước, bình tưới vòi hoa sen hoặc bình xịt phun sương.'
            ],
            remember: 'Chậu bắt buộc có lỗ thoát nước ở đáy; dùng giá thể tơi xốp cùng dụng cụ phù hợp (xẻng nhỏ, găng tay, bình tưới).'
          },
          {
            id: 'cn4-b4',
            title: 'Bài 4: Gieo hạt hoa, cây cảnh trong chậu',
            points: [
              'Với hạt giống có vỏ dày, cứng: trước khi gieo nên xử lí bằng cách ngâm hạt trong nước ấm (pha theo tỉ lệ 2 phần nước sôi : 3 phần nước lạnh) khoảng 2–5 giờ để kích thích hạt nhanh nảy mầm.',
              '4 bước gieo hạt trong chậu: (1) Chuẩn bị hạt giống, chậu, giá thể và dụng cụ -> (2) Cho giá thể vào chậu sao cho bề mặt giá thể cách miệng chậu khoảng 2–5 cm -> (3) Gieo hạt rải đều lên mặt giá thể rồi phủ một lớp giá thể mỏng vừa kín hạt -> (4) Tưới nước nhẹ dạng phun sương giữ ẩm vừa đủ vào sáng sớm hoặc chiều mát.',
              'Đặt chậu ở nơi thoáng mát, có ánh sáng nhẹ sau khi gieo để hạt nảy mầm tốt nhất; không đặt chậu mới gieo dưới ánh nắng gay gắt vì nước bốc hơi nhanh làm khô giá thể, hạt khó nảy mầm.'
            ],
            remember: 'Ngâm hạt vỏ cứng trong nước ấm (2 sôi : 3 lạnh) từ 2–5 giờ; gieo phủ lớp giá thể mỏng và tưới phun sương nhẹ.'
          },
          {
            id: 'cn4-b5',
            title: 'Bài 5: Trồng hoa, cây cảnh trong chậu',
            points: [
              'Chuẩn bị đầy đủ cây giống khỏe mạnh (không sâu bệnh, rễ nguyên vẹn), chậu có lỗ thoát nước, giá thể tơi xốp và xẻng nhỏ, găng tay, bình tưới.',
              'Thực hiện trồng cây theo 5 bước: (1) Chuẩn bị cây, chậu, giá thể -> (2) Đặt mảnh lưới nhỏ hoặc viên sỏi to hơn lỗ thoát nước che lên đáy chậu (giữ giá thể không trôi nhưng nước vẫn thoát tốt) -> (3) Cho một lớp giá thể vào khoảng nửa chậu -> (4) Đặt cây thẳng đứng giữa chậu, thêm giá thể lấp kín gốc rễ (cách miệng chậu 2–5 cm) rồi ấn nhẹ quanh gốc -> (5) Tưới nước nhẹ quanh gốc giúp đất ẩm và cây bén rễ.',
              'Sau khi trồng cần đặt chậu ở nơi râm mát vài ngày đầu để cây nhanh hồi sức trước khi đưa ra vị trí có ánh sáng phù hợp.'
            ],
            remember: 'Luôn che lỗ thoát nước bằng lưới hoặc sỏi to hơn lỗ và để mặt giá thể cách miệng chậu 2–5 cm khi trồng.'
          },
          {
            id: 'cn4-b6',
            title: 'Bài 6: Chăm sóc hoa, cây cảnh trong chậu',
            points: [
              'Cung cấp ánh sáng hợp lí: đặt cây đúng nhu cầu sáng; nếu thiếu sáng cây bị vươn dài, thân yếu ớt dễ đổ, lá nhạt vàng; nếu nắng quá gắt làm lá bị héo, cháy vàng.',
              'Tưới nước vừa đủ ẩm cho cây vào sáng sớm hoặc chiều mát bằng bình xịt, vòi hoa sen hoặc hệ thống tưới nhỏ giọt (tránh tưới lúc trưa nắng gắt hoặc tưới quá nhiều gây ngập úng).',
              'Bón phân đúng cách (rắc quanh gốc cách thân, pha nước tưới gốc hoặc phun loãng lên lá) để bổ sung dinh dưỡng giúp cây ra hoa đẹp.',
              'Cắt tỉa cành lá khô héo, hoa tàn; lau sạch bụi trên lá to; thường xuyên kiểm tra bắt sâu, ốc sên và che chắn tránh vật nuôi cắn phá.'
            ],
            remember: 'Chăm sóc cây trọn vẹn qua 4 việc: điều chỉnh ánh sáng, tưới nước đủ ẩm, bón phân định kì và tỉa lá bắt sâu.'
          }
        ]
      },
      {
        id: 'cn4-p2',
        semester: 2,
        title: 'Phần 2: Thủ công kĩ thuật — Lắp ghép mô hình & Đồ chơi (Bài 7 – 12)',
        lessons: [
          {
            id: 'cn4-b7',
            title: 'Bài 7: Bộ lắp ghép mô hình kĩ thuật',
            points: [
              'Bộ lắp ghép mô hình kĩ thuật gồm 35 loại chi tiết chia thành 4 nhóm chính: Nhóm chi tiết hình tấm (10 loại: tấm lớn, tấm nhỏ, tấm chữ L...), Nhóm chi tiết hình thanh (12 loại: thanh thẳng nhiều lỗ, thanh chữ U, thanh chữ L...), Nhóm chi tiết chuyển động (4 loại: bánh xe, bánh đai/ròng rọc, đai truyền, dây sợi) và Nhóm chi tiết kết nối (9 loại: trục quay, trục thẳng, vít ngắn/nhỡ/dài, đai ốc, vòng hãm).',
              '2 dụng cụ chuyên dùng: Cờ-lê dùng để giữ chặt đai ốc (ê-cu) và Tua-vít dùng để vặn/tháo vít; khi vặn chặt mối ghép phải giữ cờ-lê và xoay tua-vít ngược chiều nhau.',
              '4 bước chung lắp ghép mô hình: Tìm hiểu sản phẩm mẫu -> Chọn đúng số lượng chi tiết và dụng cụ cần thiết -> Lắp ghép từng bộ phận rồi ghép hoàn chỉnh mô hình -> Kiểm tra hoạt động rồi tháo rời xếp gọn vào hộp.'
            ],
            remember: 'Phân loại 4 nhóm chi tiết và dùng cờ-lê giữ đai ốc kết hợp tua-vít vặn chặt hoặc tháo rời chi tiết.'
          },
          {
            id: 'cn4-b8',
            title: 'Bài 8: Lắp ghép mô hình bập bênh',
            points: [
              'Mô hình cái bập bênh gồm 3 bộ phận chính: Chân đế (khung giá đỡ chữ U đứng vững trên mặt bàn), Trục quay (gồm 1 trục thẳng ngắn gắn ở chính giữa giá đỡ cùng 4 vòng hãm giữ cân hai bên) và Thanh đòn cùng ghế ngồi ở hai đầu.',
              'Yêu cầu kĩ thuật quan trọng: trục quay phải xuyên đúng lỗ chính giữa thanh đòn để hai phía cân bằng; các vòng hãm và ốc vít cố định vừa đủ để thanh đòn bập bênh nâng lên hạ xuống nhẹ nhàng, không bị kẹt cứng hay tuột khỏi trục.'
            ],
            remember: 'Đặt trục quay cùng 4 vòng hãm đúng chính giữa thanh đòn để hai bên bập bênh cân bằng và chuyển động nhịp nhàng.'
          },
          {
            id: 'cn4-b9',
            title: 'Bài 9: Lắp ghép mô hình rô-bốt',
            points: [
              'Mô hình rô-bốt gồm 3 bộ phận chính được lắp rời trước khi ghép nối: Đầu rô-bốt, Thân rô-bốt (gắn hai tay) và Chân rô-bốt (gắn 4 bánh xe ở phía dưới).',
              'Lưu ý kĩ thuật: ở các mối ghép cố định (khung đầu, khung thân) cần vặn ốc vít thật chặt; riêng các khớp xoay ở tay, chân và 4 bánh xe chỉ siết ốc vừa đủ giữ chắc để rô-bốt cử động tay chân và lăn bánh xe dễ dàng.',
              'Có thể sáng tạo thêm các kiểu dáng đầu, tay cầm hoặc trang trí rô-bốt theo quy trình 5 bước thiết kế - lắp ráp.'
            ],
            remember: 'Lắp từng phần Đầu – Thân – Chân (4 bánh xe) rồi ghép thành mô hình hoàn chỉnh; khớp xoay và bánh xe phải cử động được.'
          },
          {
            id: 'cn4-b10',
            title: 'Bài 10: Đồ chơi dân gian',
            points: [
              'Đồ chơi dân gian Việt Nam phong phú và gần gũi: Tò he (nặn từ bột gạo nếp trộn gạo tẻ pha màu thực vật tự nhiên ở làng nghề Xuân La), Đèn ông sao (5 cánh làm bằng nan tre và giấy bóng kính), Con cù (con quay), Quả còn, Cờ cá ngựa, Đầu sư tử, Ông tiến sĩ giấy.',
              'Đặc điểm nổi bật: làm từ nguyên liệu thiên nhiên thân thiện môi trường (tre, nứa, giấy, gỗ, đất sét, bột gạo), rèn luyện sự khéo léo, tư duy và chứa đựng giá trị văn hóa dân tộc.',
              'Giữ gìn, chơi an toàn và dọn dẹp đồ chơi ngăn nắp sau khi vui chơi.'
            ],
            remember: 'Đồ chơi dân gian làm từ vật liệu tự nhiên, mang đậm nét đẹp văn hóa truyền thống và giúp phát triển sự khéo léo.'
          },
          {
            id: 'cn4-b11',
            title: 'Bài 11: Làm đèn lồng',
            points: [
              'Cách làm đèn lồng giấy truyền thống: dùng tờ giấy bìa kích thước 22 × 15 cm, gấp đôi theo chiều dọc, kẻ hai đường lề cách mép 2 đầu để không cắt rời rồi cắt các nan song song cách đều nhau 1 cm; sau đó mở ra cuộn tròn dán hai cạnh bên thành dáng đèn lồng phồng và gắn quai xách (16 × 2 cm).',
              'Tìm hiểu đèn kéo quân (đèn cù): hoạt động nhờ luồng khí nóng từ nến/đèn bên dưới bốc lên làm quay chong chóng gắn hình cắt bóng quay tròn trên thành đèn; chiếc đèn kéo quân lớn nhất Việt Nam từng xác lập kỉ lục tại Thanh Hóa năm 2010 (cao 11 m, đường kính 10 m).'
            ],
            remember: 'Khi làm đèn lồng giấy (22 × 15 cm), cắt nan đều 1 cm và nhớ chừa khoảng lề hai đầu để dán thân đèn chắc đẹp.'
          },
          {
            id: 'cn4-b12',
            title: 'Bài 12: Làm chuồn chuồn thăng bằng',
            points: [
              'Cấu tạo chuồn chuồn giấy thăng bằng gồm: phần thân dài 15 cm, đôi cánh uốn cong về phía trước và 2 viên đất nặn nặng bằng nhau gắn dưới hai đầu mút cánh để kéo trọng tâm về đúng điểm tựa ở đầu mỏ nhọn.',
              'Làng nghề chuồn chuồn tre Thạch Xá (huyện Thạch Thất, Hà Nội) nổi tiếng với những chú chuồn chuồn tre thủ công có thể đậu thăng bằng kì diệu trên đầu ngón tay hay đỉnh nhọn nhờ nguyên lí phân bố trọng lượng hai cánh hướng ra trước mỏ.'
            ],
            remember: 'Chuồn chuồn giữ thăng bằng được trên đầu mỏ nhọn nhờ thiết kế hai cánh hướng về phía trước cùng vật nặng cân bằng hai bên.'
          }
        ]
      }
    ]
  }
};
