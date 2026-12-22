// Slugs are stored in the same two private lists as earlier cards. Keep them
// stable across corrections and reordering. Only the passage is attributed.
const texts={
  ep:['Epictetus','Cẩm nang','https://classics.mit.edu/Epictetus/epicench.html'],
  sen13:['Seneca','Thư gửi Lucilius','https://en.wikisource.org/wiki/Moral_letters_to_Lucilius/Letter_13'],
  sen1:['Seneca','Thư gửi Lucilius','https://en.wikisource.org/wiki/Moral_letters_to_Lucilius/Letter_1'],
  sen2:['Seneca','Thư gửi Lucilius','https://en.wikisource.org/wiki/Moral_letters_to_Lucilius/Letter_2'],
  james:['William James','The Principles of Psychology','https://psychclassics.yorku.ca/James/Principles/prin11.htm'],
  pascal:['Blaise Pascal','Pensées','https://fr.wikisource.org/wiki/Pensées_(Pascal,_éd._Brunschvicg)/Pensées/Section_IV'],
  lao:['Lão Tử','Đạo Đức Kinh','https://en.wikisource.org/wiki/Tao_Te_Ching_(James_Legge)'],
  kong:['Khổng Tử','Luận ngữ','https://en.wikisource.org/wiki/The_Chinese_Classics/Volume_1/Confucian_Analects/II'],
  marcus:['Marcus Aurelius','Suy tưởng','https://classics.mit.edu/Antoninus/meditations.10.ten.html'],
  marcus4:['Marcus Aurelius','Suy tưởng','https://classics.mit.edu/Antoninus/meditations.4.four.html'],
  dhamma:['Kinh Pháp Cú','Dhammapada','https://www.gutenberg.org/files/2017/2017-h/2017-h.htm'],
  du:['Nguyễn Du','Truyện Kiều','https://vi.wikisource.org/wiki/Truyện_Kiều_(bản_Liễu_Văn_Ðường_1866)','Nguyên văn tiếng Việt'],
  trai:['Nguyễn Trãi','Bình Ngô đại cáo','https://vi.wikisource.org/wiki/Bình_Ngô_đại_cáo_(Ngô_Tất_Tố_dịch)','Ngô Tất Tố dịch'],
  hamlet:['William Shakespeare','Hamlet','https://www.folger.edu/explore/shakespeares-works/hamlet/read/'],
  walden:['Henry David Thoreau','Walden','https://www.gutenberg.org/files/205/205-h/205-h.htm'],
  plato:['Socrates qua lời Plato','Apology','https://classics.mit.edu/Plato/apology.html'],
  emerson:['Ralph Waldo Emerson','Self-Reliance','https://en.wikisource.org/wiki/Page:Essays_(1841).djvu/51'],
  gibran:['Kahlil Gibran','The Prophet','https://en.wikisource.org/wiki/The_Prophet_(Gibran)'],
  whitman:['Walt Whitman','Leaves of Grass','https://www.gutenberg.org/files/1322/1322-h/1322-h.htm'],
  dickens:['Charles Dickens','A Christmas Carol','https://www.gutenberg.org/files/46/46-h/46-h.htm'],
  austen:['Jane Austen','Kiêu hãnh và định kiến','https://www.gutenberg.org/files/1342/1342-h/1342-h.htm'],
  alice:['Lewis Carroll','Alice ở xứ sở thần tiên','https://www.gutenberg.org/files/11/11-h/11-h.htm'],
  keller:['Helen Keller','The Story of My Life','https://www.gutenberg.org/files/2397/2397-h/2397-h.htm'],
  wilde:['Oscar Wilde','The Happy Prince and Other Tales','https://www.gutenberg.org/files/902/902-h/902-h.htm'],
  aesop:['Aesop','Ngụ ngôn Aesop','https://www.gutenberg.org/files/21/21-h/21-h.htm'],
  cities:['Charles Dickens','Chuyện hai thành phố','https://www.gutenberg.org/files/98/98-h/98-h.htm']
}
// mood indices follow checkin.js. Source locator, translation, commentary, question.
const sayings=[
 ['attention',0,'james','Chương XI · Sự chú ý','Trải nghiệm của tôi là những gì tôi chọn chú tâm đến.','Một ngày có rất nhiều tiếng động. Tiếng báo tin nhắn thường lấn át tiếng mưa ngay ngoài hiên. Thử đổi thứ tự ấy trong một phút.','Bạn muốn dành sự chú ý của mình cho điều gì?'],
 ['suffer',1,'sen13','Thư 13 · đoạn 4','Ta thường khổ trong tưởng tượng nhiều hơn trong thực tế.','Một cuộc gặp chưa diễn ra có thể được ta sống đi sống lại cả chục lần. Thử viết riêng điều đã biết và điều mình đang đoán.','Phần nào của nỗi lo này vẫn chỉ là một dự đoán?'],
 ['water',2,'lao','Chương 8','Điều thiện cao nhất giống như nước.','Nước có ích cho cây ngay cả khi nằm lặng dưới đất. Có những việc tử tế cũng âm thầm như vậy, kể cả việc để cho mình nghỉ.','Hôm nay bạn có thể bớt gắng sức ở đâu?'],
 ['anger',3,'dhamma','Phẩm Song yếu · kệ 5','Hận thù chẳng bao giờ lắng xuống bằng hận thù.','Ta vẫn có thể đặt một giới hạn rõ ràng. Có khi câu mạnh mẽ nhất lúc này là “Mình sẽ nói tiếp khi cả hai bình tĩnh hơn”.','Bạn muốn giữ giới hạn nào mà vẫn nói được bằng giọng bình tĩnh?'],
 ['heart',4,'pascal','Phần IV · đoạn 277','Trái tim có những lý lẽ mà lý trí không biết đến.','Có thể bạn hiểu rất rõ vì sao một chuyện phải kết thúc và vẫn thấy buồn. Cả hai điều ấy đều có chỗ trong lòng mình.','Có cảm giác nào bạn muốn cho phép mình có, dù chưa giải thích được?'],
 ['tam',5,'du','Hai câu gần cuối · bản Liễu Văn Đường 1866','Thiện căn ở tại lòng ta,\nChữ Tâm kia mới bằng ba chữ tài.','Hãy nhớ về một người đã giúp bạn học điều gì đó. Có khi điều ở lại lâu nhất là cách họ đối xử với bạn khi bạn còn vụng về.','Lòng tốt của ai đã đi theo bạn đến tận hôm nay?'],
 ['study',0,'kong','Vi chính · 15','Học mà không nghĩ thì uổng công. Nghĩ mà không học thì nguy.','Ta dễ nhầm cảm giác vừa đọc một điều sáng rõ với việc mình đã hiểu nó. Thử khép trang và kể lại bằng một ví dụ của riêng bạn.','Bạn vừa học được điều gì có thể thử ngay hôm nay?'],
 ['control',1,'ep','Mục 1','Có những việc thuộc quyền ta, có những việc thì không.','Bạn có thể chuẩn bị một lời xin lỗi chân thành. Người nghe cần bao lâu để đón nhận lời ấy là chuyện của họ.','Trong chuyện đang bận lòng, việc nhỏ nào thuộc về bạn?'],
 ['rest',2,'marcus4','Quyển IV · 3','Chẳng nơi nào ta lui về được tĩnh lặng hơn trong chính tâm hồn mình.','Có thể hôm nay bạn chưa đi đâu được. Hãy thử để điện thoại nằm yên, nhìn qua cửa sổ và dành cho mình một khoảng trống nhỏ.','Đâu là nơi bạn thường tìm về khi cần yên tĩnh?'],
 ['act',3,'marcus','Quyển X · 16','Thôi bàn xem người tốt phải thế nào. Hãy là người như thế.','Khi tranh luận đến câu cuối cùng, có khi ta quên mất một việc rất nhỏ đang chờ được làm. Một lời nhận lỗi chẳng hạn.','Nếu gác cuộc tranh luận lại, bạn muốn làm gì trước tiên?'],
 ['many',4,'whitman','Song of Myself · 51','Tôi rộng lớn, trong tôi có biết bao con người.','Người hay làm chỗ dựa cho người khác cũng có những ngày cần được tựa vào ai đó. Bạn có thể dành một ghế cho cả hai phần ấy.','Phần nào trong bạn đã lâu chưa được lên tiếng?'],
 ['know',5,'lao','Chương 33','Biết người là sáng suốt. Biết mình là sáng tỏ.','Ta thường biết người thân thích uống trà thế nào. Hôm nay thử dành cùng sự tinh ý ấy để nhận ra khi nào mình cần yên tĩnh.','Gần đây bạn nhận ra điều gì mới về mình?'],
 ['examined',0,'plato','Lời tự biện của Socrates · 38a','Một đời sống không được soi xét thì không đáng sống.','Socrates nói câu này khi bảo vệ quyền đặt câu hỏi. Bạn có thể bắt đầu thật nhỏ bằng việc nhìn lại một thói quen vẫn làm mỗi sáng.','Có thói quen nào bạn muốn tự hỏi lại lý do mình giữ nó?'],
 ['trust',1,'emerson','Tiểu luận Self-Reliance','Hãy tin mình. Mỗi trái tim đều rung lên trước sợi dây sắt ấy.','Trước khi hỏi thêm một người nữa xem bạn nên làm gì, thử ghi lại lựa chọn mà mình vừa thoáng nghĩ đến.','Nếu không phải giải thích với ai, bạn sẽ chọn gì?'],
 ['price',2,'walden','Chương Economy','Cái giá của một thứ là phần đời ta phải đổi lấy nó.','Một căn phòng rộng hơn có thể đổi bằng những buổi tối về muộn hơn. Thử tính một món đồ bằng số giờ sống thay vì bằng tiền.','Bạn muốn dành lại thời gian từ khoản đánh đổi nào?'],
 ['peace',3,'trai','Phần mở đầu','Việc nhân nghĩa cốt ở yên dân,\nQuân điếu phạt trước lo trừ bạo.','Từ câu mở đầu một áng văn bàn việc nước, thử nghĩ đến phạm vi nhỏ mình đang chăm nom. Một quyết định tốt sẽ giúp ai được yên lòng?','Trong quyết định sắp tới, bạn muốn lắng nghe thêm tiếng nói của ai?'],
 ['past',4,'austen','Chương 58 · lời Elizabeth','Chỉ nghĩ về quá khứ chừng nào việc nhớ lại còn đem đến niềm vui.','Đây là lời Elizabeth trong một cuộc trò chuyện, không phải mệnh lệnh phải quên đi chuyện buồn. Bạn có thể chọn một kỷ niệm êm để ghé thăm hôm nay.','Bạn muốn nhớ lại buổi chiều nào?'],
 ['space',5,'gibran','On Marriage','Hãy để tình thân của hai người có những khoảng trời riêng.','Một buổi chiều mỗi người làm việc mình thích cũng có thể là một cách ở bên nhau. Gần gũi vẫn có chỗ cho khoảng riêng.','Khoảng riêng nào giúp bạn trở về với người thương dịu dàng hơn?'],
 ['own',0,'kong','Vi chính · 17','Biết thì nhận là biết, chưa biết thì nhận là chưa biết. Ấy là biết.','Một câu “Mình chưa rõ” có thể mở lại cuộc trò chuyện mà ta vừa vội khép bằng một câu trả lời.','Bạn muốn tìm hiểu kỹ hơn điều gì trước khi kết luận?'],
 ['lens',3,'hamlet','Hồi II · cảnh 2 · lời Hamlet','Chẳng có gì tự nó tốt hay xấu. Chính cách nghĩ khiến nó thành ra như vậy.','Đây là cách Hamlet nói về cảm giác bị giam hãm. Thử nhìn một việc nhỏ theo hai cách, trong khi vẫn tôn trọng điều đã thực sự xảy ra.','Có cách hiểu nào khác về câu nói bạn vừa nghe?']
]

