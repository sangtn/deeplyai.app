// Web-only content for /vi/lich-am/loi-chuc-tet/: intros, FAQs, nicer group labels,
// extra wishes for the app categories and new categories that match common searches.
// The app's own wishes stay in loi-chuc-tet.json (extracted from Lịch Việt iOS) and are not edited here.

export interface WebGroup { label: string; items: string[] }
export interface WebFaq { q: string; a: string }
export interface WebCategoryExtra {
  /** Phrase used in titles: "Lời chúc Tết 2027 cho {who}" */
  who: string;
  intro: string;
  /** Map app codeGroup -> public H2 label */
  groupLabels?: Record<string, string>;
  extra?: WebGroup[];
  faq?: WebFaq[];
}
export interface WebCategoryNew extends WebCategoryExtra {
  slug: string;
  name: string;
  emoji: string;
  /** Full H1/title phrase when "cho {who}" does not fit (e.g. "Lời chúc Tết ngắn gọn") */
  titlePhrase?: string;
  groups: WebGroup[];
}

export const extras: Record<string, WebCategoryExtra> = {
  'gia-dinh': {
    who: 'gia đình, ông bà, cha mẹ',
    intro: 'Những lời chúc Tết Đinh Mùi 2027 để con cháu gửi ông bà, cha mẹ và cả gia đình: chúc sức khỏe, sống lâu, sum vầy. Đọc lúc chúc Tết sáng mùng Một, viết vào thiệp hoặc gửi tin nhắn khi ở xa không về kịp.',
    groupLabels: {
      'Lời chúc cho cha mẹ': 'Lời chúc Tết cha mẹ',
      'Lời chúc cho ông bà': 'Lời chúc Tết ông bà',
      'Lời chúc chung cho gia đình': 'Lời chúc Tết cả gia đình',
    },
    extra: [
      {
        label: 'Chúc Tết bố mẹ khi ở xa',
        items: [
          '📞 Năm nay con chưa về được, con gửi lời chúc qua điện thoại: chúc bố mẹ mạnh khỏe, ăn Tết thật vui, đợi con về mình lại quây quần bên nhau.',
          '🏠 Xa nhà mới thấy mâm cơm của mẹ là ngon nhất. Con chúc bố mẹ năm Đinh Mùi 2027 bình an, ít lo nghĩ và luôn vui vẻ.',
          '🧧 Con gửi chút quà Tết thay lời thương. Chúc bố mẹ năm mới khỏe mạnh, ngủ ngon, ăn ngon và luôn cười thật nhiều.',
          '🌸 Dù ở đâu con vẫn hướng về nhà. Chúc bố mẹ một năm mới an khang, mọi việc thuận hòa, cả nhà sớm được đoàn tụ.',
          '💌 Bố mẹ ơi, năm mới con chỉ mong bố mẹ giữ gìn sức khỏe, đừng làm việc quá sức. Con hứa sẽ về thăm nhà thường xuyên hơn.',
        ],
      },
      {
        label: 'Lời chúc Tết ông bà ngắn, dễ nhớ cho trẻ em',
        items: [
          '👵 Cháu chúc ông bà sống lâu trăm tuổi, mạnh khỏe, vui vẻ ạ!',
          '🍑 Cháu chúc ông bà năm mới thật khỏe, ăn ngon ngủ ngon ạ!',
          '🎋 Cháu chúc ông bà năm mới phúc như Đông Hải, thọ tỷ Nam Sơn ạ!',
          '🧧 Cháu chúc ông bà năm mới luôn vui, cháu sẽ ngoan và học giỏi ạ!',
          '🌼 Cháu chúc bố mẹ năm mới mạnh khỏe, làm ăn phát đạt, yêu con nhiều hơn ạ!',
        ],
      },
    ],
    faq: [
      { q: 'Chúc Tết ông bà nên nói gì?', a: 'Lời chúc Tết ông bà nên ngắn, chậm rãi, tập trung vào sức khỏe và tuổi thọ, ví dụ: "Cháu chúc ông bà sống lâu trăm tuổi, mạnh khỏe, vui vẻ bên con cháu". Trẻ nhỏ có thể dùng các câu ngắn trong mục "Lời chúc Tết ông bà ngắn, dễ nhớ cho trẻ em".' },
      { q: 'Không về quê ăn Tết thì chúc bố mẹ thế nào?', a: 'Gọi điện hoặc gọi video vào sáng mùng Một, nói lời chúc sức khỏe và hẹn ngày về. Có thể sao chép một lời chúc trong mục "Chúc Tết bố mẹ khi ở xa", thêm tên bố mẹ rồi gửi qua Zalo kèm ảnh thiệp tạo ngay trên trang.' },
    ],
  },
  'ban-be': {
    who: 'bạn bè',
    intro: 'Lời chúc Tết 2027 cho bạn thân, bạn học, hội bạn cũ: có câu chân thành để gửi riêng, có câu hài hước để thả vào nhóm chat. Bấm "Chia sẻ" để gửi thẳng qua Zalo, Messenger.',
    groupLabels: {
      'Từ': 'Lời chúc Tết bạn bè ý nghĩa',
      'Thêm lời chúc hài hước và gần gũi': 'Lời chúc Tết bạn bè hài hước',
    },
    extra: [
      {
        label: 'Chúc Tết bạn thân',
        items: [
          '🤝 Năm Đinh Mùi 2027 chúc bạn thân của tôi: công việc thuận lợi, ví luôn dày, người yêu luôn chiều, và vẫn rảnh để đi cà phê với tôi.',
          '🍻 Một năm nữa lại qua, cảm ơn mày vì vẫn ở đây. Chúc năm mới mọi điều mày mong đều thành, mọi điều mày sợ đều qua.',
          '🎯 Chúc bạn năm mới làm gì cũng trúng, đi đâu cũng thuận, gặp ai cũng quý, và nhớ dành một suất lẩu cho tôi.',
          '🌱 Chúc bạn năm 2027 lớn thêm một chút, bớt lo một chút, vui hơn rất nhiều.',
          '📸 Năm mới chúc hội mình vẫn đủ người, đủ vui, đủ lý do để tụ tập. Hẹn mùng mấy gặp nhau đây?',
        ],
      },
      {
        label: 'Chúc Tết nhóm bạn, nhóm lớp',
        items: [
          '🎉 Chúc cả nhóm năm Đinh Mùi 2027: lương tăng, cân giảm, deadline lùi, tình yêu tới!',
          '🧧 Chúc anh em trong nhóm năm mới tiền vào như nước, tiền ra nhỏ giọt, gặp nhau là cười.',
          '🏫 Chúc cả lớp năm mới mạnh khỏe, thành công, và hẹn một buổi họp lớp đông đủ nhất từ trước tới giờ!',
          '🐐 Năm con Dê chúc cả nhóm "dê" dàng vượt mọi khó khăn, công việc trơn tru, tình duyên suôn sẻ.',
        ],
      },
    ],
  },
  'nguoi-yeu': {
    who: 'người yêu',
    intro: 'Lời chúc Tết 2027 cho người yêu: ngọt ngào cho bạn gái, ấm áp cho bạn trai, nhớ nhung cho người yêu ở xa và cả những câu nhẹ nhàng để gửi crush. Thêm tên người ấy rồi sao chép, chia sẻ hoặc tạo thiệp ảnh để gửi đúng lúc giao thừa.',
    groupLabels: {
      'Từ': 'Lời chúc Tết người yêu hay nhất',
      'Thêm lời chúc ngọt ngào và lãng mạn': 'Lời chúc Tết lãng mạn, ngọt ngào',
    },
    extra: [
      {
        label: 'Lời chúc Tết cho bạn gái',
        items: [
          '🌷 Năm mới chúc em luôn xinh, luôn vui và luôn để anh được là người đầu tiên chúc Tết em mỗi năm.',
          '💗 Chúc cô gái của anh năm 2027 bớt lo âu, bớt thức khuya, thêm nhiều nụ cười. Phần khó khăn cứ để anh lo.',
          '🧧 Lì xì đầu năm anh gửi em một lời hứa: năm nay anh sẽ thương em nhiều hơn năm ngoái.',
          '🌸 Xuân này có hoa mai, hoa đào, nhưng với anh đẹp nhất vẫn là em. Chúc em năm mới hạnh phúc!',
          '✨ Chúc em năm mới mọi điều ước đều thành thật, riêng điều ước có anh thì anh lo giúp em rồi.',
        ],
      },
      {
        label: 'Lời chúc Tết cho bạn trai',
        items: [
          '💙 Chúc anh năm mới công việc hanh thông, sức khỏe dồi dào và lúc nào mệt thì nhớ là còn có em.',
          '🧧 Năm Đinh Mùi chúc anh tiền vào đầy ví, việc gì cũng thuận, và năm nào cũng đón giao thừa cùng em.',
          '🌟 Cảm ơn anh vì đã ở bên em suốt một năm qua. Chúc anh năm 2027 bình an, vững vàng và luôn vui.',
          '☕ Chúc anh năm mới bớt bận rộn, bớt lo nghĩ, dành nhiều thời gian hơn cho những điều anh thích, và cho em.',
          '💪 Chúc chàng trai của em năm mới mạnh mẽ, thành công, nhưng về với em thì cứ là chính anh thôi.',
        ],
      },
      {
        label: 'Lời chúc Tết cho người yêu ở xa',
        items: [
          '🌙 Giao thừa năm nay mình không ở cạnh nhau, nhưng anh vẫn nhìn cùng một bầu trời với em. Chúc em năm mới bình an, đợi anh về.',
          '📱 Khoảng cách chỉ là con số trên bản đồ. Năm 2027 chúc mình vẫn thương nhau như thế và sớm được ở gần nhau.',
          '✈️ Chúc người thương ở xa ăn Tết thật vui, giữ ấm, ăn đủ bữa. Hết Tết mình gặp nhau nhé.',
          '💌 Năm mới em không gửi được cái ôm, đành gửi lời chúc: mong anh khỏe, mong anh vui và mong anh vẫn nhớ em.',
          '🕰️ Đồng hồ điểm 0 giờ, người đầu tiên em nghĩ tới vẫn là anh. Chúc mừng năm mới, người ở xa của em.',
        ],
      },
      {
        label: 'Lời chúc Tết gửi crush',
        items: [
          '🌼 Chúc bạn năm mới thật nhiều niềm vui. Nếu năm nay còn thiếu một người để đi chơi Tết, mình xin đăng ký nhé.',
          '😊 Năm mới chúc cậu luôn cười tươi như hôm mình gặp nhau lần đầu.',
          '🍀 Chúc cậu năm 2027 may mắn ngập tràn, và may mắn đầu tiên là nhận được tin nhắn này.',
          '🎆 Chúc mừng năm mới! Mong năm nay mình có thêm nhiều dịp được nói chuyện với cậu hơn.',
          '🧧 Lì xì đầu năm cho cậu một lời chúc: bình an, xinh đẹp và có ai đó luôn để ý đến cậu, ví dụ như mình.',
        ],
      },
      {
        label: 'Lời chúc Tết vợ chồng sắp cưới, mới cưới',
        items: [
          '💍 Cái Tết đầu tiên mình là vợ chồng. Chúc tổ ấm nhỏ của mình năm mới bình yên, đủ đầy và luôn có tiếng cười.',
          '🏡 Năm mới chúc hai đứa mình cùng nhau đi chợ Tết, cùng gói bánh, cùng về chúc Tết hai bên nội ngoại thật vui.',
          '💞 Chúc vị hôn thê của anh một năm mới hạnh phúc. Năm nay mình cùng nhau chuẩn bị cho ngày vui lớn nhé.',
        ],
      },
    ],
    faq: [
      { q: 'Nên nhắn lời chúc Tết cho người yêu lúc nào?', a: 'Thời điểm ý nghĩa nhất là đúng giao thừa (0 giờ đêm 30 Tết, năm 2027 là đêm 5/2 rạng sáng 6/2/2027) vì đó là lời chúc đầu tiên của năm mới. Nếu đang ở cạnh nhau, hãy nói trực tiếp và gửi thêm thiệp ảnh để người ấy lưu lại.' },
      { q: 'Lời chúc Tết cho người yêu ở xa nên viết thế nào?', a: 'Nói về khoảng cách một cách nhẹ nhàng, nhắc tới khoảnh khắc chung như cùng đón giao thừa và hẹn ngày gặp lại. Xem mục "Lời chúc Tết cho người yêu ở xa" để có câu mẫu, thêm tên người ấy rồi bấm Sao chép.' },
      { q: 'Có thể gửi lời chúc Tết dạng ảnh không?', a: 'Có. Bấm "Tạo thiệp" dưới mỗi lời chúc để tạo ảnh thiệp Tết Đinh Mùi 2027 có sẵn lời chúc, tên người nhận và người gửi. Chọn 4 mẫu màu và 18 kiểu chữ có dấu tiếng Việt chuẩn, chia theo phong cách Thư pháp, Hà Nội xưa, Sài Gòn xưa và Hiện đại. Trên điện thoại bấm "Chia sẻ ảnh" để gửi qua Zalo, Messenger; trên máy tính bấm "Tải ảnh".' },
    ],
  },
  'dong-nghiep': {
    who: 'đồng nghiệp',
    intro: 'Lời chúc Tết 2027 gửi đồng nghiệp, cả team và đối tác cùng công ty: lịch sự nhưng không khô cứng, có cả câu hài hước để gửi vào nhóm chat công ty trước kỳ nghỉ Tết.',
    groupLabels: {
      'Từ': 'Lời chúc Tết đồng nghiệp',
      'Lời chúc hài hước cho đồng nghiệp': 'Lời chúc Tết đồng nghiệp hài hước',
      'Lời chúc thêm cho sếp': 'Đồng nghiệp chúc Tết sếp',
    },
    extra: [
      {
        label: 'Chúc Tết cả team, nhóm chat công ty',
        items: [
          '🚀 Chúc cả team năm Đinh Mùi 2027: dự án về đích sớm, KPI vượt chỉ tiêu, thưởng Tết dày như bánh chưng!',
          '🤝 Cảm ơn mọi người vì một năm làm việc cùng nhau. Chúc cả nhà nghỉ Tết vui, về quê an toàn, ra Tết gặp lại với thật nhiều năng lượng.',
          '📈 Chúc team mình năm mới việc nhiều nhưng không quá tải, họp ít mà hiệu quả, và lương thưởng luôn đúng hẹn.',
          '🧧 Chúc anh chị em đồng nghiệp năm mới sức khỏe dồi dào, gia đình hạnh phúc, công việc thăng tiến.',
          '🐐 Năm con Dê chúc cả phòng chăm chỉ như dê leo núi: bước nào cũng chắc, càng đi càng lên cao.',
        ],
      },
    ],
  },
  'sep': {
    who: 'sếp',
    intro: 'Lời chúc Tết 2027 gửi sếp nam, sếp nữ, giám đốc và cấp trên: trang trọng, ngắn gọn, đúng mực. Phù hợp để nhắn tin riêng, viết thiệp kèm quà Tết hoặc nói trong buổi tất niên.',
    groupLabels: {
      'Sếp nam': 'Lời chúc Tết sếp nam',
      'Sếp nữ': 'Lời chúc Tết sếp nữ',
      'Lời chúc ngắn gọn': 'Lời chúc Tết sếp ngắn gọn',
      'Thông điệp thành công và thăng tiến': 'Chúc sếp thành công, thăng tiến',
    },
    extra: [
      {
        label: 'Lời chúc kèm quà Tết gửi sếp, giám đốc',
        items: [
          '🎁 Em xin gửi chút quà nhỏ thay lời cảm ơn anh/chị đã dẫn dắt em trong năm qua. Kính chúc anh/chị và gia đình năm mới an khang, thịnh vượng.',
          '🙏 Nhân dịp Xuân Đinh Mùi 2027, em kính chúc anh/chị dồi dào sức khỏe, gia đình hạnh phúc, công ty ngày càng phát triển.',
          '🌟 Cảm ơn anh/chị vì sự tin tưởng và những góp ý quý giá. Chúc anh/chị năm mới vạn sự như ý, mọi kế hoạch đều thành công.',
        ],
      },
    ],
  },
  'thay-co': {
    who: 'thầy cô',
    intro: 'Lời chúc Tết 2027 dành cho thầy cô giáo: học sinh, sinh viên và phụ huynh có thể dùng để nhắn tin, viết thiệp hoặc nói khi đến thăm nhà thầy cô dịp mùng Ba Tết ("mùng Ba Tết thầy").',
    groupLabels: {
      'Từ oneshop.vn': 'Lời chúc Tết thầy cô ý nghĩa',
      'Lời chúc thêm cho thầy cô': 'Lời chúc Tết thầy cô ngắn gọn',
    },
    extra: [
      {
        label: 'Phụ huynh chúc Tết thầy cô',
        items: [
          '🙏 Thay mặt gia đình, chúng tôi kính chúc thầy/cô năm mới sức khỏe, hạnh phúc. Cảm ơn thầy/cô đã tận tâm dạy dỗ cháu trong năm qua.',
          '🌸 Nhân dịp Tết Đinh Mùi 2027, gia đình xin gửi lời chúc thầy/cô và gia đình an khang, thịnh vượng, vạn sự như ý.',
          '📚 Kính chúc thầy/cô năm mới bình an, luôn giữ ngọn lửa nhiệt huyết với nghề. Gia đình rất biết ơn sự quan tâm của thầy/cô dành cho cháu.',
        ],
      },
      {
        label: 'Học trò cũ chúc Tết thầy cô',
        items: [
          '🎓 Đã nhiều năm rời ghế nhà trường nhưng em vẫn nhớ những bài giảng của thầy/cô. Em kính chúc thầy/cô năm mới mạnh khỏe, vui vẻ.',
          '🌱 Những gì em có hôm nay có một phần công sức của thầy/cô. Chúc thầy/cô Tết Đinh Mùi 2027 thật ấm áp bên gia đình.',
        ],
      },
    ],
  },
  'khach-hang': {
    who: 'khách hàng, đối tác',
    intro: 'Mẫu lời chúc Tết 2027 gửi khách hàng và đối tác cho doanh nghiệp, cửa hàng, người bán online: dùng cho tin nhắn Zalo OA, email, thiệp kèm quà Tết hoặc bài đăng fanpage.',
    groupLabels: {
      'Từ oneshop.vn': 'Lời chúc Tết khách hàng trang trọng',
      'Lời chúc thêm cho khách hàng': 'Lời chúc Tết khách hàng ngắn gọn',
    },
    extra: [
      {
        label: 'Lời chúc Tết cho shop online, cửa hàng',
        items: [
          '🛍️ Shop cảm ơn bạn đã đồng hành suốt năm qua! Chúc bạn và gia đình năm mới Đinh Mùi 2027 an khang, thịnh vượng, mua gì cũng hời.',
          '🧧 Cảm ơn quý khách đã tin tưởng ủng hộ. Chúc quý khách năm mới sức khỏe, bình an, làm ăn phát đạt. Hẹn gặp lại sau Tết!',
          '📦 Năm mới chúc bạn đơn nào cũng như ý, quà nào cũng đúng gu. Cảm ơn bạn đã là khách quen của shop!',
        ],
      },
      {
        label: 'Lời chúc Tết gửi đối tác',
        items: [
          '🤝 Kính gửi Quý đối tác, nhân dịp Xuân Đinh Mùi 2027, chúng tôi trân trọng cảm ơn sự hợp tác trong năm qua và kính chúc Quý đối tác một năm mới an khang, thịnh vượng.',
          '📈 Chúc Quý công ty năm mới phát triển bền vững, gặt hái nhiều thành công. Mong tiếp tục đồng hành cùng nhau trong năm 2027.',
          '🌟 Một năm hợp tác thành công là nền tảng cho năm mới rực rỡ hơn. Kính chúc Quý đối tác vạn sự hanh thông, hợp tác thắng lợi.',
        ],
      },
    ],
  },
  'chung': {
    who: 'mọi người',
    intro: 'Lời chúc Tết dùng được cho mọi người: hàng xóm, người quen, bạn bè trên mạng xã hội. Gồm lời chúc truyền thống, hiện đại, hài hước và những câu có chiều sâu để đăng status đầu năm Đinh Mùi 2027.',
    groupLabels: {
      'Lời chúc truyền thống': 'Lời chúc Tết truyền thống',
      'Lời chúc hiện đại và sáng tạo': 'Lời chúc Tết hiện đại, sáng tạo',
      'Lời chúc hài hước': 'Lời chúc Tết hài hước',
      'Lời chúc ý nghĩa sâu sắc': 'Lời chúc Tết ý nghĩa sâu sắc',
    },
    extra: [
      {
        label: 'Status, caption chúc Tết Đinh Mùi 2027',
        items: [
          '🐐 Tạm biệt Bính Ngọ, chào Đinh Mùi 2027! Chúc mọi người một năm hiền hòa, đủ đầy và bình an như chính tính cách của chú Dê.',
          '🌸 Năm mới không cần quá nhiều, chỉ cần đủ: đủ khỏe để làm, đủ tiền để sống, đủ người thương để về.',
          '🎆 Khép lại một năm nhiều cố gắng. Chúc mừng năm mới, mong 2027 nhẹ nhàng với tất cả chúng ta.',
          '🏮 Xuân Đinh Mùi gõ cửa, chúc nhà nhà an vui, người người hạnh phúc, mọi ước mong đều thành.',
          '🍃 Năm mới chúc mọi người sống chậm lại một chút, thương nhau nhiều hơn một chút.',
        ],
      },
    ],
    faq: [
      { q: 'Tết Nguyên Đán 2027 là ngày nào?', a: 'Mùng 1 Tết Đinh Mùi 2027 rơi vào thứ Bảy, ngày 6/2/2027 dương lịch. Giao thừa là đêm thứ Sáu 5/2/2027 (30 tháng Chạp năm Bính Ngọ).' },
      { q: 'Năm 2027 là năm con gì?', a: 'Năm 2027 là năm Đinh Mùi, con Dê, mệnh Thủy (Thiên Hà Thủy). Nhiều lời chúc năm nay dùng hình ảnh chú Dê hiền lành, chăm chỉ, đủ đầy.' },
    ],
  },
};

