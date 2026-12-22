// Keep chapter, section and paragraph indexes stable for saved highlights.
const openings=[
  "Đôi khi, ta nhận ra mình đang giận ngay trước khi nhấn Gửi. Chỉ một thoáng ấy cũng đáng quý.",
  "Hơi thở vẫn ở đây, kể cả những lúc ta quên mất nó. Mỗi lần nhớ ra, bạn đều có thể bắt đầu lại.",
  "Bạn có thể mang điều vừa tập trên ghế vào một bước chân, một bữa cơm hay một lần ngồi nghe người thân kể chuyện.",
  "Có những ngày ta chỉ biết mình thấy “sao sao”. Đôi khi, tìm được một từ gần đúng đã là một cách chăm sóc mình.",
  "Một lời nói có thể làm ta đau trong chốc lát. Ta có thể dành cho mình thêm chút thời gian trước khi quyết định sẽ làm gì với cảm giác ấy.",
  "Bạn có nhớ lần gần đây nhất mình mải làm một việc đến quên cả nhìn đồng hồ? Có lẽ khoảnh khắc ấy đang mách bạn điều gì đó.",
  "Có khi món quà dễ chịu nhất trong một ngày khó khăn là được kể hết câu chuyện của mình, bên một người chưa vội đưa lời khuyên.",
  "Có những lúc sự quan tâm bắt đầu bằng một câu hỏi rất nhỏ. “Lúc này, mình có thể đỡ bạn phần nào?”",
  "Từ hơi thở đầu tiên đến cách ta ở bên nhau mỗi ngày, có lẽ quãng đường ấy gần hơn mình vẫn nghĩ."
]
const lessons=[
  [
    [
      "Một tin nhắn giữa buổi chiều",
      "“Vẫn chưa xong à?” Vừa đọc xong mấy chữ ấy, bạn đã thấy nóng hai má. Bạn gõ một câu thật dài để giải thích mình đã vất vả ra sao. Rồi ngón tay dừng lại trên màn hình.",
      "Trong khoảnh khắc ngắn ngủi đó, bạn chợt nhận ra mình đang sợ người khác nghĩ mình thiếu trách nhiệm. Hiểu được nỗi lo ấy, có lẽ bạn sẽ muốn hỏi xem người kia cần phần nào trước. Đó là một cách rất đời thường để bắt đầu tìm hiểu trí tuệ cảm xúc."
    ],
    [
      "Năm năng lực trong một cuộc trò chuyện",
      "Nhận ra mình đang lo là tự nhận thức. Để câu trả lời nằm yên trong bản nháp thêm một lát là tự điều chỉnh. Động lực giúp bạn nhớ đến lời hứa với người đang chờ.",
      "Rồi bạn tự hỏi, hay là chiều nay họ cũng có một cuộc hẹn gấp? Sự đồng cảm bắt đầu từ chút tò mò ấy. Kỹ năng giao tiếp giúp bạn tìm lời để cả hai cùng đi tiếp. “Mình còn hai mục nữa. Bạn cần mình gửi trước mục nào cho kịp buổi chiều?”"
    ],
    [
      "Từ chú ý đến thói quen",
      "Có ba việc ta sẽ tập dần trong những chương tới. Trước hết, mình học cách nhận ra sự chú ý đã đi đâu và đưa nó trở về. Khi đã quen, mình có thể nhìn kỹ hơn những gì đang xảy ra trong lòng. Từ đó, mình tập đón người khác bằng thiện ý, kể cả trong những ngày khá mệt.",
      "Khả năng thay đổi qua trải nghiệm, thường được gọi là tính mềm dẻo của não, là một lý do để ta kiên nhẫn với việc học. Còn trong đời thường, có một dấu hiệu gần gũi hơn để bạn nhận ra mình đang tiến bộ. Có lần nào gần đây bạn đã kịp nghe hết câu, dù rất muốn ngắt lời?"
    ],
    [
      "Trong một thoáng chờ",
      "Lần tới, khi chờ một tệp tải xuống, bạn thử để ý xem tay mình làm gì. Có khi ngón cái đã mở một ứng dụng khác từ lúc nào. Có khi bạn bắt gặp ý muốn ấy ngay khi nó vừa đến. Cả hai đều là dịp để làm quen với cách sự chú ý của mình dịch chuyển."
    ],
    [
      "Khi cơ thể lên tiếng",
      "Có người nhận ra nỗi lo ở bụng. Có người chỉ biết mình căng thẳng khi thấy hai vai đã nhô lên gần tai. Cùng một cảm giác ấy, vào một buổi chiều khác, có thể chỉ vì ta đã ngồi lâu.",
      "Bạn có thể chọn một dấu hiệu quen thuộc để lắng nghe trong cuộc trò chuyện tới. Đến cuối ngày, thử nhớ lại lúc bạn nhận ra nó. Khi ấy, bạn cần thêm thời gian, một lời giải thích, hay đơn giản là một chút nghỉ ngơi?"
    ]
  ],
  [
    [
      "Một chỗ ngồi vừa vặn",
      "Bạn thử tìm một tư thế đủ vững để cơ thể được nghỉ. Hai bàn chân có chỗ tựa, hai tay đặt nhẹ trên đùi. Nếu thấy dễ chịu, bạn có thể khép mắt hoặc để ánh nhìn dừng ở một điểm gần mình.",
      "Thử nhấc vai lên một chút rồi buông xuống. Bạn có nhận ra sự khác biệt giữa hai khoảnh khắc ấy không? Biết mình đang cảm thấy gì ngay khi điều ấy diễn ra là một cách làm quen với chánh niệm. Khi hơi buồn ngủ, bạn có thể mở mắt hoặc ngồi thẳng hơn đôi chút."
    ],
    [
      "Một lần đi xa, một lần trở về",
      "Trước khi bắt đầu, bạn có thể dành buổi tập này cho một điều mình trân trọng. Có lẽ chiều nay bạn muốn có mặt trọn vẹn hơn khi con kể chuyện ở lớp. Giờ thì thử tìm nơi bạn dễ cảm nhận hơi thở nhất, ở đầu mũi, ngực hay bụng.",
      "Một lúc sau, bạn chợt thấy mình đang nghĩ xem tối nay sẽ ăn gì. À, tâm trí vừa đi xa một chút. Bạn có thể mỉm cười với ý nghĩ ấy rồi cảm nhận lần thở tiếp theo. Vậy là bạn vừa đi trọn một vòng luyện tập."
    ],
    [
      "Chú bướm và cành cây",
      "Hãy hình dung một cành non đang đung đưa theo hơi thở của bạn. Một chú bướm nhỏ vừa đáp xuống. Cành vẫn khẽ lên xuống, còn đôi chân bé xíu của chú bướm chỉ chạm vừa đủ để ở lại.",
      "Bạn thử đặt sự chú ý lên hơi thở nhẹ như thế. Nếu thích, bạn có thể ngắm Mầm Xanh một lát rồi rời mắt khỏi màn hình. Nhịp hít vào bốn giây, thở ra sáu giây là một gợi ý. Bất cứ lúc nào, bạn cũng có thể trở về nhịp thở tự nhiên của mình."
    ],
    [
      "Khi có điều làm mình khó chịu",
      "Đầu gối hơi căng. Rồi một ý nghĩ đến, “Sao mình ngồi thiền vụng thế?”. Ngay sau đó là ý muốn đứng dậy. Bạn vừa nhận thấy ba điều khác nhau, một cảm giác trong người, cách mình đánh giá nó và điều mình muốn làm tiếp.",
      "Nếu thấy đau, bạn cứ đổi tư thế hoặc dừng lại. Với một tiếng động bất chợt, bạn có thể thử nghe âm thanh ấy từ khi vang lên đến lúc tan đi. Khi đã sẵn lòng, hãy trở về với hơi thở."
    ],
    [
      "Ở lại và nhìn rõ",
      "Có lúc ta ngồi rất yên mà mọi thứ cứ mờ đi. Lúc khác, ta nghe rõ từng âm thanh nhưng sự chú ý lại chạy từ nơi này sang nơi khác. Sự ổn định giúp ta ở lại, còn sự sáng rõ giúp ta nhận ra điều đang đổi thay. Bạn thử ở lại với một lần hít vào và để ý xem luồng khí chạm đầu mũi rõ nhất lúc nào."
    ],
    [
      "Bao lâu là vừa?",
      "Có những sáng, hai phút sau khi pha trà là khoảng thời gian dễ dành cho mình nhất. Nếu chừng ấy khiến bạn muốn trở lại vào sáng mai, cứ bắt đầu từ đó. Khi đã thấy quen, bạn có thể ngồi thêm một chút.",
      "Đôi khi, bạn sẽ thấy lòng dịu xuống. Cũng có hôm, bao nhiêu việc còn dang dở cứ lần lượt hiện ra. Nếu hôm ấy bạn nhận ra mình đang bận lòng và trở về được một lần, buổi tập đã có ý nghĩa rồi."
    ]
  ],
  [
    [
      "Từ bàn chân đến bàn tay",
      "Trên một đoạn đường bằng phẳng và an toàn, bạn thử đi chậm hơn thường lệ một chút. Vẫn mở mắt nhìn đường, bạn cảm nhận sức nặng chuyển từ chân này sang chân kia. Mỗi bước chân lại cho bạn một nơi để trở về.",
      "Trong bữa cơm, có thể nơi ấy là hơi ấm của miếng cơm đầu tiên. Khi rửa bát, đó có thể là dòng nước chảy qua kẽ tay. Bạn cứ chọn một khoảnh khắc thật quen trong ngày để làm quen với nó thêm lần nữa."
    ],
    [
      "Nghe hết một câu chuyện",
      "Khi một người bạn đang kể chuyện, đôi khi ta nghe thấy cả câu trả lời của mình ở trong đầu. Lời khuyên đã sẵn sàng, trong khi người kia vẫn còn đang tìm lời. Bạn có thể nhận ra sự nôn nóng ấy và dành thêm một chút im lặng cho họ.",
      "Nếu muốn tập cùng nhau, hai bạn chọn một chủ đề nhẹ nhàng và thống nhất rằng ai cũng có thể dừng. Một người kể, người kia nghe. Sau đó, người nghe thử nói lại điều mình hiểu để bạn mình bổ sung trước khi cả hai đổi vai."
    ],
    [
      "Một chiếc lá và cả khu vườn",
      "Bạn thử hình dung mình đang nhìn những đường gân trên một chiếc lá. Rồi tầm mắt lùi ra, đủ rộng để thấy khoảng vườn đang lay động. Chú ý tập trung và nhận biết mở cũng có thể thay phiên nhau dịu dàng như vậy.",
      "Bạn có thể bắt đầu từ cảm giác ở bàn chân, mở rộng ra toàn thân và những âm thanh xung quanh, rồi trở về bàn chân. Trong một cuộc họp, đôi khi ta cũng cần vừa nghe kỹ một ý, vừa nhận ra trong phòng còn ai đang muốn nói."
    ],
    [
      "Một cuộc hẹn nho nhỏ",
      "Nếu có một người bạn cùng tập, hai bạn có thể hẹn nhau mười lăm phút mỗi tuần. Kể nhau nghe một lần mình nhớ, một lần mình quên và một điều khiến mình bất ngờ. Trước khi chia tay, thử hỏi xem cả hai đã có đủ thời gian để nói điều mình muốn nói chưa."
    ],
    [
      "Sau những ngày bận rộn",
      "Một thói quen dễ trở thành thân thuộc hơn khi đi cùng việc mình vẫn làm. Chẳng hạn, mỗi lần đặt cốc cà phê xuống bàn, bạn dành một hơi thở để cảm nhận hai vai. Sau đó, để ý xem có điều gì dễ chịu mà bạn muốn nhớ.",
      "Nếu vài ngày trôi qua mà bạn quên mất lời hẹn ấy, hôm nay mình lại bắt đầu từ chiếc cốc. Những ngày đã tập vẫn còn trong khu vườn. Bạn cứ thong thả trở về."
    ]
  ],
  [
    [
      "Gọi tên một ngày chưa như ý",
      "Thử nhớ lại một hôm bạn về nhà với ý nghĩ “Hôm nay thật tệ”. Nếu nhìn gần hơn, có lẽ buổi sáng vẫn khá dễ chịu. Chỉ đến lúc đứng lên trình bày, bạn mới thấy vai cứng lại, giọng mình nhanh dần và nỗi lo quên ý bắt đầu xuất hiện.",
      "Nhận biết cảm xúc giúp bạn thấy điều gì đã tác động đến mình. Tự đánh giá giúp bạn nhận ra cả phần mình làm được lẫn chỗ còn lúng túng. Từ hai điều ấy, sự tự tin có chỗ để lớn lên. Bạn biết mình có thể làm gì và khi nào nên nhờ giúp đỡ."
    ],
    [
      "Đi một vòng quanh cơ thể",
      "Bạn có thể để sự chú ý chầm chậm đi qua vùng trán, hàm, cổ và hai vai. Tiếp đến là đôi tay, lưng, bụng, rồi xuống tận các ngón chân. Chỗ này ấm, chỗ kia hơi nặng. Ở vài nơi, có thể bạn chưa cảm thấy gì rõ rệt. Cứ để mọi thứ như vậy.",
      "Nếu muốn khám phá thêm, bạn thử nhớ lại một niềm vui nhỏ gần đây. Khi hình ảnh ấy hiện lên, vùng nào trong người thay đổi đầu tiên? Sau đó, bạn có thể trở về với cảm giác được chiếc ghế nâng đỡ và cảm nhận cả cơ thể cùng một lúc."
    ],
    [
      "Trang giấy để ngỏ",
      "Có những điều chỉ khi viết ra ta mới biết mình đang nghĩ đến. Bạn thử cho phép vài dòng đầu còn lộn xộn, câu sau có thể bỏ dở câu trước. Sau vài phút, đọc lại và để ý xem từ nào cứ trở đi trở lại.",
      "Chẳng hạn, bạn viết “Mọi người đều thất vọng về mình”. Điều bạn tận mắt thấy có lẽ là hai người im lặng sau phần trình bày. Còn điều họ thật sự nghĩ vẫn là một câu hỏi. Bạn có thể chia trang giấy thành ba phần, ghi điều đã xảy ra, cách mình hiểu và điều mình còn muốn hỏi."
    ],
    [
      "Khi mình chưa biết",
      "“Tôi chưa rõ vì sao việc này xảy ra. Chiều nay tôi sẽ xem lại cùng nhóm, rồi báo với bạn.” Bạn cảm thấy thế nào khi nghe một người phụ trách nói như vậy? Sự tự tin đôi khi nghe rất bình dị. Ta có thể nói rõ phần còn đang đoán và biết mình sẽ tìm đến ai để hiểu thêm."
    ],
    [
      "Một cảm xúc ghé qua",
      "“Tôi là người nóng tính” nghe như một lời kết luận đã khép lại. Còn khi nói “Tôi thấy cơn giận dâng lên lúc bị ngắt lời”, bạn có thể nhìn ra cả thời điểm, hoàn cảnh và cơ hội để lựa chọn cách đáp lại. Bạn vẫn có thể xin lỗi nếu lời mình nói đã làm ai đó buồn.",
      "Với những điều làm tốt, mình cũng có thể nhìn kỹ như vậy. Lần gần nhất bạn vượt qua một việc khó, kỹ năng nào đã giúp bạn? Ai đã ở bên bạn? Lần tới, có điều gì bạn muốn nhờ họ giúp sớm hơn?"
    ]
  ],
  [
    [
      "Trước khi đáp lời",
      "Ai đó vừa chê bản đề xuất bạn đã thức khuya để hoàn thành. Mặt nóng lên, tay siết lại. Có thể bạn muốn cãi ngay, hoặc chỉ muốn im lặng cho qua. Nhận ra phản ứng quen thuộc ấy là lúc bạn có thêm một lựa chọn.",
      "Có khi điều bạn cần nói là “Cho mình một lát để nghĩ đã nhé”. Khi quay lại, bạn có thể nhận phần mình làm chưa trọn, sửa lời hẹn cho vừa sức và nói rõ điều mình cần. Tự chủ cũng nằm trong cách ta giữ lời với nhau sau một phút bối rối."
    ],
    [
      "Nỗi khó ban đầu và điều đến sau",
      "Hẳn bạn còn nhớ cảm giác chùng xuống ngay khi phát hiện mình gửi nhầm một bản nháp. Rồi cả buổi chiều, bạn cứ hình dung từng người đang nghĩ gì về mình. Sự cố đã qua, còn câu chuyện trong đầu thì vẫn tiếp diễn.",
      "Khi nhận ra mình đang tua lại chuyện cũ, bạn thử hỏi điều gì còn có thể sửa ngay. Có lẽ bạn chỉ cần gửi lại đúng tệp và xin lỗi người nhận. Sau đó, nếu còn ngượng, cứ cho cảm giác ấy một chút thời gian để lắng xuống."
    ],
    [
      "Năm bước để có thêm lựa chọn",
      "Trong sách, cụm từ Siberian North Railroad gợi nhớ một trình tự năm bước. Dừng việc sắp làm. Thở một hơi tự nhiên. Quan sát cơ thể và ý nghĩ. Nghĩ xem điều gì thực sự quan trọng. Cuối cùng, chọn cách đáp lại mà mình muốn chịu trách nhiệm.",
      "Một cộng sự lại trễ hẹn. Bạn đặt điện thoại xuống, thở ra và nhận ra mình đang lo mất khách. Nghĩ đến điều khách cần biết lúc này, bạn nhấc máy lên với một câu hỏi khác. “Phần nào đã sẵn sàng để mình gửi trước cho khách?”"
    ],
    [
      "Ba cách dịu lại",
      "Khi cảm xúc còn mạnh, bạn có thể nhìn một vật gần mình hoặc đếm chậm vài nhịp. Khi đã dễ chịu hơn, thử xem mình còn cách hiểu nào khác về việc vừa xảy ra. Cũng có lúc bạn chỉ cần để cảm xúc đi qua một chút rồi mới hành động. Bạn có thể chọn cách hợp với mình và hẹn lúc trở lại câu chuyện còn dang dở."
    ],
    [
      "Ở bên mình khi thấy khó",
      "Có lẽ cơn giận đang nhắc bạn rằng một điều rất quý vừa bị xem nhẹ. Bạn có thể nghe lời nhắc ấy, rồi tự chọn cách bảo vệ điều mình trân trọng. Đôi khi đó là một lời đề nghị rõ ràng, đôi khi là rời khỏi một cuộc trò chuyện đang làm bạn tổn thương.",
      "Nếu một ký ức khiến bạn thấy quá sức, bạn cứ dừng bài tập, mở mắt và nhìn quanh. Cảm nhận bàn chân chạm sàn hoặc tựa lưng vào ghế. Bạn có thể bỏ qua phần này và tìm đến một người mình tin cậy khi cần."
    ]
  ],
  [
    [
      "Điều gì nuôi mình mỗi ngày?",
      "Một bữa sáng ngon lành, một buổi mải mê sửa chiếc xe cũ, một chiều đưa người thân đi khám. Mỗi việc có thể mang lại một niềm vui riêng. Có niềm vui đến ngay từ giác quan, có sự say mê khi ta dốc lòng, và có niềm vui lặng lẽ vì mình vừa làm được điều có ý nghĩa.",
      "Khi công việc trở nên nhạt nhẽo, bạn có thể thử nhìn vào ba điều. Mình được tự chọn cách làm đến đâu? Mình có đang giỏi dần lên ở một việc nào đó? Và mình có dịp gặp người được hưởng lợi từ việc này chưa?"
    ],
    [
      "Một thử thách vừa tầm",
      "Khi một việc đã quá quen, ta dễ lơ đãng. Khi có quá nhiều điều lạ cùng lúc, ta lại bận xoay xở. Ở khoảng giữa, một mục tiêu rõ ràng cùng phản hồi kịp thời có thể giúp ta đắm mình trong công việc. Cảm giác ấy thường được gọi là trạng thái dòng chảy.",
      "Bạn thử nhớ ba lần trong tuần mình thấy đầy sức sống. Có khi cả ba đều là lúc bạn giải thích một điều khó cho người mới. Nếu vậy, bạn muốn dành thêm chút thời gian nào trong tuần tới cho việc ấy?"
    ],
    [
      "Một ngày trong tương lai",
      "Thử hình dung một ngày bình thường của bạn vài năm nữa. Sáng ấy bạn thức dậy ở đâu? Bạn sẽ ngồi làm việc cùng ai, dành buổi chiều cho điều gì và muốn mang tâm trạng nào về nhà?",
      "Nếu kể ngày ấy cho một người thân, bạn thử hỏi họ nghe thấy điều gì quan trọng với bạn nhất. Biết đâu bạn nhận ra mình đang mong những bữa cơm có đủ mọi người. Tối nay, có một việc nhỏ nào bạn có thể thu xếp để gần hơn với mong ước ấy?"
    ],
    [
      "Khi chưa muốn bắt đầu",
      "Có những việc mình rất muốn làm mà bước đầu lại quá lớn. Khi ấy, thử thu nhỏ nó xuống còn năm phút. Cũng có việc ta đã làm rất thạo nhưng dần quên mất nó có ích cho ai. Một cuộc gặp với người đang dùng thành quả của bạn có thể gợi lại lý do ban đầu. Bạn thấy mình gần với trường hợp nào hơn?"
    ],
    [
      "Sau một lần được, một lần mất",
      "Khi nhớ đến một thành công nho nhỏ, hãy cho mình vài giây để tận hưởng cảm giác ấy. Rồi bạn thử cảm nhận bàn chân đang chạm đất. Lúc gặp chuyện không như ý, chỗ tựa quen thuộc này vẫn ở đó, để bạn có thể trở về trước khi nhìn lại.",
      "“Mình lúc nào cũng làm hỏng mọi việc” là một câu rất nặng để mang theo. Có lẽ điều vừa xảy ra cụ thể hơn nhiều. “Tuần này mình ước tính thiếu hai ngày cho khâu kiểm tra.” Bây giờ bạn đã có một điều để thử làm khác vào tuần sau."
    ]
  ],
  [
    [
      "Đến gần mà vẫn có chỗ cho mình",
      "Khi nghe người thân kể một chuyện buồn, có lúc ta thấy lòng mình cũng chùng xuống. Lúc khác, ta hình dung nếu ở hoàn cảnh ấy thì họ đã phải xoay xở thế nào. Cảm được một phần nỗi buồn và thử nhìn từ vị trí của họ là hai mặt của sự đồng cảm.",
      "Dẫu gần gũi đến đâu, ta vẫn có thể hiểu nhầm một ánh mắt hay một khoảng lặng. Bạn có thể hỏi khẽ “Mình thấy bạn im đi một lúc. Có điều gì bạn muốn kể thêm không?”. Và nếu chính mình đã quá mệt, bạn có thể xin hẹn một lúc khác để lắng nghe trọn vẹn hơn."
    ],
    [
      "Một điều mình và bạn cùng có",
      "Trước khi gặp một người đang bất đồng với mình, bạn thử nhớ rằng người ấy có lẽ cũng từng lo bị hiểu lầm, từng mong được ghi nhận và từng có những ngày chẳng biết phải làm sao. Trong bài tập Just Like Me, mình dành thời gian nhận ra vài nét chung bé nhỏ ấy.",
      "Từ đây, bạn có thể thử gửi một lời chúc thầm, “Mong bạn được bình an”. Đó là cách bước vào thiền tâm từ. Bạn cứ bắt đầu với người khiến mình thấy an tâm. Bạn có quyền giữ khoảng cách với người đã làm mình tổn thương."
    ],
    [
      "Lòng tin lớn lên từng chút",
      "Hãy nhớ lại một người khiến bạn thấy mình được lắng nghe. Có lẽ họ đã đợi bạn nói xong, hỏi thêm một câu rất vừa vặn, rồi để bạn sửa lại điều họ vừa hiểu. Những cử chỉ nhỏ như thế giúp lòng tin có thời gian lớn lên.",
      "Khi ai đó bảo “Tớ làm không kịp”, bạn có thể thử nói “Nghe như cậu đang thiếu thời gian và cũng hơi lo. Tớ hiểu vậy có đúng không?”. Nếu họ đáp “Thật ra tớ đang bực”, bạn vừa biết thêm một điều mà chỉ người trong cuộc mới có thể kể."
    ],
    [
      "Trước khi bước vào cuộc họp",
      "Khi còn chưa rõ đầu đuôi, bạn có thể dành chỗ cho ba khả năng. Có lẽ đôi bên cùng muốn bảo vệ một điều, người kia có lý do mình chưa biết và họ đang nhìn thấy một phần thông tin mình còn thiếu. “Bạn đang thấy rủi ro nào mà mình chưa thấy?” là một cách mở lời. Nếu có điều gây tổn hại, mình vẫn cần nói rõ và đặt giới hạn."
    ],
    [
      "Những người ở ngoài khung hình",
      "“Nhờ bản tóm tắt của bạn mà sáng nay cả nhóm đã quyết định được ngay.” Lời cảm ơn có một chi tiết cụ thể giúp người nghe biết việc mình làm đã có ích với ai và có ích thế nào.",
      "Khi một ý tưởng mãi chưa được thực hiện, bạn thử vẽ ra những người có liên quan. Ai quyết định, ai trực tiếp làm, ai sẽ chịu ảnh hưởng lâu nhất? Có thể một người rất hiểu vấn đề vẫn chưa từng được mời vào cuộc trò chuyện."
    ]
  ],
  [
    [
      "Từ thấu hiểu đến một việc có ích",
      "Bạn nhận ra đồng nghiệp đã ở lại muộn ba tối liền. Sự đồng cảm giúp bạn hình dung phần nào những ngày dài của họ. Lòng từ bi đưa bạn đến gần thêm một bước, muốn làm gì đó để họ bớt vất vả. Trước khi nhận làm thay, bạn có thể hỏi xem họ thật sự cần gì.",
      "Có thể họ chỉ cần bạn giúp chọn việc nào được phép để sang tuần. Khi cùng chịu trách nhiệm về một kết quả, ta vẫn có thể nói rõ phần chưa đạt, lắng nghe điều đang cản trở và cùng hẹn một mốc vừa sức để xem lại."
    ],
    [
      "Hai cách tập lòng từ bi",
      "Có lần nào ai đó đã làm một việc rất nhỏ khiến cả ngày của bạn nhẹ đi? Bạn thử nhớ lại cảm giác khi được giúp, rồi hình dung mình mang một chút ân cần ấy đến cho người kế tiếp. Khi mở mắt, bạn muốn làm điều gì đầu tiên?",
      "Tonglen là một cách quán tưởng đòi hỏi sự sẵn lòng. Trong bài tập nhẹ ở đây, khi hít vào, bạn chỉ nhận biết một điều khó vừa sức. Khi thở ra, bạn thầm mong người ấy được nhẹ lòng. Nếu hình ảnh ấy làm bạn nặng nề, hãy dừng lại và trở về với hơi thở quen thuộc."
    ],
    [
      "Năm điều ta thường bận lòng",
      "Khi nhận tin có thay đổi, ta thường ngầm tự hỏi “Mình còn được tôn trọng không? Sắp tới sẽ thế nào? Mình được tự quyết phần nào? Mình còn thuộc về nhóm chứ? Việc này có công bằng không?”. Năm câu hỏi ấy lần lượt gợi đến địa vị, sự chắc chắn, quyền tự chủ, sự gắn kết và tính công bằng trong mô hình SCARF.",
      "Giả sử bạn cần đổi người phụ trách một dự án. Bạn có thể báo riêng trước, nói rõ khi nào việc chuyển giao diễn ra và để người cũ chọn cách bàn giao. Hãy cùng họ xác định vai trò sắp tới và chia sẻ những tiêu chí đã dẫn đến quyết định này."
    ],
    [
      "Bên dưới một cuộc trò chuyện khó",
      "Khi hai người kể lại cùng một sự việc, mỗi người có thể nhớ một phần khác nhau. Bên dưới chuyện đã xảy ra còn có những cảm xúc chưa được nói. Sâu hơn nữa, có thể là nỗi lo “Liệu chuyện này có nghĩa là mình chẳng đủ giỏi?”.",
      "Trước khi mở lời, bạn thử nhớ xem mình mong điều gì sẽ tốt hơn sau buổi nói chuyện. Bạn có thể bắt đầu từ điều cả hai đều quan sát được. “Hai lần gần đây, chúng mình đều phải dời lịch giao hàng. Mình muốn nghe xem phía bạn đã gặp chuyện gì.”"
    ],
    [
      "Khi mình cũng sẵn lòng thay đổi",
      "Đề nghị người khác thay đổi thường dễ hơn nhận ra phần mình đã góp vào rắc rối. Bạn có thể bắt đầu bằng thiện ý, hỏi cho hiểu và cùng người kia tìm một điều để học. Nếu có nỗi giận còn vướng lại, hãy cho mình thời gian. Tha thứ là lựa chọn của bạn. Trách nhiệm sửa chữa điều đã xảy ra vẫn cần được làm rõ."
    ],
    [
      "Một lần đọc lại trước khi gửi",
      "Trong thư, người nhận khó nghe thấy giọng nói của mình. Bạn thử đọc bản nháp bằng tâm trạng của một người đang vội. Chỗ nào dễ nghe thành lời trách? Nếu bỏ đi lời đoán về động cơ của họ, bạn còn muốn nói rõ sự việc và lời đề nghị nào?",
      "Đôi khi, sau vài lượt thư, ta nhận ra cả hai đang hiểu một chữ theo hai nghĩa khác nhau. Nếu người kia thuận tiện, một cuộc gọi ngắn có thể giúp đôi bên nghe được cả sự ngập ngừng và thiện ý trong giọng nói của nhau."
    ]
  ],
  [
    [
      "Từ một lớp học ở Google",
      "Ở phần cuối cuốn sách, Chade-Meng Tan kể về mong ước góp phần vào hòa bình và hành trình đưa việc rèn luyện nội tâm vào môi trường làm việc tại Google. Điểm bắt đầu của lớp học lại rất gần với những bận tâm thường ngày của người đi làm.",
      "Có người đến vì muốn tập trung lâu hơn khi viết mã. Một thời gian sau, điều khiến họ vui có thể là một buổi tối ngồi nghe con kể chuyện mà quên hẳn chiếc điện thoại. Còn bạn, lý do khiến bạn mở cuốn sách lần đầu là gì?"
    ],
    [
      "Từ mình đến những người bên cạnh",
      "Có ba hướng bạn có thể mang theo. Tự mình trải nghiệm điều muốn chia sẻ. Tìm một cách quan sát xem nó có giúp ích thật không. Rồi mời người khác cùng thử, nếu điều ấy cũng có ý nghĩa với họ.",
      "Chẳng hạn, trong một tuần, bạn thử dừng một nhịp trước khi trả lời ở cuộc họp quen thuộc. Cuối mỗi buổi, ghi lại một lần bạn nhớ dừng hoặc một lần bạn lỡ ngắt lời. Nếu thấy thích hợp, hãy hỏi một người cùng họp xem họ có cảm thấy dễ nói hết ý hơn không."
    ],
    [
      "Một phút cho cả nhóm",
      "Bạn có thể mời mọi người dành phút đầu buổi để có mặt ở nơi mình đang ngồi. Người muốn ngồi yên có thể ngồi yên. Người khác có thể xem lại lịch hoặc ghi ra điều quan trọng nhất hôm nay. Mỗi người được tự chọn và giữ riêng trải nghiệm của mình. Sau vài buổi, hãy cùng hỏi xem cả nhóm có muốn giữ phút ấy lại không."
    ],
    [
      "Điều bạn muốn mang theo",
      "Có người sẽ giữ thói quen thở một hơi trước khi nhấc máy. Có người muốn dành thêm một phút nghe đồng nghiệp mới. Một việc mình có thể làm đều đặn, dù nhỏ đến đâu, cũng có thể khiến ngày của một người khác dễ chịu hơn.",
      "Bạn thử giở lại dòng ghi chú đầu tiên của mình. Có điều gì đã đổi khác? Điều gì vẫn làm bạn thấy khó? Nếu muốn, bạn có thể viết một lời hẹn thật nhỏ cho ngày mai. Còn bây giờ, mình cùng nghỉ một lát. Hơi thở vẫn ở đây."
    ]
  ]
]
const checks=[
 ['Một đồng nghiệp nói “Bản này khó đọc”. Bạn nóng mặt. Bạn muốn hiểu thêm điều khiến họ thấy khó đọc.','Đoán họ đang định làm bạn mất mặt.','Đợi một nhịp rồi hỏi họ thấy khó đọc ở đoạn nào.',1,'Bạn có thể nhận ra mình đang ngượng và vẫn dành chỗ để nghe người kia giải thích.'],
 ['Đang ngồi thiền, bạn chợt nhận ra mình đã nghĩ đến công việc suốt mấy phút.','Nhẹ nhàng trở về với một hơi thở.','Tập bù bằng cách ép mình thở sâu.',0,'Nhận ra và trở lại là một lượt luyện tập trọn vẹn.'],
 ['Một người bạn đang kể chuyện. Bạn bỗng nghĩ ra một lời khuyên có thể giúp họ.','Ngắt lời ngay để khỏi quên.','Nghe hết câu rồi hỏi xem bạn mình có muốn nghe gợi ý không.',1,'Lắng nghe tạo cơ hội hiểu nhu cầu trước khi đưa giải pháp.'],
 ['Câu nào giúp bạn tự đánh giá sát hơn?','Trong phần hỏi đáp, tôi bỏ sót hai ý.','Tôi chẳng có khả năng thuyết trình.',0,'Mô tả cụ thể chỉ ra bước tiếp theo, chẳng hạn ghi lại từng ý người nghe hỏi.'],
 ['Bạn bị ngắt lời hai lần. Cách nào vừa tôn trọng cảm xúc vừa đặt giới hạn?','Cười cho qua dù trong lòng rất bực.','Dừng một nhịp và xin nói hết ý trước khi nghe phản hồi.',1,'Bạn có thể giữ bình tĩnh và vẫn đưa ra một đề nghị rõ ràng.'],
 ['Một lần thử không thành. Bạn có thể kiểm chứng kết luận nào?','Tôi sẽ luôn thất bại.','Lần này tôi chưa hỏi người dùng trước khi làm.',1,'Một giả thuyết cụ thể mở ra cơ hội đổi cách thử.'],
 ['Người kia im lặng khi nghe đề xuất. Bạn muốn biết họ cảm thấy gì.','Hỏi xem họ muốn chia sẻ băn khoăn hay cần thêm thời gian.','Kết luận họ không ủng hộ mình.',0,'Hãy để người kia xác nhận hoặc sửa cách hiểu của bạn.'],
 ['Một thay đổi bất ngờ khiến nhóm lo mất quyền quyết định. Nên bắt đầu từ đâu?','Nói rõ phần bắt buộc và cho nhóm chọn cách thực hiện.','Chỉ nhắc lại rằng quyết định đã chốt.',0,'Phân biệt điều cố định với điều được lựa chọn giúp làm rõ cả sự chắc chắn lẫn quyền tự chủ.'],
 ['Bạn muốn biết thói quen dừng trước khi trả lời có giúp lắng nghe tốt hơn không.','Dựa vào tổng số phút đã thiền.','Ghi lại lần bạn ngắt lời và hỏi người cùng trò chuyện.',1,'Hành vi thực tế và phản hồi của người trong cuộc liên quan trực tiếp hơn tới kỹ năng muốn quan sát.']
]
function quiz(j){
  const [question,...rest]=checks[j]
  return `<section class=quiz id=quiz>
    <small class=eyebrow>Tự kiểm tra · Chương ${j+1}</small>
    <h2>Bạn sẽ chọn cách nào?</h2>
    <p>${question}</p>
    ${rest.slice(0,2).map((v,n)=>`<button aria-pressed=false onclick="answerQuiz(${j},${n})"><span>${n?'B':'A'}</span>${v}</button>`).join('')}
    <p id=feedback aria-live=polite></p></section>`
}
function answerQuiz(j,n){
  const q=checks[j]
  el('quiz').querySelectorAll?.('button').forEach((btn,k)=>btn.setAttribute('aria-pressed',k===n))
  el('feedback').textContent=(n===q[3]?'Đúng hướng. ':'Bạn thử nghĩ thêm về cách '+(q[3]?'B':'A')+' nhé. ')+q[4]
}