// Excerpt titles are editorial. The text below each title is the excerpt.
const excerpts=[
 ['well',0,'keller','Chương IV','Một bàn tay dưới nước','Dòng nước mát tuôn lên một tay tôi. Trên tay kia, cô đánh vần từ “nước”, lúc đầu chậm rãi, rồi nhanh dần. Tôi đứng im, dồn cả sự chú ý vào chuyển động những ngón tay cô.','Khoảnh khắc học một từ mới của Helen Keller bắt đầu từ cảm giác thật trên tay. Có thứ gì thân thuộc đến mức ta chỉ còn nhớ cái tên mà quên cảm giác chạm vào nó?','Lần tới khi rửa tay, bạn nhận ra điều gì ở làn nước?'],
 ['way',1,'alice','Chương VI · Pig and Pepper','Ở ngã rẽ','“Xin bạn chỉ giúp mình, từ đây mình nên đi đường nào?”\n“Còn tùy cậu muốn đến đâu chứ,” Mèo đáp.\n“Mình chẳng bận tâm lắm chuyện đi đâu…” Alice nói.\n“Thế thì đi đường nào có khác gì nhau,” Mèo bảo.','Khi phân vân giữa hai lựa chọn, thử gác tên của chúng sang một bên. Hình dung một ngày bình thường mà bạn muốn sống, từ sáng đến tối.','Trong một ngày như thế, điều gì nhất định phải có?'],
 ['day',2,'sen1','Thư 1 · đoạn 1','Thời gian rơi qua kẽ tay','Hãy tin lời tôi. Có những khoảnh khắc bị giằng khỏi tay ta, có những khoảnh khắc bị khẽ lấy đi, lại có những khoảnh khắc cứ thế trôi khỏi tầm với.','Một buổi tối trôi qua giữa những lần “xem nốt một chút” cũng có thể là lúc mình mệt quá để biết mình muốn gì. Thử dành năm phút chỉ để nghỉ.','Có khoảng thời gian nhỏ nào bạn muốn giữ lại cho riêng mình?'],
 ['cloak',3,'aesop','The North Wind and the Sun','Chiếc áo choàng','Gió Bắc thử sức trước, thổi hết sức mình. Nhưng gió càng buốt, người lữ khách càng quấn chặt áo choàng. Cuối cùng, hết hy vọng thắng cuộc, Gió gọi Mặt Trời ra thử xem sao.','Hai bên đang thi xem ai khiến người đi đường cởi áo trước. Trong một cuộc tranh cãi, đôi khi ta cũng thổi mạnh hơn mỗi khi đối phương khép lại.','Nếu hạ giọng xuống một chút, câu đầu tiên của bạn sẽ là gì?'],
 ['seasons',4,'cities','Quyển I · Chương 1','Hai điều cùng đúng','Đó là thời tốt đẹp nhất, cũng là thời tồi tệ nhất. Đó là thời của khôn ngoan, cũng là thời của những điều dại dột.','Dickens mở chuyện bằng những điều trái ngược của cả một thời đại. Ở quy mô một đời người, một lần chuyển nhà cũng có thể mang cả hân hoan lẫn tiếc nuối.','Bạn đang mang hai cảm xúc nào tưởng như trái ngược?'],
 ['seedling',5,'lao','Chương 64','Cây vừa vòng tay ôm','Cây vừa vòng tay ôm lớn lên từ một mầm rất nhỏ. Tháp chín tầng khởi từ một ụ đất. Đường nghìn dặm bắt đầu từ một bước chân.','Khi nhìn cây cao, ta hiếm khi nghĩ đến buổi sáng đầu tiên nó vừa nhú khỏi mặt đất. Hôm nay có thể là một buổi sáng như thế.','Bạn sẵn lòng làm bước nhỏ nào, ngay cả khi chưa nhìn thấy kết quả?'],
 ['page',0,'sen2','Thư 2 · đoạn 4–5','Một điều mang theo','Sau khi lướt qua nhiều ý tưởng, hãy chọn lấy một điều để nghiền ngẫm thật kỹ trong ngày. Tôi vẫn làm như vậy. Giữa bao nhiêu điều đã đọc, tôi giữ lấy một phần cho riêng mình.','Bạn có thể dừng vuốt ngay tại đây. Thử kể lại điều vừa đọc bằng ngôn ngữ của mình, như thể đang kể cho một người bạn.','Có ý nào bạn muốn mang theo đến cuối ngày?'],
 ['child',1,'gibran','On Children','Đi cùng một đoạn','Các con đi qua bạn để đến với đời, chứ không từ bạn mà ra. Dẫu ở cùng bạn, các con vẫn không thuộc về bạn.','Chăm sóc một người đôi khi khiến ta muốn quyết định thay họ. Có thể thử hỏi họ cần mình giúp phần nào trước khi bắt tay vào làm.','Có quyết định nào bạn muốn trả lại cho người mà bạn thương?'],
 ['wood',2,'walden','Where I Lived, and What I Lived For','Vì sao tôi vào rừng','Tôi vào rừng vì muốn sống có chủ đích, chỉ đối diện với những điều cốt yếu của cuộc sống, để xem liệu mình có học được điều cuộc sống muốn dạy, và để đến lúc chết không chợt nhận ra mình chưa từng sống.','Thoreau đã chọn căn nhà bên hồ. Bạn có thể thử một phiên bản nhỏ hơn bằng cách giữ lại một giờ trống trong tuần và tự quyết định mình sẽ dùng nó thế nào.','Nếu được trả lại một giờ hôm nay, bạn sẽ làm gì?'],
 ['wall',3,'wilde','The Selfish Giant','Bức tường quanh vườn','“Ta đã ích kỷ biết bao!” người khổng lồ nói. “Giờ ta hiểu vì sao mùa xuân chẳng đến đây. Ta sẽ đặt chú bé tội nghiệp kia lên ngọn cây, rồi phá đổ bức tường. Khu vườn của ta sẽ mãi là sân chơi của trẻ nhỏ.”','Trong truyện, khu vườn đã vắng tiếng trẻ con từ khi người khổng lồ dựng tường. Điều khiến ta yêu mến ông ở đoạn này là việc ông định làm ngay sau khi nhận lỗi.','Bạn có thể sửa một điều nhỏ nào sau lần lỡ lời gần nhất?'],
 ['year',4,'dickens','Khổ thứ tư · lời Scrooge','Giữ lại một ngày','Tôi sẽ giữ Giáng sinh trong tim và cố sống với tinh thần ấy suốt cả năm. Tôi sẽ sống trong quá khứ, hiện tại và tương lai.','Sau khi nhìn lại đời mình, Scrooge mong giữ được lòng rộng rãi cả trong ngày thường. Thử nhớ một dịp đặc biệt mà bạn từng đối xử rất dịu dàng với chính mình.','Có điều tử tế nào bạn có thể lặp lại vào một ngày rất đỗi bình thường?'],
 ['music',5,'gibran','On Marriage','Giữa hai bờ','Hãy yêu nhau, nhưng đừng biến tình yêu thành dây trói. Hãy để tình yêu là biển động giữa đôi bờ tâm hồn các bạn.','Biển vừa ngăn cách vừa nối liền hai bờ. Đối với một người thân, đôi khi ta có thể giữ liên lạc bằng một tin nhắn chỉ để hỏi thăm, không đòi câu trả lời ngay.','Bạn muốn gửi lời hỏi thăm đến ai?']
]
// Original miniatures by An. No invented attribution.
const essays=[
 ['window',0,'Cửa sổ và tấm gương','Có khi ta mở điện thoại để nhìn ra thế giới, rồi dành cả buổi để soi xem mình thua kém ai.','Một người khoe chuyến đi, người khác báo tin vui. Ta ghép đỉnh cao của nhiều cuộc đời thành một ngày mẫu rồi lấy ngày thứ Ba bình thường của mình ra so. Thử trả từng khoảnh khắc về đúng cuộc đời của nó.','Ngày thứ Ba bình thường của bạn có gì đáng quý?'],
 ['future',1,'Mượn nỗi lo của ngày mai','Bạn đã từng mất ngủ vì một cuộc đối thoại mà cuối cùng chẳng hề diễn ra?','Tập dượt có ích khi nó giúp ta chuẩn bị một câu mở đầu. Đến lần thứ mười, có thể ta đang cố tìm lời bảo đảm rằng người kia sẽ hiểu. Phần ấy chỉ có thể biết khi hai người gặp nhau.','Bạn đã chuẩn bị đủ cho bước đầu tiên chưa?'],
 ['empty',2,'Chiếc ghế trống','Nếu mọi phút nghỉ đều phải làm ta giỏi hơn, ta sẽ tìm đâu ra một phút thực sự được nghỉ?','Một chiếc ghế bên hiên vẫn làm tròn việc của nó khi có người ngồi ngắm mưa suốt buổi mà chẳng nghĩ ra điều gì hay. Có những khoảng trống đáng được giữ nguyên.','Bạn muốn cho mình nghỉ điều gì trong năm phút tới?'],
 ['lastword',3,'Câu cuối cùng','Có khi ta đã được hiểu từ ba câu trước, nhưng vẫn muốn nói thêm một câu để người kia nhận thua.','Thử nhớ xem trước cuộc tranh luận, bạn mong điều gì thay đổi. Có thể bạn chỉ muốn lần sau được báo sớm hơn. Một thỏa thuận cụ thể đôi khi giúp được nhiều hơn một bản kết tội hoàn hảo.','Sau cuộc trò chuyện này, điều gì cần khác đi?'],
 ['grief',4,'Chiếc bát để dư','Có những nỗi nhớ chỉ hiện lên khi ta vô thức lấy dư một chiếc bát trước bữa cơm.','Thói quen của bàn tay đôi khi giữ hộ ta ký ức. Nếu muốn, bạn có thể dừng lại một chút và nhớ một bữa ăn từng làm mình ấm lòng. Chỉ cần nhớ được một chi tiết thôi.','Bạn còn nhớ mùi vị nào của bữa ăn ấy?'],
 ['enough',5,'Khi nào thì đủ?','Nếu mỗi lần tới gần đích, ta lại lặng lẽ dời nó ra xa, cảm giác đến nơi sẽ luôn bị hoãn.','Thử ghi lại một điều mà cách đây một năm bạn từng ước ao và hôm nay đã trở nên bình thường. Bạn vẫn có thể đi tiếp sau khi cho mình một buổi chiều để thấy vui vì đã tới đây.','Điều bình thường nào từng là ước mơ của bạn?'],
 ['choice',0,'Điều ta bỏ qua','Chọn một việc cũng là đồng ý để những việc khác đợi thêm một lát.','Bạn mở sách nhưng vẫn canh tiếng chuông tin nhắn. Có thể điều còn thiếu là một lời hẹn rõ ràng với phần việc kia. Hãy chọn lúc sẽ quay lại với nó, rồi thử đọc trọn một trang.','Trong mười phút tới, việc gì có thể chờ?'],
 ['door',1,'Một cánh cửa còn mở','Giữ mọi lựa chọn đôi khi cũng có một cái giá. Ta đứng ở hành lang quá lâu để biết bên trong căn phòng có gì.','Có những quyết định cho phép mình thử rồi quay lại. Thử học một buổi, đến thăm một nơi, hay bắt đầu một cuộc trò chuyện. Một trải nghiệm nhỏ có thể trả lời điều ta đã cân nhắc hàng tuần.','Bạn có thể thử lựa chọn nào trong phạm vi một buổi?'],
 ['pace',2,'Mùa cây bén rễ','Mặt đất trông y như hôm qua. Dưới đó, những chiếc rễ có thể đã đi xa hơn một chút.','Có đoạn học nào cũng đầy những ngày tưởng như đứng yên. Dấu hiệu đầu tiên của tiến bộ đôi khi là nhận ra mình vừa mắc một lỗi quen thuộc sớm hơn hôm qua vài giây.','Bạn đã nhận ra điều gì sớm hơn trước?'],
 ['fair',3,'Phần chìm của một lời hứa','Người nói “để mai” có thể quên ngay. Người nghe có thể để trống cả buổi mai để đợi.','Một lời hẹn chiếm chỗ trong lịch của hai người. Khi không thể giữ lời, một tin nhắn báo sớm là cách trả lại cho người kia quyền sắp xếp thời gian của họ.','Có lời hẹn nào bạn muốn làm rõ hôm nay?'],
 ['silent',4,'Ngồi cạnh nhau','Có người đến thăm, chẳng hỏi ta ổn chưa. Họ rửa chồng bát rồi ngồi xuống bên cạnh.','Trước nỗi buồn của một người, ta thường thấy mình phải nói điều gì đó sâu sắc. Nhưng đôi khi phần khó nhất là chịu được sự im lặng đủ lâu để họ biết mình vẫn ở đó.','Khi buồn, bạn muốn người bên cạnh làm gì?'],
 ['borrow',5,'Một điều được truyền tay','Bạn nhường ai đó một chỗ tránh mưa. Có lẽ bạn đã học việc ấy từ một người lạ nhiều năm trước.','Có những bài học không có tên người dạy. Ta mang chúng theo dưới dạng cách giữ cửa, để dành phần ngon, hay hạ giọng khi ai đó lúng túng.','Bạn đã học được cử chỉ dịu dàng nào từ một người khác?'],
 ['space',0,'Một khoảng chưa lấp đầy','Trong hàng đợi, bàn tay thường tìm tới điện thoại trước khi ta kịp biết mình đang chán.','Thử để lần chờ thang máy tiếp theo trôi qua trọn vẹn. Có thể bạn sẽ nghe tiếng máy chạy, thấy mình đang nghiêng về một chân, hoặc nhớ ra một điều rất riêng.','Bạn thường làm gì khi có ba mươi giây trống?'],
 ['map',1,'Tấm bản đồ cũ','Có con đường từng đưa ta về nhà an toàn, nhưng căn nhà đã chuyển đi từ lâu.','Một thói quen như luôn nhận lời có thể từng giúp bạn hòa nhập ở nơi xa lạ. Khi hoàn cảnh thay đổi, bạn được quyền thử một câu trả lời khác. Hãy bắt đầu từ một lời mời nhỏ.','Thói quen nào từng giúp bạn và giờ cần được xem lại?'],
 ['light',2,'Khi đèn phòng còn sáng','Nhiều đêm ta ngồi lại bên bàn vì chưa biết nói thế nào với một ngày còn dang dở.','Hãy viết một dòng dành cho mình sáng mai, chỉ rõ nơi cần bắt đầu tiếp. Cũng như kẹp một chiếc lá vào trang sách, dấu mốc ấy cho phép mình khép lại mà vẫn biết đường trở về.','Bạn muốn nhắn điều gì cho mình sáng mai?'],
 ['story',3,'Hai câu chuyện','“Họ chưa trả lời” và “họ coi thường mình” cách nhau cả một câu chuyện.','Câu đầu là điều có thể nhìn thấy trên màn hình. Câu sau là cách ta lấp chỗ trống. Giữa hai câu vẫn còn chỗ cho một câu hỏi, hoặc một thời hạn rõ ràng để mình thôi chờ.','Bạn biết chắc điều gì và đang suy đoán điều gì?'],
 ['photo',4,'Bức ảnh bị nhòe','Có tấm ảnh chẳng ai muốn xóa dù người trong ảnh đang cười đến nhòe cả nét.','Khi nhìn lại một ngày cũ, ta có thể yêu nhất khoảnh khắc mọi thứ tuột khỏi kế hoạch. Có lẽ một ngày hôm nay chưa trọn vẹn vẫn có một chi tiết như thế để mang theo.','Bạn muốn giữ lại chi tiết nhỏ nào của hôm nay?'],
 ['tea',5,'Ấm trà thứ hai','Có người nhớ chính xác bạn uống trà thế nào, dù chính họ chẳng bao giờ uống trà.','Hiểu một người đôi khi là để những điều bé nhỏ của họ có chỗ trong trí nhớ của mình. Nhưng khẩu vị cũng đổi. Thỉnh thoảng hỏi lại là cách mình cho người kia được khác đi.','Có điều gì bạn muốn hỏi lại một người thân?']
]