export const newCategories: WebCategoryNew[] = [
  {
    slug: 'ngan-gon',
    name: 'Ngắn gọn',
    emoji: '✏️',
    who: 'mọi người (ngắn gọn)',
    titlePhrase: 'Lời chúc Tết ngắn gọn',
    intro: 'Những lời chúc Tết 2027 ngắn gọn, chỉ một dòng, dễ nhớ để nói trực tiếp, nhắn tin SMS, ghi lên thiệp nhỏ, bao lì xì hoặc làm caption ảnh Tết.',
    groups: [
      {
        label: 'Lời chúc Tết 4 chữ, 8 chữ',
        items: [
          'An khang thịnh vượng!',
          'Vạn sự như ý!',
          'Tấn tài tấn lộc!',
          'Phát tài phát lộc!',
          'Sức khỏe dồi dào!',
          'Tiền vào như nước!',
          'Năm mới bình an!',
          'Cát tường như ý!',
          'Phúc lộc đầy nhà, an khang thịnh vượng!',
          'Xuân an khang, Tết sum vầy!',
          'Đắc lộc, đắc tài, đắc thọ!',
          'Mã đáo thành công, vạn sự hanh thông!',
        ],
      },
      {
        label: 'Lời chúc Tết một câu',
        items: [
          '🧧 Chúc mừng năm mới, chúc bạn một năm Đinh Mùi 2027 thật nhiều may mắn!',
          '🌸 Chúc cả nhà năm mới bình an, hạnh phúc và đủ đầy.',
          '🎆 Năm mới chúc bạn khỏe mạnh, vui vẻ, làm gì cũng thành công.',
          '🐐 Chúc bạn năm Dê hiền hòa, công việc hanh thông, gia đình êm ấm.',
          '✨ Chúc bạn năm mới cười nhiều hơn, lo ít hơn.',
          '🏮 Xuân sang chúc bạn vạn điều tốt lành.',
          '🍀 Chúc bạn năm 2027 gặp nhiều may mắn và người tốt.',
          '💰 Chúc năm mới tiền đầy túi, tình đầy tim.',
          '🌼 Chúc Tết vui, xuân ấm, năm mới an lành.',
          '🙏 Kính chúc anh chị năm mới an khang, thịnh vượng.',
        ],
      },
      {
        label: 'Lời chúc ghi bao lì xì',
        items: [
          '🧧 Lì xì lấy hên, chúc con năm mới ngoan ngoãn, học giỏi!',
          '🧧 Chúc cháu hay ăn chóng lớn, vâng lời ông bà cha mẹ.',
          '🧧 Tuổi mới thêm khôn, năm mới thêm vui!',
          '🧧 Chúc bé năm mới khỏe mạnh, hay cười, đáng yêu như chú Dê con.',
          '🧧 Lộc đầu năm, chúc em học hành tấn tới, đỗ đạt như ý.',
        ],
      },
    ],
    faq: [
      { q: 'Lời chúc Tết ngắn gọn nào hay nhất?', a: 'Các câu bốn chữ truyền thống như "An khang thịnh vượng", "Vạn sự như ý", "Tấn tài tấn lộc" luôn được dùng nhiều nhất vì dễ nhớ, hợp với mọi người. Muốn gần gũi hơn, chọn một câu trong mục "Lời chúc Tết một câu".' },
    ],
  },
  {
    slug: 'vo-chong',
    name: 'Vợ chồng',
    emoji: '💑',
    who: 'vợ, chồng',
    intro: 'Lời chúc Tết 2027 chồng gửi vợ, vợ gửi chồng: cảm ơn một năm cùng nhau vun vén, chúc tổ ấm năm Đinh Mùi bình yên, đủ đầy. Dùng để nhắn tin lúc giao thừa, viết thiệp kèm quà hoặc đăng ảnh gia đình.',
    groups: [
      {
        label: 'Chồng chúc Tết vợ',
        items: [
          '💐 Cảm ơn em đã lo cho cả nhà suốt một năm qua. Năm mới anh chúc vợ luôn khỏe, luôn xinh và bớt vất vả vì anh sẽ phụ em nhiều hơn.',
          '🏡 Chúc người phụ nữ của gia đình mình năm Đinh Mùi 2027 thật nhiều niềm vui, ít muộn phiền, và luôn được anh yêu như ngày đầu.',
          '🧧 Lì xì vợ yêu: một năm mới bình an, một ví tiền đầy hơn, và một người chồng biết rửa bát mà không cần nhắc.',
          '🌸 Năm mới chúc em mọi điều tốt đẹp. Có em, nhà mình mới thật sự là nhà.',
          '💞 Thêm một cái Tết bên nhau. Chúc vợ năm mới vui vẻ, khỏe mạnh, và mình cùng nhau đi qua thật nhiều cái Tết nữa.',
          '☕ Chúc vợ năm mới được ngủ nướng nhiều hơn, được đi chơi nhiều hơn và được chồng chiều nhiều hơn.',
        ],
      },
      {
        label: 'Vợ chúc Tết chồng',
        items: [
          '💙 Cảm ơn anh đã là chỗ dựa của mẹ con em suốt một năm qua. Năm mới chúc anh khỏe mạnh, công việc thuận lợi, bớt áp lực.',
          '🧧 Chúc chồng năm Đinh Mùi 2027 tiền vào như nước, việc gì cũng suôn sẻ, về nhà lúc nào cũng có cơm ngon và vợ con chờ.',
          '🌟 Năm mới chúc anh luôn vững vàng, bình an. Dù ngoài kia thế nào, nhà mình vẫn luôn ở đây.',
          '🏠 Chúc ông xã năm mới sức khỏe dồi dào, làm ăn phát đạt, và nhớ dành thời gian chơi với con nhiều hơn nhé.',
          '💕 Thêm một năm mình cùng nhau vun đắp. Chúc anh năm mới hạnh phúc, chúc nhà mình năm nay thật đầm ấm.',
          '😄 Chúc chồng năm mới lương tăng, bụng giảm, nhậu ít, thương vợ nhiều!',
        ],
      },
      {
        label: 'Lời chúc Tết cho tổ ấm nhỏ',
        items: [
          '👨‍👩‍👧 Chúc gia đình nhỏ của mình năm mới bình yên, con ngoan, bố mẹ khỏe, nhà luôn rộn tiếng cười.',
          '🏮 Năm Đinh Mùi chúc nhà mình đủ ăn, đủ mặc, đủ thương và đủ những bữa cơm có mặt cả nhà.',
          '🌱 Chúc nhà mình năm 2027 cùng nhau lớn lên: con thêm khôn, bố mẹ thêm vững, tình thương thêm đầy.',
        ],
      },
    ],
  },
  {
    slug: 'con-chau',
    name: 'Con cháu',
    emoji: '🧒',
    who: 'con cháu',
    intro: 'Lời chúc Tết ông bà, cha mẹ dành cho con cháu khi mừng tuổi, lì xì đầu năm: chúc học giỏi, ngoan ngoãn, mạnh khỏe, chúc con cháu đã đi làm thì công việc thuận lợi, sớm thành gia lập thất.',
    groups: [
      {
        label: 'Chúc Tết con cháu còn nhỏ',
        items: [
          '🧧 Ông bà mừng tuổi cháu, chúc cháu hay ăn chóng lớn, ngoan ngoãn, học giỏi.',
          '🐐 Năm con Dê chúc bé hiền như dê con, khỏe như dê núi, cười suốt cả năm.',
          '📚 Chúc con năm mới chăm học, đọc thêm nhiều sách, có thêm nhiều bạn tốt.',
          '🌟 Chúc cháu năm mới thêm một tuổi, thêm khôn, thêm ngoan, bớt mè nheo nha.',
          '🎒 Chúc con năm học mới điểm cao, thầy cô khen, bạn bè quý.',
        ],
      },
      {
        label: 'Chúc Tết con cháu đang đi học, thi cử',
        items: [
          '🎓 Chúc cháu năm 2027 học hành tấn tới, thi đâu đỗ đó, đạt được ngôi trường mình mơ ước.',
          '✍️ Năm mới chúc con giữ sức khỏe, học đều tay, kỳ thi nào cũng bình tĩnh và tự tin.',
          '🍀 Chúc em năm nay đỗ đạt như ý, ra trường sớm, tìm được công việc mình yêu thích.',
        ],
      },
      {
        label: 'Chúc Tết con cháu đã đi làm, lập gia đình',
        items: [
          '💼 Bố mẹ chúc con năm mới công việc thuận lợi, sức khỏe tốt, nhớ ăn uống đầy đủ, đừng thức khuya.',
          '🏡 Chúc các con năm mới vợ chồng hòa thuận, làm ăn khấm khá, các cháu ngoan khỏe.',
          '💍 Năm mới chúc cháu sớm tìm được một nửa của mình, năm sau ông bà được ăn cỗ cưới nhé.',
          '🧧 Chúc con năm Đinh Mùi 2027 bình an, vững vàng. Đi đâu làm gì cũng nhớ nhà vẫn luôn chờ con về.',
        ],
      },
    ],
  },
  {
    slug: 'hai-huoc',
    name: 'Hài hước',
    emoji: '😂',
    who: 'bạn bè (hài hước)',
    titlePhrase: 'Lời chúc Tết hài hước',
    intro: 'Lời chúc Tết 2027 hài hước, bá đạo để gửi bạn thân, đồng nghiệp, nhóm chat: vui nhưng không phản cảm, đọc xong ai cũng cười. Hợp nhất với người đã thân, tránh gửi cho người lớn tuổi hoặc cấp trên.',
    groups: [
      {
        label: 'Lời chúc Tết vui nhộn',
        items: [
          '😂 Chúc bạn năm mới: tiền vào nhà khó ló ra, tiền ra nhà như con gà cục tác.',
          '🤣 Chúc bạn năm 2027 ăn không béo, tiêu không hết, ngủ không ai gọi, làm không ai la.',
          '😆 Chúc bạn năm mới sáng đi làm có chỗ để xe, trưa có cơm ngon, chiều được về sớm, tối không bị ai nhắn "em ơi gấp".',
          '🐐 Năm con Dê chúc bạn "dê" dàng kiếm tiền, "dê" dàng thoát ế, "dê" dàng giảm cân!',
          '🍗 Chúc bạn Tết này ăn bánh chưng không tăng cân, ăn mứt không sâu răng, đi chúc Tết không bị hỏi bao giờ cưới.',
          '💸 Chúc bạn năm mới ví dày như bánh tét, lương tăng nhanh như giá vàng.',
          '📱 Chúc bạn năm mới ít tin nhắn đòi nợ, nhiều tin nhắn báo lương.',
          '🛌 Chúc bạn kỳ nghỉ Tết ngủ đủ, ăn đủ, chơi đủ, chỉ có tiền là... không đủ, nên lì xì tớ nhé!',
        ],
      },
      {
        label: 'Chúc Tết người còn độc thân (vui, không ác ý)',
        items: [
          '💘 Chúc bạn năm mới thoát ế thành công, Tết sau dẫn người yêu về ra mắt cả họ.',
          '😜 Năm nay ai hỏi "bao giờ cưới" thì cứ cười và đưa họ link trang này để chọn lời chúc nhé.',
          '🎯 Chúc bạn năm 2027 crush nhắn trước, người yêu cũ đi xa, người mới tới gần.',
        ],
      },
      {
        label: 'Chúc Tết đồng nghiệp hài hước',
        items: [
          '💻 Chúc đồng nghiệp năm mới bug ít, deadline xa, sếp vui, lương về đúng ngày.',
          '📅 Chúc anh em năm mới họp ít đi, nghỉ phép nhiều lên, thưởng Tết dày thêm.',
          '☕ Chúc cả team năm 2027 cà phê không thiếu, wifi không lag, máy in không kẹt giấy.',
        ],
      },
    ],
  },
  {
    slug: 'tieng-anh',
    name: 'Tiếng Anh',
    emoji: '🌏',
    who: 'bạn bè quốc tế (tiếng Anh)',
    titlePhrase: 'Lời chúc Tết bằng tiếng Anh',
    intro: 'Lời chúc Tết Âm lịch 2027 bằng tiếng Anh có kèm bản dịch tiếng Việt, để gửi bạn bè, đồng nghiệp, khách hàng nước ngoài hoặc viết thiệp song ngữ. Lưu ý: người Việt thường gọi là "Lunar New Year" hoặc "Tet Holiday" thay vì "Chinese New Year".',
    groups: [
      {
        label: 'Lời chúc Tết tiếng Anh ngắn',
        items: [
          '🧧 Happy Lunar New Year 2027! (Chúc mừng năm mới Âm lịch 2027!)',
          '🐐 Happy Year of the Goat! Wishing you peace and prosperity. (Chúc mừng năm Mùi! Chúc bạn bình an và thịnh vượng.)',
          '🌸 Wishing you a happy and healthy Tet! (Chúc bạn một cái Tết vui vẻ, khỏe mạnh!)',
          '✨ May the new year bring you joy, luck and success. (Chúc năm mới mang đến cho bạn niềm vui, may mắn và thành công.)',
          '🏮 Best wishes for a peaceful and prosperous Lunar New Year. (Chúc một năm mới bình an và thịnh vượng.)',
        ],
      },
      {
        label: 'Lời chúc Tết tiếng Anh cho đồng nghiệp, khách hàng',
        items: [
          '🤝 Thank you for your partnership this year. Wishing you and your family a prosperous Lunar New Year 2027. (Cảm ơn sự hợp tác của bạn trong năm qua. Chúc bạn và gia đình một năm mới thịnh vượng.)',
          '📈 May the Year of the Goat bring you good health, great success and many new opportunities. (Chúc năm Mùi mang đến cho bạn sức khỏe, thành công và nhiều cơ hội mới.)',
          '💼 Wishing our team a successful year ahead. Enjoy the Tet holiday with your loved ones! (Chúc cả team một năm thành công. Chúc mọi người nghỉ Tết vui vẻ bên gia đình!)',
          '🌟 Warmest wishes to you and your family for a happy Tet and a wonderful year ahead. (Chúc bạn và gia đình một cái Tết ấm áp và một năm mới tuyệt vời.)',
        ],
      },
      {
        label: 'Lời chúc Tết tiếng Anh cho người thân, người yêu',
        items: [
          '💕 Happy New Year, my love. Every year is better because you are in it. (Chúc mừng năm mới, người yêu. Mỗi năm đều tốt đẹp hơn vì có em/anh.)',
          '🏡 Wishing my family a year full of love, laughter and good health. (Chúc gia đình mình một năm tràn ngập yêu thương, tiếng cười và sức khỏe.)',
          '🌙 Even far apart, we share the same new year sky. Happy Tet! (Dù xa nhau, mình vẫn chung một bầu trời năm mới. Chúc mừng năm mới!)',
          '🎉 Cheers to new beginnings and old friends. Happy Lunar New Year! (Nâng ly cho khởi đầu mới và những người bạn cũ. Chúc mừng năm mới!)',
        ],
      },
    ],
    faq: [
      { q: '"Chúc mừng năm mới" tiếng Anh là gì?', a: '"Chúc mừng năm mới" dịch là "Happy New Year". Với Tết Âm lịch, nên dùng "Happy Lunar New Year" hoặc "Happy Tet". Năm 2027 là năm Mùi, có thể viết "Happy Year of the Goat".' },
    ],
  },
  {
    slug: 'tho-chuc-tet',
    name: 'Thơ chúc Tết',
    emoji: '📜',
    who: 'mọi người (thơ)',
    titlePhrase: 'Thơ chúc Tết',
    intro: 'Những bài thơ chúc Tết Đinh Mùi 2027 ngắn, thể lục bát và bốn chữ, viết riêng cho trang này: dễ thuộc, hợp để viết thiệp, đọc chúc Tết ông bà hoặc làm caption ảnh xuân.',
    groups: [
      {
        label: 'Thơ chúc Tết lục bát',
        items: [
          '📜 Xuân về rộn rã muôn nhà,\nCháu con kính chúc ông bà sống lâu.\nQuây quần con cháu bên nhau,\nĐinh Mùi phúc lộc theo sau mọi nhà.',
          '📜 Năm mới chúc bạn thật vui,\nCông thành danh toại, ngược xuôi thuận đường.\nNhà êm cửa ấm yêu thương,\nTiền vào đầy túi, mười phương lộc về.',
          '📜 Mai vàng nở thắm hiên nhà,\nCon mong cha mẹ chan hòa niềm vui.\nDẫu xa vẫn nhớ khôn nguôi,\nTết này gửi chút tình người về thăm.',
          '📜 Giao thừa pháo sáng bên hiên,\nChúc em năm mới bình yên trọn đầy.\nAnh mong mình mãi bên tay,\nXuân này, xuân nữa, xuân này có nhau.',
          '📜 Đinh Mùi dê nhỏ hiền ngoan,\nChúc nhà nhà được bình an đủ đầy.\nLàm ăn thuận gió xuôi mây,\nNăm mới hạnh phúc từng ngày thêm vui.',
        ],
      },
      {
        label: 'Thơ chúc Tết bốn chữ',
        items: [
          '📜 Xuân sang Tết đến,\nChúc bạn an khang.\nTiền vào rộn ràng,\nTình thêm nồng ấm.',
          '📜 Năm mới bình an,\nSức khỏe vững vàng.\nCông việc thênh thang,\nGia đình hạnh phúc.',
          '📜 Dê vàng gõ cửa,\nLộc đến đầy nhà.\nChúc ông chúc bà,\nSống lâu trăm tuổi.',
          '📜 Pháo hoa rực rỡ,\nTết đến xuân về.\nChúc bạn tràn trề,\nNiềm vui may mắn.',
        ],
      },
    ],
  },
];