const wisdomKinds={saying:'Danh ngôn',excerpt:'Trích đoạn',essay:'Triết lý'}
const wisdomIndex=new Map()
function registerWisdom(kind,key,mood,source,part,title,passage,comment,question){
  const id=kind+'-'+key
  const [author,book,url,credit='An dịch']=texts[source]||['An','Mầm Xanh','','An viết']
  const byline=author+' · '+credit
  const preview=passage.length>106?passage.slice(0,101).replace(/\s+\S*$/u,'')+'…':passage
  const body=kind==='saying'?byline:kind==='excerpt'?'“'+preview+'”':passage
  wisdomIndex.set(id,{id,kind,mood,author,book,url,credit,part,passage,comment,question,
    title:kind==='saying'?'“'+passage+'”':title,body,byline})
}
for(const [key,m,src,part,text,note,q] of sayings)registerWisdom('saying',key,m,src,part,'',text,note,q)
for(const values of excerpts)registerWisdom('excerpt',...values)
for(const [key,m,title,text,note,q] of essays)registerWisdom('essay',key,m,null,'',title,text,note,q)
function pickWisdom(kind,seed,round,m){
  const options=[...wisdomIndex.values()].filter(c=>c.kind===kind&&(m<0||c.mood===m))
  return options[(seed+round)%options.length].id
}
function readWisdom(id){
  const c=wisdomIndex.get(id)
  const source=c.url?`<div class=sourceNote>
    <b>${esc(c.author)}</b><small>${esc(c.book)} · ${esc(c.part)}</small>
    <a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.credit)} · Xem nguồn ↗</a>
  </div>`:''
  sheet(c.kind==='saying'?'Danh ngôn':esc(c.title),`
    <div class=wisdomText>
      ${c.url?`<blockquote cite="${esc(c.url)}">“${esc(c.passage)}”</blockquote>`:`<small>Triết lý · An viết</small><p>${esc(c.passage)}</p>`}
      ${source}
      ${c.url?'<h3>Góc nhìn của An</h3>':''}
      <p>${esc(c.comment)}</p>
      <aside class=hint>${esc(c.question)}</aside>
    </div>
    <button class="wide pill" onclick="closeSheet();moodJournal(feeling,wisdomIndex.get('${id}').question)">${ic(4)} Viết suy nghĩ</button>
    <button class=wide onclick="closeSheet();breathe(0,0,feeling,30)">${ic(10)} Thở 30 giây</button>`)
}
