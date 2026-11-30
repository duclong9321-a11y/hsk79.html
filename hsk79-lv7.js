/* HSK 7–9 Mastery · 七级 (Level 7) · 依据 GF 0025-2021《国际中文教育中文水平等级标准》
 * 6 bài: 1. 社交礼仪 · 2. 科学技术 · 3. 文艺 · 4. 体育 · 5. 心理情感 · 6. 专业课程
 * Định dạng chuỗi Hán: [giản, phồn, pinyin]. Đăng ký vào window.HSK79_LESSONS (index.html tự gom lv7/lv8/lv9).
 * Audio: ./audio/{cn|tw}/{id}.mp3 — danh sách id ở khối AUDIO_MANIFEST cuối file. */
window.HSK79_LESSONS = (window.HSK79_LESSONS || []).concat([
{
id: "l01", no: 1, level: 7, icon: "🤝",
topic: ["社交礼仪", "社交禮儀", "shè jiāo lǐ yí"],
vi: "Nghi thức xã giao & giao tiếp học thuật",
genre: ["随笔", "隨筆"],
summary: "Tùy bút bàn về nghi thức trong giới học thuật: viết thư cho học giả lạ, cách bày tỏ kính trọng, phát biểu tại hội nghị và thái độ thông cảm với người khác.",
text: {
 title: ["得体的分寸：学术交往中的礼仪之道", "得體的分寸：學術交往中的禮儀之道", "dé tǐ de fēn cùn: xué shù jiāo wǎng zhōng de lǐ yí zhī dào"],
 paras: [
  { zh: ["在学术圈里，专业能力固然重要，但交往中的礼仪同样不可忽视。一封措辞得体的邮件、一次周到的会议安排，往往能让陌生的同行对你留下良好的第一印象。相反，若忽视基本礼仪，未免会让人觉得你缺乏修养，甚至影响日后的合作。",
         "在學術圈裡，專業能力固然重要，但交往中的禮儀同樣不可忽視。一封措辭得體的郵件、一次周到的會議安排，往往能讓陌生的同行對你留下良好的第一印象。相反，若忽視基本禮儀，未免會讓人覺得你缺乏修養，甚至影響日後的合作。",
         "zài xué shù quān lǐ, zhuān yè néng lì gù rán zhòng yào, dàn jiāo wǎng zhōng de lǐ yí tóng yàng bù kě hū shì. yì fēng cuò cí dé tǐ de yóu jiàn, yí cì zhōu dào de huì yì ān pái, wǎng wǎng néng ràng mò shēng de tóng háng duì nǐ liú xià liáng hǎo de dì yī yìn xiàng. xiāng fǎn, ruò hū shì jī běn lǐ yí, wèi miǎn huì ràng rén jué de nǐ quē fá xiū yǎng, shèn zhì yǐng xiǎng rì hòu de hé zuò."],
    vi: "Trong giới học thuật, năng lực chuyên môn tất nhiên quan trọng, nhưng lễ nghi trong giao tiếp cũng không thể xem nhẹ. Một bức thư lời lẽ đúng mực, một lần sắp xếp hội nghị chu đáo thường giúp những đồng nghiệp xa lạ có ấn tượng đầu tiên tốt đẹp về bạn. Ngược lại, nếu bỏ qua lễ nghi cơ bản, e rằng người khác sẽ thấy bạn thiếu tu dưỡng, thậm chí ảnh hưởng đến việc hợp tác về sau.",
    st: ["提出观点", "提出觀點"], stvi: "Mở bài: nhượng bộ bằng 固然…但…, nêu luận điểm “lễ nghi không thể xem nhẹ”, đối chiếu mặt tích cực và tiêu cực." },
  { zh: ["向素未谋面的学者请求指导时，语气尤其需要谦逊。开头应先表达敬意，简要说明自己的身份和来意，结尾不妨写上“如蒙赐教，不胜感激”。这样的表达既礼貌又不卑不亢，对方即使无法回复，也能感受到你的诚意。",
         "向素未謀面的學者請求指導時，語氣尤其需要謙遜。開頭應先表達敬意，簡要說明自己的身份和來意，結尾不妨寫上「如蒙賜教，不勝感激」。這樣的表達既禮貌又不卑不亢，對方即使無法回覆，也能感受到你的誠意。",
         "xiàng sù wèi móu miàn de xué zhě qǐng qiú zhǐ dǎo shí, yǔ qì yóu qí xū yào qiān xùn. kāi tóu yīng xiān biǎo dá jìng yì, jiǎn yào shuō míng zì jǐ de shēn fèn hé lái yì, jié wěi bù fáng xiě shàng “rú méng cì jiào, bú shèng gǎn jī”. zhè yàng de biǎo dá jì lǐ mào yòu bù bēi bú kàng, duì fāng jí shǐ wú fǎ huí fù, yě néng gǎn shòu dào nǐ de chéng yì."],
    vi: "Khi xin chỉ dẫn từ một học giả chưa từng gặp mặt, giọng điệu càng cần khiêm tốn. Phần mở đầu nên bày tỏ sự kính trọng, nói ngắn gọn thân phận và mục đích của mình; phần kết chẳng ngại viết thêm “Nếu được thầy chỉ giáo, em vô cùng biết ơn”. Cách diễn đạt như vậy vừa lịch sự vừa không tự ti cũng không kiêu ngạo; dù đối phương không thể trả lời, họ cũng cảm nhận được thành ý của bạn.",
    st: ["举例说明", "舉例說明"], stvi: "Thân bài 1: minh họa bằng tình huống viết thư, trình tự mở đầu – nội dung – kết thư; gợi ý mềm mỏng bằng 不妨." },
  { zh: ["在正式场合，礼仪还体现在细节之中。会议开幕时，主办方往往会邀请资深学者致辞；发言者应控制时间，不随意打断他人。如果对方因日程繁忙而迟迟没有回复，我们也应当学会体谅，何必为一时的沉默而耿耿于怀呢？",
         "在正式場合，禮儀還體現在細節之中。會議開幕時，主辦方往往會邀請資深學者致辭；發言者應控制時間，不隨意打斷他人。如果對方因日程繁忙而遲遲沒有回覆，我們也應當學會體諒，何必為一時的沉默而耿耿於懷呢？",
         "zài zhèng shì chǎng hé, lǐ yí hái tǐ xiàn zài xì jié zhī zhōng. huì yì kāi mù shí, zhǔ bàn fāng wǎng wǎng huì yāo qǐng zī shēn xué zhě zhì cí; fā yán zhě yīng kòng zhì shí jiān, bù suí yì dǎ duàn tā rén. rú guǒ duì fāng yīn rì chéng fán máng ér chí chí méi yǒu huí fù, wǒ men yě yīng dāng xué huì tǐ liàng, hé bì wèi yì shí de chén mò ér gěng gěng yú huái ne?"],
    vi: "Ở những trường hợp trang trọng, lễ nghi còn thể hiện trong chi tiết. Khi khai mạc hội nghị, ban tổ chức thường mời học giả lâu năm phát biểu; người phát biểu nên kiểm soát thời gian, không tùy tiện ngắt lời người khác. Nếu đối phương vì lịch trình bận rộn mà mãi chưa trả lời, chúng ta cũng nên học cách thông cảm, cần gì phải canh cánh trong lòng vì một lúc im lặng?",
    st: ["补充论证", "補充論證"], stvi: "Thân bài 2: mở rộng sang hội nghị và thái độ chờ đợi; kết đoạn bằng câu hỏi tu từ 何必…呢." },
  { zh: ["说到底，礼仪并不是繁琐的形式，而是对他人时间与劳动的尊重。一个懂得分寸、愿意体谅他人的人，往往更容易赢得信任。在日益频繁的国际学术交流中，掌握这些看似细微的规范，正是走向更广阔舞台的第一步。",
         "說到底，禮儀並不是繁瑣的形式，而是對他人時間與勞動的尊重。一個懂得分寸、願意體諒他人的人，往往更容易贏得信任。在日益頻繁的國際學術交流中，掌握這些看似細微的規範，正是走向更廣闊舞台的第一步。",
         "shuō dào dǐ, lǐ yí bìng bú shì fán suǒ de xíng shì, ér shì duì tā rén shí jiān yǔ láo dòng de zūn zhòng. yí ge dǒng de fēn cùn, yuàn yì tǐ liàng tā rén de rén, wǎng wǎng gèng róng yì yíng dé xìn rèn. zài rì yì pín fán de guó jì xué shù jiāo liú zhōng, zhǎng wò zhè xiē kàn sì xì wēi de guī fàn, zhèng shì zǒu xiàng gèng guǎng kuò wǔ tái de dì yī bù."],
    vi: "Suy cho cùng, lễ nghi không phải là hình thức rườm rà mà là sự tôn trọng thời gian và công sức của người khác. Một người biết chừng mực, sẵn lòng thông cảm cho người khác thường dễ giành được lòng tin hơn. Trong giao lưu học thuật quốc tế ngày càng thường xuyên, nắm vững những quy phạm trông có vẻ nhỏ nhặt này chính là bước đầu tiên để bước ra sân khấu rộng lớn hơn.",
    st: ["总结升华", "總結昇華"], stvi: "Kết bài: định nghĩa lại lễ nghi bằng 不是…而是…, khái quát giá trị và mở rộng tầm nhìn." }
 ]
},
vocab: [
 { w: ["礼仪", "禮儀", "lǐ yí"], pos: "名", reg: "书面语", vi: "lễ nghi, nghi thức",
   coll: [["商务礼仪", "商務禮儀", "nghi thức kinh doanh"], ["学术礼仪", "學術禮儀", "nghi thức học thuật"], ["讲究礼仪", "講究禮儀", "coi trọng lễ nghi"]],
   syn: { w: ["礼貌", "禮貌", "lǐ mào"], d: "礼仪 là hệ thống quy tắc ứng xử trong các trường hợp trang trọng (ngoại giao, học thuật, kinh doanh); 礼貌 là phép lịch sự của cá nhân trong giao tiếp thường ngày, có thể dùng như tính từ: 很有礼貌、不礼貌." },
   ex: [["在国际会议上，了解各国的礼仪习惯十分重要。", "在國際會議上，了解各國的禮儀習慣十分重要。", "zài guó jì huì yì shang, liǎo jiě gè guó de lǐ yí xí guàn shí fēn zhòng yào.", "Tại hội nghị quốc tế, hiểu tập quán lễ nghi của các nước là rất quan trọng."],
        ["学术礼仪不仅体现个人修养，也影响合作的质量。", "學術禮儀不僅體現個人修養，也影響合作的質量。", "xué shù lǐ yí bù jǐn tǐ xiàn gè rén xiū yǎng, yě yǐng xiǎng hé zuò de zhì liàng.", "Nghi thức học thuật không chỉ thể hiện tu dưỡng cá nhân mà còn ảnh hưởng đến chất lượng hợp tác."]] },
 { w: ["得体", "得體", "dé tǐ"], pos: "形", reg: "中性", vi: "đúng mực, phù hợp thân phận và hoàn cảnh",
   coll: [["言谈得体", "言談得體", "ăn nói đúng mực"], ["穿着得体", "穿著得體", "ăn mặc phù hợp"], ["得体的回应", "得體的回應", "phản hồi khéo léo"]],
   syn: { w: ["合适", "合適", "hé shì"], d: "得体 nhấn mạnh lời nói, hành vi hợp với thân phận và hoàn cảnh xã giao; 合适 là “vừa, thích hợp” nói chung (giày vừa chân, thời gian thích hợp), phạm vi rộng hơn, không mang sắc thái lễ nghi." },
   ex: [["面试时穿着得体，能给考官留下好印象。", "面試時穿著得體，能給考官留下好印象。", "miàn shì shí chuān zhuó dé tǐ, néng gěi kǎo guān liú xià hǎo yìn xiàng.", "Khi phỏng vấn ăn mặc phù hợp có thể để lại ấn tượng tốt cho giám khảo."],
        ["面对尖锐的提问，发言人作出了得体的回应。", "面對尖銳的提問，發言人作出了得體的回應。", "miàn duì jiān ruì de tí wèn, fā yán rén zuò chū le dé tǐ de huí yìng.", "Trước câu hỏi gay gắt, người phát ngôn đã có phản hồi đúng mực."]] },
 { w: ["谦逊", "謙遜", "qiān xùn"], pos: "形", reg: "书面语", vi: "khiêm tốn, nhún nhường",
   coll: [["态度谦逊", "態度謙遜", "thái độ khiêm tốn"], ["谦逊有礼", "謙遜有禮", "khiêm tốn lễ độ"], ["保持谦逊", "保持謙遜", "giữ sự khiêm nhường"]],
   syn: { w: ["谦虚", "謙虛", "qiān xū"], d: "谦逊 trang trọng, văn viết, thường miêu tả phẩm chất, phong thái của một người; 谦虚 thông dụng, dùng cả trong khẩu ngữ và lời khuyên (你太谦虚了、要谦虚学习)." },
   ex: [["这位著名学者待人十分谦逊。", "這位著名學者待人十分謙遜。", "zhè wèi zhù míng xué zhě dài rén shí fēn qiān xùn.", "Vị học giả nổi tiếng này đối xử với mọi người rất khiêm tốn."],
        ["即使取得了成绩，也应保持谦逊的态度。", "即使取得了成績，也應保持謙遜的態度。", "jí shǐ qǔ dé le chéng jì, yě yīng bǎo chí qiān xùn de tài dù.", "Dù đạt được thành tích cũng nên giữ thái độ khiêm nhường."]] },
 { w: ["赐教", "賜教", "cì jiào"], pos: "动", reg: "书面语·敬辞", vi: "chỉ giáo, ban lời dạy bảo (kính từ)",
   coll: [["敬请赐教", "敬請賜教", "kính mong chỉ giáo"], ["如蒙赐教", "如蒙賜教", "nếu được chỉ giáo"], ["不吝赐教", "不吝賜教", "không tiếc lời chỉ giáo"]],
   syn: { w: ["请教", "請教", "qǐng jiào"], d: "赐教 là kính từ, chủ thể là người khác (mong người ta chỉ dạy mình), chỉ dùng trong văn viết trang trọng; 请教 chủ thể là chính mình (我向您请教一个问题), dùng được cả trong khẩu ngữ." },
   ex: [["拙作错漏难免，敬请各位专家不吝赐教。", "拙作錯漏難免，敬請各位專家不吝賜教。", "zhuō zuò cuò lòu nán miǎn, jìng qǐng gè wèi zhuān jiā bú lìn cì jiào.", "Bài viết của tôi khó tránh sai sót, kính mong các chuyên gia không tiếc lời chỉ giáo."],
        ["如蒙赐教，学生不胜感激。", "如蒙賜教，學生不勝感激。", "rú méng cì jiào, xué sheng bú shèng gǎn jī.", "Nếu được thầy chỉ giáo, em vô cùng biết ơn."]] },
 { w: ["敬意", "敬意", "jìng yì"], pos: "名", reg: "书面语", vi: "lòng kính trọng",
   coll: [["表达敬意", "表達敬意", "bày tỏ lòng kính trọng"], ["致以敬意", "致以敬意", "gửi lời kính trọng"], ["深表敬意", "深表敬意", "vô cùng kính trọng"]],
   syn: { w: ["尊重", "尊重", "zūn zhòng"], d: "敬意 là danh từ chỉ tình cảm kính trọng, thường làm tân ngữ của 表达、致以; 尊重 là động từ/danh từ chỉ thái độ coi trọng người khác (尊重他人、尊重隐私), phạm vi rộng, không nhất thiết hàm ý kính phục." },
   ex: [["我们向长期坚守岗位的医护人员致以崇高的敬意。", "我們向長期堅守崗位的醫護人員致以崇高的敬意。", "wǒ men xiàng cháng qī jiān shǒu gǎng wèi de yī hù rén yuán zhì yǐ chóng gāo de jìng yì.", "Chúng tôi xin gửi lòng kính trọng cao cả tới các nhân viên y tế kiên trì bám trụ lâu dài."],
        ["在邮件开头表达敬意，是基本的学术礼仪。", "在郵件開頭表達敬意，是基本的學術禮儀。", "zài yóu jiàn kāi tóu biǎo dá jìng yì, shì jī běn de xué shù lǐ yí.", "Bày tỏ sự kính trọng ở đầu thư là nghi thức học thuật cơ bản."]] },
 { w: ["周到", "周到", "zhōu dào"], pos: "形", reg: "中性", vi: "chu đáo",
   coll: [["服务周到", "服務周到", "phục vụ chu đáo"], ["考虑周到", "考慮周到", "suy tính chu đáo"], ["安排周到", "安排周到", "sắp xếp chu đáo"]],
   syn: { w: ["周密", "周密", "zhōu mì"], d: "周到 nhấn mạnh sự quan tâm đầy đủ đến người khác (phục vụ, tiếp đón chu đáo); 周密 nhấn mạnh kế hoạch, suy nghĩ kín kẽ, không có sơ hở (计划周密、部署周密)." },
   ex: [["这家酒店服务周到，客人们都很满意。", "這家酒店服務周到，客人們都很滿意。", "zhè jiā jiǔ diàn fú wù zhōu dào, kè rén men dōu hěn mǎn yì.", "Khách sạn này phục vụ chu đáo, khách ai cũng rất hài lòng."],
        ["主办方考虑得很周到，连饮食禁忌都提前做了调查。", "主辦方考慮得很周到，連飲食禁忌都提前做了調查。", "zhǔ bàn fāng kǎo lǜ de hěn zhōu dào, lián yǐn shí jìn jì dōu tí qián zuò le diào chá.", "Ban tổ chức suy tính rất chu đáo, đến cả kiêng kỵ ăn uống cũng khảo sát trước."]] },
 { w: ["致辞", "致辭", "zhì cí"], pos: "动/名", reg: "书面语", vi: "phát biểu (chào mừng, khai mạc); lời phát biểu",
   coll: [["开幕致辞", "開幕致辭", "phát biểu khai mạc"], ["致辞嘉宾", "致辭嘉賓", "khách mời phát biểu"], ["新年致辞", "新年致辭", "thông điệp năm mới"]],
   syn: { w: ["演讲", "演講", "yǎn jiǎng"], d: "致辞 là bài phát biểu mang tính nghi lễ (khai mạc, chào mừng, cảm ơn), ngắn và trang trọng, không mang tân ngữ; 演讲 là diễn thuyết trình bày quan điểm trước công chúng, dài hơn, nội dung tự do." },
   ex: [["校长在开学典礼上致辞，欢迎新同学的到来。", "校長在開學典禮上致辭，歡迎新同學的到來。", "xiào zhǎng zài kāi xué diǎn lǐ shang zhì cí, huān yíng xīn tóng xué de dào lái.", "Hiệu trưởng phát biểu tại lễ khai giảng, chào đón tân sinh viên."],
        ["会议开幕时，主办方邀请了三位嘉宾致辞。", "會議開幕時，主辦方邀請了三位嘉賓致辭。", "huì yì kāi mù shí, zhǔ bàn fāng yāo qǐng le sān wèi jiā bīn zhì cí.", "Khi khai mạc hội nghị, ban tổ chức đã mời ba vị khách quý phát biểu."]] },
 { w: ["体谅", "體諒", "tǐ liàng"], pos: "动", reg: "中性", vi: "thông cảm, thấu hiểu cho hoàn cảnh người khác",
   coll: [["互相体谅", "互相體諒", "thông cảm cho nhau"], ["体谅他人", "體諒他人", "thông cảm cho người khác"], ["请多体谅", "請多體諒", "mong được thông cảm"]],
   syn: { w: ["原谅", "原諒", "yuán liàng"], d: "体谅 là đặt mình vào hoàn cảnh người khác để thông cảm (chưa chắc có lỗi); 原谅 là tha thứ cho lỗi lầm đã xảy ra." },
   ex: [["对方工作繁忙，回复慢一点也是可以体谅的。", "對方工作繁忙，回覆慢一點也是可以體諒的。", "duì fāng gōng zuò fán máng, huí fù màn yì diǎn yě shì kě yǐ tǐ liàng de.", "Đối phương công việc bận rộn, trả lời chậm một chút cũng là điều có thể thông cảm."],
        ["夫妻之间需要互相体谅，才能长久相处。", "夫妻之間需要互相體諒，才能長久相處。", "fū qī zhī jiān xū yào hù xiāng tǐ liàng, cái néng cháng jiǔ xiāng chǔ.", "Vợ chồng cần thông cảm cho nhau mới có thể sống với nhau lâu dài."]] }
],
grammar: [
 { code: "七—九 030", name: ["语气副词：不妨", "語氣副詞：不妨"], f: ["（主语）+ 不妨 + 动词（+ 一下 / 试试）", "（主語）+ 不妨 + 動詞（+ 一下 / 試試）"],
   use: "Đưa ra gợi ý nhẹ nhàng, khách quan: “cứ thử…, chẳng ngại gì…”. Hàm ý làm như vậy không có hại, có khi còn tốt. Lịch sự hơn 应该、必须, rất hợp trong giao tiếp học thuật; sau 不妨 thường là động từ khẳng định.",
   ex: [["如果一时想不出思路，不妨先把问题写下来。", "如果一時想不出思路，不妨先把問題寫下來。", "rú guǒ yì shí xiǎng bu chū sī lù, bù fáng xiān bǎ wèn tí xiě xià lái.", "Nếu nhất thời chưa nghĩ ra hướng, cứ thử viết vấn đề ra trước."],
        ["这家餐厅口碑不错，你们不妨去尝尝。", "這家餐廳口碑不錯，你們不妨去嚐嚐。", "zhè jiā cān tīng kǒu bēi bú cuò, nǐ men bù fáng qù cháng chang.", "Nhà hàng này tiếng tăm khá tốt, các bạn cứ thử đến nếm xem."],
        ["论文题目还没定的话，你不妨跟导师约个时间聊聊。", "論文題目還沒定的話，你不妨跟導師約個時間聊聊。", "lùn wén tí mù hái méi dìng de huà, nǐ bù fáng gēn dǎo shī yuē ge shí jiān liáo liao.", "Nếu chưa chốt đề tài luận văn, em cứ thử hẹn thầy hướng dẫn một buổi trò chuyện."]] },
 { code: "七—九 043", name: ["语气副词：未免", "語氣副詞：未免"], f: ["未免 + （太 / 有点儿 / 过于）+ 形容词", "未免 + （太 / 有點兒 / 過於）+ 形容詞"],
   use: "Đánh giá một việc vượt quá mức hợp lý, mang ý phê bình nhẹ, khéo léo (“e là hơi…, có phần…”). Thường đi với 太、过于、有点儿; chỉ dùng cho đánh giá không hài lòng, không dùng để khen.",
   ex: [["只凭一次考试就否定一个学生，未免太武断了。", "只憑一次考試就否定一個學生，未免太武斷了。", "zhǐ píng yí cì kǎo shì jiù fǒu dìng yí ge xué sheng, wèi miǎn tài wǔ duàn le.", "Chỉ dựa vào một lần thi mà phủ định một học sinh thì e là quá võ đoán."],
        ["这份计划的预算未免过于保守。", "這份計劃的預算未免過於保守。", "zhè fèn jì huà de yù suàn wèi miǎn guò yú bǎo shǒu.", "Ngân sách của kế hoạch này có phần quá dè dặt."],
        ["把所有责任都推给实习生，这未免说不过去吧？", "把所有責任都推給實習生，這未免說不過去吧？", "bǎ suǒ yǒu zé rèn dōu tuī gěi shí xí shēng, zhè wèi miǎn shuō bu guò qù ba?", "Đổ hết trách nhiệm cho thực tập sinh, chẳng phải e là khó chấp nhận sao?"]] },
 { code: "七—九 129", name: ["反问句：何必／何苦……呢", "反問句：何必／何苦……呢"], f: ["何必 / 何苦 + 动词短语 + 呢？", "何必 / 何苦 + 動詞短語 + 呢？"],
   use: "Câu hỏi tu từ phủ định sự cần thiết: “cần gì phải…, việc gì phải khổ…”. 何必 phủ định tính cần thiết; 何苦 nhấn mạnh việc tự chuốc khổ, có sắc thái thương cảm hoặc trách nhẹ. Sau 何必 không thêm 不.",
   ex: [["事情已经过去了，何必再耿耿于怀呢？", "事情已經過去了，何必再耿耿於懷呢？", "shì qing yǐ jīng guò qù le, hé bì zài gěng gěng yú huái ne?", "Chuyện đã qua rồi, cần gì phải canh cánh trong lòng nữa?"],
        ["大家都是为了工作，何必为一点小事伤了和气呢？", "大家都是為了工作，何必為一點小事傷了和氣呢？", "dà jiā dōu shì wèi le gōng zuò, hé bì wèi yì diǎn xiǎo shì shāng le hé qi ne?", "Mọi người đều vì công việc, việc gì phải vì chuyện nhỏ mà mất hòa khí?"],
        ["明知道不可能，你又何苦为难自己呢？", "明知道不可能，你又何苦為難自己呢？", "míng zhī dào bù kě néng, nǐ yòu hé kǔ wéi nán zì jǐ ne?", "Biết rõ là không thể, cậu việc gì phải làm khổ mình?"]] }
],
ex: {
 fill: [
  { q: ["出席正式晚宴时，穿着＿＿非常重要。", "出席正式晚宴時，穿著＿＿非常重要。", "chū xí zhèng shì wǎn yàn shí, chuān zhuó fēi cháng zhòng yào."], o: [2, 6, 3, 8], a: 2, e: "穿着得体 là kết hợp cố định (ăn mặc phù hợp hoàn cảnh)." },
  { q: ["不同国家的商务＿＿差别很大，出国前最好提前了解。", "不同國家的商務＿＿差別很大，出國前最好提前了解。", "bù tóng guó jiā de shāng wù chā bié hěn dà, chū guó qián zuì hǎo tí qián liǎo jiě."], o: [1, 5, 7, 4], a: 1, e: "商务礼仪 = nghi thức kinh doanh; danh từ 礼仪 làm trung tâm ngữ." },
  { q: ["这位老教授虽然成就卓越，却始终为人＿＿。", "這位老教授雖然成就卓越，卻始終為人＿＿。", "zhè wèi lǎo jiào shòu suī rán chéng jiù zhuó yuè, què shǐ zhōng wéi rén."], o: [3, 2, 6, 8], a: 3, e: "为人谦逊: miêu tả phẩm chất trang trọng; chuyển ý bằng 虽然…却…" },
  { q: ["学生初次投稿，文章难免粗浅，恳请各位老师不吝＿＿。", "學生初次投稿，文章難免粗淺，懇請各位老師不吝＿＿。", "xué sheng chū cì tóu gǎo, wén zhāng nán miǎn cū qiǎn, kěn qǐng gè wèi lǎo shī bú lìn."], o: [4, 7, 5, 1], a: 4, e: "不吝赐教 là kính ngữ cố định khi xin góp ý." },
  { q: ["颁奖典礼上，获奖者向自己的恩师表达了深深的＿＿。", "頒獎典禮上，獲獎者向自己的恩師表達了深深的＿＿。", "bān jiǎng diǎn lǐ shang, huò jiǎng zhě xiàng zì jǐ de ēn shī biǎo dá le shēn shēn de."], o: [5, 1, 3, 7], a: 5, e: "表达敬意: danh từ 敬意 làm tân ngữ của 表达." },
  { q: ["会务组安排得十分＿＿，每位代表一下飞机就有专人接待。", "會務組安排得十分＿＿，每位代表一下飛機就有專人接待。", "huì wù zǔ ān pái de shí fēn, měi wèi dài biǎo yí xià fēi jī jiù yǒu zhuān rén jiē dài."], o: [6, 2, 8, 3], a: 6, e: "安排得很周到: bổ ngữ trạng thái chỉ sự chu đáo với người khác." },
  { q: ["开幕式上，市长代表主办城市＿＿，欢迎各国来宾。", "開幕式上，市長代表主辦城市＿＿，歡迎各國來賓。", "kāi mù shì shang, shì zhǎng dài biǎo zhǔ bàn chéng shì, huān yíng gè guó lái bīn."], o: [7, 4, 5, 1], a: 7, e: "致辞 là phát biểu mang tính nghi lễ trong lễ khai mạc." },
  { q: ["他最近家里出了事，工作上的失误大家应该多＿＿。", "他最近家裡出了事，工作上的失誤大家應該多＿＿。", "tā zuì jìn jiā li chū le shì, gōng zuò shang de shī wù dà jiā yīng gāi duō."], o: [8, 6, 3, 2], a: 8, e: "多体谅 = thông cảm nhiều hơn cho hoàn cảnh của người khác." }
 ],
 mean: [
  { q: "Hệ thống quy tắc ứng xử, nghi lễ trong các trường hợp trang trọng (ngoại giao, học thuật).", o: [1, 5, 6, 2], a: 1, e: "礼仪 mang tính hệ thống, khác 礼貌 (phép lịch sự cá nhân)." },
  { q: "Lời nói, cách ăn mặc, hành vi phù hợp với thân phận và hoàn cảnh.", o: [2, 3, 6, 8], a: 2, e: "得体: đúng mực, hợp hoàn cảnh xã giao." },
  { q: "Khiêm tốn, nhún nhường – sắc thái trang trọng, thường dùng trong văn viết.", o: [3, 2, 8, 5], a: 3, e: "谦逊 trang trọng hơn 谦虚." },
  { q: "Kính từ: mong người khác chỉ dạy cho mình.", o: [4, 7, 1, 5], a: 4, e: "赐教 chỉ dùng cho người khác, không dùng cho bản thân." },
  { q: ["对人表示尊敬的心意。", "對人表示尊敬的心意。", "duì rén biǎo shì zūn jìng de xīn yì."], o: [5, 1, 3, 8], a: 5, e: "Định nghĩa tiếng Trung của 敬意: tấm lòng tôn kính đối với người khác." },
  { q: "Suy tính, phục vụ đầy đủ mọi mặt, không bỏ sót điều gì cho người khác.", o: [6, 2, 7, 3], a: 6, e: "周到: chu đáo (với người); 周密 thiên về kế hoạch kín kẽ." },
  { q: "Phát biểu mang tính nghi lễ tại lễ khai mạc, chào mừng.", o: [7, 4, 5, 1], a: 7, e: "致辞: phát biểu nghi lễ, ngắn và trang trọng." },
  { q: ["设身处地为别人着想，理解其难处。", "設身處地為別人著想，理解其難處。", "shè shēn chǔ dì wèi bié rén zhuó xiǎng, lǐ jiě qí nán chù."], o: [8, 6, 3, 2], a: 8, e: "Định nghĩa của 体谅: đặt mình vào vị trí người khác để hiểu khó khăn của họ." }
 ],
 syn: [
  { q: ["这孩子很有＿＿，见到长辈总是主动问好。", "這孩子很有＿＿，見到長輩總是主動問好。", "zhè hái zi hěn yǒu, jiàn dào zhǎng bèi zǒng shì zhǔ dòng wèn hǎo."], v: 1, a: "s", e: "Phép lịch sự cá nhân thường ngày → 有礼貌. 礼仪 là hệ thống nghi lễ, không nói “很有礼仪”." },
  { q: ["在答辩会上，他的回答既专业又＿＿，赢得了评委的好评。", "在答辯會上，他的回答既專業又＿＿，贏得了評委的好評。", "zài dá biàn huì shang, tā de huí dá jì zhuān yè yòu, yíng dé le píng wěi de hǎo píng."], v: 2, a: "w", e: "Lời đáp hợp thân phận, hoàn cảnh trang trọng → 得体. 合适 thiên về “vừa, thích hợp” nói chung." },
  { q: ["你太＿＿了，这篇文章写得非常好！", "你太＿＿了，這篇文章寫得非常好！", "nǐ tài le, zhè piān wén zhāng xiě de fēi cháng hǎo!"], v: 3, a: "s", e: "Lời nói thường ngày, khẩu ngữ → 谦虚 (你太谦虚了). 谦逊 trang trọng, ít dùng kiểu câu này." },
  { q: ["拙文初成，敬请各位方家不吝＿＿。", "拙文初成，敬請各位方家不吝＿＿。", "zhuō wén chū chéng, jìng qǐng gè wèi fāng jiā bú lìn."], v: 4, a: "w", e: "Chủ thể chỉ dạy là người khác + văn viết trang trọng → 赐教. 请教 có chủ thể là chính mình." },
  { q: ["请允许我代表全体同学，向辛勤付出的老师们致以诚挚的＿＿。", "請允許我代表全體同學，向辛勤付出的老師們致以誠摯的＿＿。", "qǐng yǔn xǔ wǒ dài biǎo quán tǐ tóng xué, xiàng xīn qín fù chū de lǎo shī men zhì yǐ chéng zhì de."], v: 5, a: "w", e: "致以……的敬意 là kết hợp cố định; 尊重 không đi với 致以." },
  { q: ["这次行动计划十分＿＿，每一个环节都考虑到了风险。", "這次行動計劃十分＿＿，每一個環節都考慮到了風險。", "zhè cì xíng dòng jì huà shí fēn, měi yí ge huán jié dōu kǎo lǜ dào le fēng xiǎn."], v: 6, a: "s", e: "Nói về kế hoạch kín kẽ, không sơ hở → 周密. 周到 thiên về quan tâm chu đáo tới người khác." },
  { q: ["婚礼上，新郎的父亲上台＿＿，感谢亲友们的到来。", "婚禮上，新郎的父親上台＿＿，感謝親友們的到來。", "hūn lǐ shang, xīn láng de fù qīn shàng tái, gǎn xiè qīn yǒu men de dào lái."], v: 7, a: "w", e: "Phát biểu nghi lễ ngắn, cảm ơn khách → 致辞. 演讲 là diễn thuyết trình bày quan điểm." },
  { q: ["他知道母亲的辛苦，从来不提过分的要求，非常＿＿父母。", "他知道母親的辛苦，從來不提過分的要求，非常＿＿父母。", "tā zhī dào mǔ qīn de xīn kǔ, cóng lái bù tí guò fèn de yāo qiú, fēi cháng fù mǔ."], v: 8, a: "w", e: "Thấu hiểu hoàn cảnh vất vả của cha mẹ (không có lỗi để tha thứ) → 体谅." }
 ],
 fix: [
  { q: ["他很礼仪，见到老师总是鞠躬问好。", "他很禮儀，見到老師總是鞠躬問好。", "tā hěn lǐ yí, jiàn dào lǎo shī zǒng shì jū gōng wèn hǎo."], a: ["他很懂礼仪，见到老师总是鞠躬问好。", "他很懂禮儀，見到老師總是鞠躬問好。", "tā hěn dǒng lǐ yí, jiàn dào lǎo shī zǒng shì jū gōng wèn hǎo."], v: 1, tag: "词性", e: "礼仪 là danh từ, không đứng sau phó từ mức độ 很; cần động từ: 很懂礼仪 / 很讲究礼仪." },
  { q: ["她今天穿得非常得体的衣服。", "她今天穿得非常得體的衣服。", "tā jīn tiān chuān de fēi cháng dé tǐ de yī fu."], a: ["她今天穿得非常得体。", "她今天穿得非常得體。", "tā jīn tiān chuān de fēi cháng dé tǐ."], v: 2, tag: "语法", e: "Sau bổ ngữ trạng thái 穿得非常得体 không thể thêm tân ngữ 的衣服; hoặc nói: 她今天穿了一套非常得体的衣服." },
  { q: ["这位学者为人谦逊，从不炫耀自己的成就，显得十分傲慢。", "這位學者為人謙遜，從不炫耀自己的成就，顯得十分傲慢。", "zhè wèi xué zhě wéi rén qiān xùn, cóng bú xuàn yào zì jǐ de chéng jiù, xiǎn de shí fēn ào màn."], a: ["这位学者为人谦逊，从不炫耀自己的成就，显得十分有修养。", "這位學者為人謙遜，從不炫耀自己的成就，顯得十分有修養。", "zhè wèi xué zhě wéi rén qiān xùn, cóng bú xuàn yào zì jǐ de chéng jiù, xiǎn de shí fēn yǒu xiū yǎng."], v: 3, tag: "词义", e: "谦逊 (khiêm tốn) mâu thuẫn với 傲慢 (kiêu ngạo); vế sau phải cùng chiều nghĩa." },
  { q: ["您有什么不明白的地方，我很乐意赐教。", "您有什麼不明白的地方，我很樂意賜教。", "nín yǒu shén me bù míng bai de dì fang, wǒ hěn lè yì cì jiào."], a: ["您有什么不明白的地方，我很乐意为您解答。", "您有什麼不明白的地方，我很樂意為您解答。", "nín yǒu shén me bù míng bai de dì fang, wǒ hěn lè yì wèi nín jiě dá."], v: 4, tag: "敬辞", e: "赐教 là kính từ dành cho người khác, không thể tự dùng cho mình; đổi thành 为您解答." },
  { q: ["我们向英雄们表达崇高的敬意他们。", "我們向英雄們表達崇高的敬意他們。", "wǒ men xiàng yīng xióng men biǎo dá chóng gāo de jìng yì tā men."], a: ["我们向英雄们表达崇高的敬意。", "我們向英雄們表達崇高的敬意。", "wǒ men xiàng yīng xióng men biǎo dá chóng gāo de jìng yì."], v: 5, tag: "成分多余", e: "Đối tượng đã được giới từ 向 dẫn ra, cuối câu thừa 他们." },
  { q: ["他把这次会议准备得很周到地。", "他把這次會議準備得很周到地。", "tā bǎ zhè cì huì yì zhǔn bèi de hěn zhōu dào de."], a: ["他把这次会议准备得很周到。", "他把這次會議準備得很周到。", "tā bǎ zhè cì huì yì zhǔn bèi de hěn zhōu dào."], v: 6, tag: "助词", e: "Bổ ngữ trạng thái sau 得 không kết thúc bằng trợ từ 地." },
  { q: ["校长在毕业典礼上致辞了一篇讲话。", "校長在畢業典禮上致辭了一篇講話。", "xiào zhǎng zài bì yè diǎn lǐ shang zhì cí le yì piān jiǎng huà."], a: ["校长在毕业典礼上致辞，勉励毕业生。", "校長在畢業典禮上致辭，勉勵畢業生。", "xiào zhǎng zài bì yè diǎn lǐ shang zhì cí, miǎn lì bì yè shēng."], v: 7, tag: "搭配", e: "致辞 là động từ không mang tân ngữ (bản thân đã chứa 辞); muốn có tân ngữ dùng 发表讲话." },
  { q: ["我们人手实在不够，请您原谅一下我们的难处。", "我們人手實在不夠，請您原諒一下我們的難處。", "wǒ men rén shǒu shí zài bú gòu, qǐng nín yuán liàng yí xià wǒ men de nán chù."], a: ["我们人手实在不够，请您体谅一下我们的难处。", "我們人手實在不夠，請您體諒一下我們的難處。", "wǒ men rén shǒu shí zài bú gòu, qǐng nín tǐ liàng yí xià wǒ men de nán chù."], v: 8, tag: "近义词", e: "难处 (khó khăn) cần được thông cảm chứ không phải tha thứ → 体谅. 原谅 dùng cho lỗi lầm." }
 ],
 trans: [
  { d: "vz", q: "Trong các trường hợp trang trọng, lời nói và cách ăn mặc đúng mực là một phần của lễ nghi.", a: ["在正式场合，言谈和穿着得体是礼仪的一部分。", "在正式場合，言談和穿著得體是禮儀的一部分。", "zài zhèng shì chǎng hé, yán tán hé chuān zhuó dé tǐ shì lǐ yí de yí bù fen."], kw: [1, 2] },
  { d: "zv", q: ["真正有学问的人，往往态度谦逊。", "真正有學問的人，往往態度謙遜。", "zhēn zhèng yǒu xué wen de rén, wǎng wǎng tài dù qiān xùn."], a: "Người thực sự có học vấn thường có thái độ khiêm tốn.", kw: [3], kv: ["khiêm tốn"] },
  { d: "vz", q: "Bài viết còn nhiều thiếu sót, kính mong các thầy cô chỉ giáo.", a: ["文章还有很多不足，敬请老师们赐教。", "文章還有很多不足，敬請老師們賜教。", "wén zhāng hái yǒu hěn duō bù zú, jìng qǐng lǎo shī men cì jiào."], kw: [4] },
  { d: "zv", q: ["我想借此机会，向所有帮助过我的人表达敬意。", "我想藉此機會，向所有幫助過我的人表達敬意。", "wǒ xiǎng jiè cǐ jī huì, xiàng suǒ yǒu bāng zhù guo wǒ de rén biǎo dá jìng yì."], a: "Tôi muốn nhân cơ hội này bày tỏ lòng kính trọng tới tất cả những người đã từng giúp đỡ tôi.", kw: [5], kv: ["kính trọng"] },
  { d: "vz", q: "Ban tổ chức sắp xếp rất chu đáo, các đại biểu đều cảm thấy như ở nhà.", a: ["主办方安排得非常周到，代表们都感到宾至如归。", "主辦方安排得非常周到，代表們都感到賓至如歸。", "zhǔ bàn fāng ān pái de fēi cháng zhōu dào, dài biǎo men dōu gǎn dào bīn zhì rú guī."], kw: [6] },
  { d: "zv", q: ["开幕式上，校长致辞欢迎来自世界各地的学者。", "開幕式上，校長致辭歡迎來自世界各地的學者。", "kāi mù shì shang, xiào zhǎng zhì cí huān yíng lái zì shì jiè gè dì de xué zhě."], a: "Tại lễ khai mạc, hiệu trưởng phát biểu chào mừng các học giả đến từ khắp nơi trên thế giới.", kw: [7], kv: ["phát biểu"] },
  { d: "vz", q: "Người già đi lại bất tiện, chúng ta nên thông cảm cho họ nhiều hơn.", a: ["老人行动不便，我们应该多体谅他们。", "老人行動不便，我們應該多體諒他們。", "lǎo rén xíng dòng bú biàn, wǒ men yīng gāi duō tǐ liàng tā men."], kw: [8] },
  { d: "zv", q: ["一句得体的问候，往往比昂贵的礼物更能表达敬意。", "一句得體的問候，往往比昂貴的禮物更能表達敬意。", "yí jù dé tǐ de wèn hòu, wǎng wǎng bǐ áng guì de lǐ wù gèng néng biǎo dá jìng yì."], a: "Một lời hỏi thăm đúng mực thường bày tỏ được sự kính trọng hơn cả một món quà đắt tiền.", kw: [2, 5], kv: ["đúng mực", "kính trọng"] }
 ],
 order: [
  { a: ["了解/当地的/礼仪/是/出国旅行的/基本功课", "了解/當地的/禮儀/是/出國旅行的/基本功課", "liǎo jiě dāng dì de lǐ yí shì chū guó lǚ xíng de jī běn gōng kè"], v: 1, vi: "Tìm hiểu lễ nghi địa phương là bài học cơ bản khi du lịch nước ngoài." },
  { a: ["他的/发言/既/简洁/又/得体", "他的/發言/既/簡潔/又/得體", "tā de fā yán jì jiǎn jié yòu dé tǐ"], v: 2, vi: "Bài phát biểu của anh ấy vừa ngắn gọn vừa đúng mực." },
  { a: ["越是/有成就的人/往往/越/谦逊", "越是/有成就的人/往往/越/謙遜", "yuè shì yǒu chéng jiù de rén wǎng wǎng yuè qiān xùn"], v: 3, vi: "Người càng có thành tựu thường càng khiêm tốn." },
  { a: ["敬请/各位专家/不吝/赐教", "敬請/各位專家/不吝/賜教", "jìng qǐng gè wèi zhuān jiā bú lìn cì jiào"], v: 4, vi: "Kính mong các chuyên gia không tiếc lời chỉ giáo." },
  { a: ["我们/向/志愿者们/致以/诚挚的/敬意", "我們/向/志願者們/致以/誠摯的/敬意", "wǒ men xiàng zhì yuàn zhě men zhì yǐ chéng zhì de jìng yì"], v: 5, vi: "Chúng tôi xin gửi lòng kính trọng chân thành tới các tình nguyện viên." },
  { a: ["这家/酒店的/服务/非常/周到", "這家/酒店的/服務/非常/周到", "zhè jiā jiǔ diàn de fú wù fēi cháng zhōu dào"], v: 6, vi: "Dịch vụ của khách sạn này rất chu đáo." },
  { a: ["主办方/邀请/市长/在开幕式上/致辞", "主辦方/邀請/市長/在開幕式上/致辭", "zhǔ bàn fāng yāo qǐng shì zhǎng zài kāi mù shì shang zhì cí"], v: 7, vi: "Ban tổ chức mời thị trưởng phát biểu tại lễ khai mạc." },
  { a: ["同事之间/应该/学会/互相/体谅", "同事之間/應該/學會/互相/體諒", "tóng shì zhī jiān yīng gāi xué huì hù xiāng tǐ liàng"], v: 8, vi: "Giữa đồng nghiệp nên học cách thông cảm cho nhau." }
 ]
},
test: {
 listen: {
  lec: { title: "Tin tức: Công bố cẩm nang nghi thức hội nghị học thuật quốc tế",
   zh: ["本台消息，中国高等教育学会近日发布了《国际学术会议礼仪指南》。指南建议，参会者应提前熟悉会议议程，发言时严格控制时间，提问时先简要介绍自己的姓名和单位。指南还特别提醒，交换名片时应双手递接，与外国学者交流时要尊重对方的文化习惯。专家表示，得体的礼仪不仅关乎个人形象，也影响着一个国家学术界的整体声誉。",
        "本台消息，中國高等教育學會近日發布了《國際學術會議禮儀指南》。指南建議，參會者應提前熟悉會議議程，發言時嚴格控制時間，提問時先簡要介紹自己的姓名和單位。指南還特別提醒，交換名片時應雙手遞接，與外國學者交流時要尊重對方的文化習慣。專家表示，得體的禮儀不僅關乎個人形象，也影響著一個國家學術界的整體聲譽。",
        "běn tái xiāo xi, zhōng guó gāo děng jiào yù xué huì jìn rì fā bù le 《guó jì xué shù huì yì lǐ yí zhǐ nán》. zhǐ nán jiàn yì, cān huì zhě yīng tí qián shú xī huì yì yì chéng, fā yán shí yán gé kòng zhì shí jiān, tí wèn shí xiān jiǎn yào jiè shào zì jǐ de xìng míng hé dān wèi. zhǐ nán hái tè bié tí xǐng, jiāo huàn míng piàn shí yīng shuāng shǒu dì jiē, yǔ wài guó xué zhě jiāo liú shí yào zūn zhòng duì fāng de wén huà xí guàn. zhuān jiā biǎo shì, dé tǐ de lǐ yí bù jǐn guān hū gè rén xíng xiàng, yě yǐng xiǎng zhe yí ge guó jiā xué shù jiè de zhěng tǐ shēng yù."] },
  dlg: { title: ["学术对话：第一次参加国际会议", "學術對話：第一次參加國際會議"], lines: [
   ["female", "王老师，下周我第一次参加国际会议，提问的时候需要注意什么？", "王老師，下週我第一次參加國際會議，提問的時候需要注意什麼？", "wáng lǎo shī, xià zhōu wǒ dì yī cì cān jiā guó jì huì yì, tí wèn de shí hou xū yào zhù yì shén me?"],
   ["male", "首先要简单介绍自己，比如学校和专业，然后再提出问题。", "首先要簡單介紹自己，比如學校和專業，然後再提出問題。", "shǒu xiān yào jiǎn dān jiè shào zì jǐ, bǐ rú xué xiào hé zhuān yè, rán hòu zài tí chū wèn tí."],
   ["female", "如果我不同意报告人的观点，可以直接说出来吗？", "如果我不同意報告人的觀點，可以直接說出來嗎？", "rú guǒ wǒ bù tóng yì bào gào rén de guān diǎn, kě yǐ zhí jiē shuō chū lái ma?"],
   ["male", "可以，但语气要谦逊。你不妨先肯定对方的研究，再提出自己的疑问。", "可以，但語氣要謙遜。你不妨先肯定對方的研究，再提出自己的疑問。", "kě yǐ, dàn yǔ qì yào qiān xùn. nǐ bù fáng xiān kěn dìng duì fāng de yán jiū, zài tí chū zì jǐ de yí wèn."],
   ["female", "提问的时间有限制吗？", "提問的時間有限制嗎？", "tí wèn de shí jiān yǒu xiàn zhì ma?"],
   ["male", "一般控制在一分钟以内，问题要具体，千万别长篇大论。", "一般控制在一分鐘以內，問題要具體，千萬別長篇大論。", "yì bān kòng zhì zài yì fēn zhōng yǐ nèi, wèn tí yào jù tǐ, qiān wàn bié cháng piān dà lùn."],
   ["female", "会后想跟报告人继续交流，会不会太冒昧？", "會後想跟報告人繼續交流，會不會太冒昧？", "huì hòu xiǎng gēn bào gào rén jì xù jiāo liú, huì bu huì tài mào mèi?"],
   ["male", "不会。会后主动请教很正常，记得交换联系方式，回去以后再发邮件表示感谢。", "不會。會後主動請教很正常，記得交換聯繫方式，回去以後再發郵件表示感謝。", "bú huì. huì hòu zhǔ dòng qǐng jiào hěn zhèng cháng, jì de jiāo huàn lián xì fāng shì, huí qù yǐ hòu zài fā yóu jiàn biǎo shì gǎn xiè."]
  ] },
  qs: [
   { q: ["根据新闻，提问时应该先做什么？", "根據新聞，提問時應該先做什麼？", "gēn jù xīn wén, tí wèn shí yīng gāi xiān zuò shén me?"], o: [["简要介绍自己的姓名和单位", "簡要介紹自己的姓名和單位"], ["双手递上名片", "雙手遞上名片"], ["肯定报告人的研究", "肯定報告人的研究"], ["熟悉会议议程", "熟悉會議議程"]], a: 0, e: "Bản tin: 提问时先简要介绍自己的姓名和单位." },
   { q: ["专家认为得体的礼仪还会影响什么？", "專家認為得體的禮儀還會影響什麼？", "zhuān jiā rèn wéi dé tǐ de lǐ yí hái huì yǐng xiǎng shén me?"], o: [["会议的议程", "會議的議程"], ["一个国家学术界的整体声誉", "一個國家學術界的整體聲譽"], ["名片的设计", "名片的設計"], ["外国学者的习惯", "外國學者的習慣"]], a: 1, e: "不仅关乎个人形象，也影响着一个国家学术界的整体声誉." },
   { q: ["不同意报告人的观点时，老师建议怎么做？", "不同意報告人的觀點時，老師建議怎麼做？", "bù tóng yì bào gào rén de guān diǎn shí, lǎo shī jiàn yì zěn me zuò?"], o: [["直接批评对方", "直接批評對方"], ["保持沉默", "保持沉默"], ["先肯定对方的研究，再提出疑问", "先肯定對方的研究，再提出疑問"], ["会后写信反对", "會後寫信反對"]], a: 2, e: "你不妨先肯定对方的研究，再提出自己的疑问." },
   { q: ["关于会后交流，老师的看法是：", "關於會後交流，老師的看法是：", "guān yú huì hòu jiāo liú, lǎo shī de kàn fǎ shì:"], o: [["太冒昧，最好不要", "太冒昧，最好不要"], ["很正常，应交换联系方式并发邮件致谢", "很正常，應交換聯繫方式並發郵件致謝"], ["只能在会场内交流", "只能在會場內交流"], ["必须由导师陪同", "必須由導師陪同"]], a: 1, e: "会后主动请教很正常，记得交换联系方式，回去以后再发邮件表示感谢." }
  ]
 },
 speak: {
  read: 3,
  tips: "Nhấn mạnh cặp đối lập 并不是…而是…; ngắt nhịp sau 分寸 và 他人的人; câu cuối đọc chậm, lên giọng nhẹ ở 第一步.",
  prompt: ["你认为在跨文化交流中，最重要的礼仪是什么？请结合自己的经历谈谈。", "你認為在跨文化交流中，最重要的禮儀是什麼？請結合自己的經歷談談。", "nǐ rèn wéi zài kuà wén huà jiāo liú zhōng, zuì zhòng yào de lǐ yí shì shén me? qǐng jié hé zì jǐ de jīng lì tán tan."],
  pvi: "Theo bạn, trong giao lưu xuyên văn hóa, lễ nghi quan trọng nhất là gì? Hãy liên hệ trải nghiệm bản thân (1–2 phút).",
  outline: ["Nêu quan điểm: lễ nghi quan trọng nhất là gì (tôn trọng / lắng nghe / đúng giờ…).", "Kể một trải nghiệm cụ thể (thành công hoặc thất bại).", "Rút ra bài học, dùng 不妨 hoặc 何必…呢.", "Kết luận: lễ nghi là sự tôn trọng chứ không phải hình thức."],
  kw: [["礼仪", "禮儀"], ["得体", "得體"], ["谦逊", "謙遜"], ["体谅", "體諒"], ["尊重", "尊重"], ["文化", "文化"], ["不妨", "不妨"], ["信任", "信任"]],
  model: ["我认为，跨文化交流中最重要的礼仪是尊重对方的习惯。去年我参加了一个国际交流项目，第一次和日本同学合作时，我说话太直接，对方显得有些拘束。后来我才明白，在不熟悉的文化中，不妨先观察，再调整自己的表达方式。说话得体、态度谦逊，并且懂得体谅别人的难处，比任何华丽的语言都更能赢得信任。",
          "我認為，跨文化交流中最重要的禮儀是尊重對方的習慣。去年我參加了一個國際交流項目，第一次和日本同學合作時，我說話太直接，對方顯得有些拘束。後來我才明白，在不熟悉的文化中，不妨先觀察，再調整自己的表達方式。說話得體、態度謙遜，並且懂得體諒別人的難處，比任何華麗的語言都更能贏得信任。",
          "wǒ rèn wéi, kuà wén huà jiāo liú zhōng zuì zhòng yào de lǐ yí shì zūn zhòng duì fāng de xí guàn. qù nián wǒ cān jiā le yí ge guó jì jiāo liú xiàng mù, dì yī cì hé rì běn tóng xué hé zuò shí, wǒ shuō huà tài zhí jiē, duì fāng xiǎn de yǒu xiē jū shù. hòu lái wǒ cái míng bai, zài bù shú xī de wén huà zhōng, bù fáng xiān guān chá, zài tiáo zhěng zì jǐ de biǎo dá fāng shì. shuō huà dé tǐ, tài dù qiān xùn, bìng qiě dǒng de tǐ liàng bié rén de nán chù, bǐ rèn hé huá lì de yǔ yán dōu gèng néng yíng dé xìn rèn."]
 },
 read: {
  title: ["中国人的“客套话”", "中國人的「客套話」"],
  paras: [
   ["初到中国的外国留学生，常常对中国人的“客套话”感到困惑。别人称赞你的中文好，你若只回答“谢谢”，似乎不够谦逊；中国人更习惯说“哪里哪里”或“您过奖了”。主人送客时说“慢走”，并不是真的要客人走得慢，而是在表达关心和不舍。",
    "初到中國的外國留學生，常常對中國人的「客套話」感到困惑。別人稱讚你的中文好，你若只回答「謝謝」，似乎不夠謙遜；中國人更習慣說「哪裡哪裡」或「您過獎了」。主人送客時說「慢走」，並不是真的要客人走得慢，而是在表達關心和不捨。",
    "chū dào zhōng guó de wài guó liú xué shēng, cháng cháng duì zhōng guó rén de “kè tào huà” gǎn dào kùn huò. bié ren chēng zàn nǐ de zhōng wén hǎo, nǐ ruò zhǐ huí dá “xiè xie”, sì hū bú gòu qiān xùn; zhōng guó rén gèng xí guàn shuō “nǎ li nǎ li” huò “nín guò jiǎng le”. zhǔ rén sòng kè shí shuō “màn zǒu”, bìng bú shì zhēn de yào kè rén zǒu de màn, ér shì zài biǎo dá guān xīn hé bù shě."],
   ["语言学家认为，客套话的核心功能并不在于传递信息，而在于维护双方的面子，使交往显得和谐、得体。在一个重视人情的社会里，适当的谦让与客气能够减少冲突，拉近彼此的距离。",
    "語言學家認為，客套話的核心功能並不在於傳遞信息，而在於維護雙方的面子，使交往顯得和諧、得體。在一個重視人情的社會裡，適當的謙讓與客氣能夠減少衝突，拉近彼此的距離。",
    "yǔ yán xué jiā rèn wéi, kè tào huà de hé xīn gōng néng bìng bú zài yú chuán dì xìn xī, ér zài yú wéi hù shuāng fāng de miàn zi, shǐ jiāo wǎng xiǎn de hé xié, dé tǐ. zài yí ge zhòng shì rén qíng de shè huì lǐ, shì dàng de qiān ràng yǔ kè qi néng gòu jiǎn shǎo chōng tū, lā jìn bǐ cǐ de jù lí."],
   ["例如，在餐桌上，主人常常一边夹菜一边说“没什么菜，随便吃点”，其实桌上早已摆满了佳肴。这种自谦的说法，是为了表达对客人的重视，客人则应回应“太丰盛了，让您费心了”。双方你来我往，气氛便在客气中变得融洽。",
    "例如，在餐桌上，主人常常一邊夾菜一邊說「沒什麼菜，隨便吃點」，其實桌上早已擺滿了佳餚。這種自謙的說法，是為了表達對客人的重視，客人則應回應「太豐盛了，讓您費心了」。雙方你來我往，氣氛便在客氣中變得融洽。",
    "lì rú, zài cān zhuō shang, zhǔ rén cháng cháng yì biān jiā cài yì biān shuō “méi shén me cài, suí biàn chī diǎn”, qí shí zhuō shang zǎo yǐ bǎi mǎn le jiā yáo. zhè zhǒng zì qiān de shuō fǎ, shì wèi le biǎo dá duì kè rén de zhòng shì, kè rén zé yīng huí yìng “tài fēng shèng le, ràng nín fèi xīn le”. shuāng fāng nǐ lái wǒ wǎng, qì fēn biàn zài kè qi zhōng biàn de róng qià."],
   ["不过，客套话也需要把握分寸。如果过于频繁，反而会给人虚伪、疏远的感觉。随着社会节奏加快，年轻人之间的交流越来越直接，“谢谢夸奖”这样的回答也逐渐被接受。可见，礼仪并非一成不变，而是随着时代不断调整的。",
    "不過，客套話也需要把握分寸。如果過於頻繁，反而會給人虛偽、疏遠的感覺。隨著社會節奏加快，年輕人之間的交流越來越直接，「謝謝誇獎」這樣的回答也逐漸被接受。可見，禮儀並非一成不變，而是隨著時代不斷調整的。",
    "bú guò, kè tào huà yě xū yào bǎ wò fēn cùn. rú guǒ guò yú pín fán, fǎn ér huì gěi rén xū wěi, shū yuǎn de gǎn jué. suí zhe shè huì jié zòu jiā kuài, nián qīng rén zhī jiān de jiāo liú yuè lái yuè zhí jiē, “xiè xie kuā jiǎng” zhè yàng de huí dá yě zhú jiàn bèi jiē shòu. kě jiàn, lǐ yí bìng fēi yì chéng bú biàn, ér shì suí zhe shí dài bú duàn tiáo zhěng de."]
  ],
  qs: [
   { q: ["根据第一段，“慢走”表达的是什么？", "根據第一段，「慢走」表達的是什麼？", "gēn jù dì yī duàn, “màn zǒu” biǎo dá de shì shén me?"], o: [["要求客人走慢一点", "要求客人走慢一點"], ["关心和不舍", "關心和不捨"], ["主人很忙", "主人很忙"], ["客人不受欢迎", "客人不受歡迎"]], a: 1, e: "并不是真的要客人走得慢，而是在表达关心和不舍." },
   { q: ["语言学家认为客套话的核心功能是：", "語言學家認為客套話的核心功能是：", "yǔ yán xué jiā rèn wéi kè tào huà de hé xīn gōng néng shì:"], o: [["传递信息", "傳遞信息"], ["维护双方的面子，使交往和谐", "維護雙方的面子，使交往和諧"], ["表现个人能力", "表現個人能力"], ["拉开彼此的距离", "拉開彼此的距離"]], a: 1, e: "并不在于传递信息，而在于维护双方的面子." },
   { q: ["作者对客套话的态度是：", "作者對客套話的態度是：", "zuò zhě duì kè tào huà de tài dù shì:"], o: [["应该完全取消", "應該完全取消"], ["越多越好", "越多越好"], ["需要把握分寸，并随时代调整", "需要把握分寸，並隨時代調整"], ["只适合老年人", "只適合老年人"]], a: 2, e: "Đoạn cuối: 需要把握分寸…礼仪并非一成不变，而是随着时代不断调整的." }
  ]
 },
 write: {
  prompt: ["有人说“礼多人不怪”，也有人认为过多的礼节显得虚伪。请写一篇150～250字的短文，谈谈你的看法。", "有人說「禮多人不怪」，也有人認為過多的禮節顯得虛偽。請寫一篇150～250字的短文，談談你的看法。", "yǒu rén shuō “lǐ duō rén bú guài”, yě yǒu rén rèn wéi guò duō de lǐ jié xiǎn de xū wěi. qǐng xiě yì piān zì de duǎn wén, tán tan nǐ de kàn fǎ."],
  pvi: "Có người nói “lễ nhiều người chẳng trách”, cũng có người cho rằng quá nhiều lễ tiết là giả tạo. Viết đoạn văn 150–250 chữ nêu quan điểm.",
  min: 150, max: 250,
  hints: [["礼仪", "禮儀"], ["得体", "得體"], ["谦逊", "謙遜"], ["体谅", "體諒"], ["敬意", "敬意"], ["分寸", "分寸"]],
  structs: [["不妨", "不妨"], ["未免", "未免"], ["何必……呢", "何必……呢"]],
  check: ["Câu mở đầu nêu rõ quan điểm (đồng ý / không đồng ý / biện chứng).", "Có ít nhất 2 lý do kèm ví dụ cụ thể.", "Dùng đúng ít nhất 2 cấu trúc ngữ pháp của bài.", "Dùng ít nhất 3 từ mới, đúng kết hợp từ.", "Có câu kết luận, độ dài 150–250 chữ."],
  model: ["我认为“礼多人不怪”有一定道理，但礼节必须把握分寸。在正式场合，得体的问候和周到的安排能够表达对他人的敬意，也能让交往更加顺利。然而，如果每句话都充满客套，未免会让人觉得虚伪、疏远。比如朋友之间，过多的感谢反而显得见外。真正的礼仪不在于形式有多复杂，而在于是否真诚、是否懂得体谅他人。因此，与其追求繁琐的礼节，我们不妨多站在对方的角度思考。只要态度谦逊、心怀尊重，何必担心礼数不够周全呢？",
          "我認為「禮多人不怪」有一定道理，但禮節必須把握分寸。在正式場合，得體的問候和周到的安排能夠表達對他人的敬意，也能讓交往更加順利。然而，如果每句話都充滿客套，未免會讓人覺得虛偽、疏遠。比如朋友之間，過多的感謝反而顯得見外。真正的禮儀不在於形式有多複雜，而在於是否真誠、是否懂得體諒他人。因此，與其追求繁瑣的禮節，我們不妨多站在對方的角度思考。只要態度謙遜、心懷尊重，何必擔心禮數不夠周全呢？",
          "wǒ rèn wéi “lǐ duō rén bú guài” yǒu yí dìng dào li, dàn lǐ jié bì xū bǎ wò fēn cùn. zài zhèng shì chǎng hé, dé tǐ de wèn hòu hé zhōu dào de ān pái néng gòu biǎo dá duì tā rén de jìng yì, yě néng ràng jiāo wǎng gèng jiā shùn lì. rán ér, rú guǒ měi jù huà dōu chōng mǎn kè tào, wèi miǎn huì ràng rén jué de xū wěi, shū yuǎn. bǐ rú péng you zhī jiān, guò duō de gǎn xiè fǎn ér xiǎn de jiàn wài. zhēn zhèng de lǐ yí bú zài yú xíng shì yǒu duō fù zá, ér zài yú shì fǒu zhēn chéng, shì fǒu dǒng de tǐ liàng tā rén. yīn cǐ, yǔ qí zhuī qiú fán suǒ de lǐ jié, wǒ men bù fáng duō zhàn zài duì fāng de jiǎo dù sī kǎo. zhǐ yào tài dù qiān xùn, xīn huái zūn zhòng, hé bì dān xīn lǐ shù bú gòu zhōu quán ne?"]
 },
 trans: {
  src: "Bày tỏ sự kính trọng không cần đến những lời lẽ hoa mỹ. Một lời hỏi thăm đúng mực, một sự sắp xếp chu đáo cũng đủ để đối phương cảm nhận được thiện ý của bạn.",
  model: ["表达敬意并不需要华丽的辞藻。一句得体的问候、一次周到的安排，就足以让对方感受到你的善意。", "表達敬意並不需要華麗的辭藻。一句得體的問候、一次周到的安排，就足以讓對方感受到你的善意。", "biǎo dá jìng yì bìng bù xū yào huá lì de cí zǎo. yí jù dé tǐ de wèn hòu, yí cì zhōu dào de ān pái, jiù zú yǐ ràng duì fāng gǎn shòu dào nǐ de shàn yì."],
  kw: [["敬意", "敬意"], ["得体", "得體"], ["周到", "周到"]],
  check: ["Dịch đủ 2 câu, không bỏ ý.", "“bày tỏ sự kính trọng” → 表达敬意.", "“đúng mực” → 得体; “chu đáo” → 周到.", "“đủ để” → 足以; câu văn mạch lạc, văn viết."]
 }
}
},
{
id: "l02", no: 2, level: 7, icon: "🤖",
topic: ["科学技术", "科學技術", "kē xué jì shù"],
vi: "Khoa học công nghệ & Trí tuệ nhân tạo",
genre: ["科普评论", "科普評論"],
summary: "Bài bình luận khoa học phổ thông về tốc độ phát triển của AI, nguyên nhân bùng nổ, những hiểm họa tiềm ẩn (mất việc, thao túng thông tin) và thái độ lý tính trước công nghệ.",
text: {
 title: ["机遇与隐患并存：人工智能时代的理性思考", "機遇與隱患並存：人工智能時代的理性思考", "jī yù yǔ yǐn huàn bìng cún: rén gōng zhì néng shí dài de lǐ xìng sī kǎo"],
 paras: [
  { zh: ["近十年来，人工智能以前所未有的速度走进日常生活。从手机里的语音助手到医院里的辅助诊断系统，这些由数据驱动的技术，正在悄悄颠覆人们工作和学习的方式。很多过去只存在于科幻小说中的场景，如今已成为现实。",
         "近十年來，人工智能以前所未有的速度走進日常生活。從手機裡的語音助手到醫院裡的輔助診斷系統，這些由數據驅動的技術，正在悄悄顛覆人們工作和學習的方式。很多過去只存在於科幻小說中的場景，如今已成為現實。",
         "jìn shí nián lái, rén gōng zhì néng yǐ qián suǒ wèi yǒu de sù dù zǒu jìn rì cháng shēng huó. cóng shǒu jī lǐ de yǔ yīn zhù shǒu dào yī yuàn lǐ de fǔ zhù zhěn duàn xì tǒng, zhè xiē yóu shù jù qū dòng de jì shù, zhèng zài qiāo qiāo diān fù rén men gōng zuò hé xué xí de fāng shì. hěn duō guò qù zhǐ cún zài yú kē huàn xiǎo shuō zhōng de chǎng jǐng, rú jīn yǐ chéng wéi xiàn shí."],
    vi: "Mười năm gần đây, trí tuệ nhân tạo đi vào đời sống hằng ngày với tốc độ chưa từng có. Từ trợ lý giọng nói trong điện thoại đến hệ thống hỗ trợ chẩn đoán trong bệnh viện, những công nghệ được dữ liệu dẫn dắt này đang lặng lẽ làm đảo lộn cách con người làm việc và học tập. Nhiều cảnh tượng trước kia chỉ có trong tiểu thuyết khoa học viễn tưởng, nay đã trở thành hiện thực.",
    st: ["描述现象", "描述現象"], stvi: "Mở bài: mô tả hiện tượng AI phổ biến, liệt kê ví dụ theo cấu trúc 从…到…." },
  { zh: ["人工智能之所以发展得如此迅速，是因为算力、算法和数据三者同时取得了突破。各国纷纷投入巨资研发尖端芯片，希望在新一轮科技竞争中占据先机。与此同时，人工智能也被赋予了越来越多的决策权，从推荐新闻到审核贷款，几乎无处不在。",
         "人工智能之所以發展得如此迅速，是因為算力、算法和數據三者同時取得了突破。各國紛紛投入巨資研發尖端芯片，希望在新一輪科技競爭中佔據先機。與此同時，人工智能也被賦予了越來越多的決策權，從推薦新聞到審核貸款，幾乎無處不在。",
         "rén gōng zhì néng zhī suǒ yǐ fā zhǎn de rú cǐ xùn sù, shì yīn wèi suàn lì, suàn fǎ hé shù jù sān zhě tóng shí qǔ dé le tū pò. gè guó fēn fēn tóu rù jù zī yán fā jiān duān xīn piàn, xī wàng zài xīn yì lún kē jì jìng zhēng zhōng zhàn jù xiān jī. yǔ cǐ tóng shí, rén gōng zhì néng yě bèi fù yǔ le yuè lái yuè duō de jué cè quán, cóng tuī jiàn xīn wén dào shěn hé dài kuǎn, jī hū wú chù bú zài."],
    vi: "Sở dĩ trí tuệ nhân tạo phát triển nhanh như vậy là vì năng lực tính toán, thuật toán và dữ liệu cùng lúc đạt được đột phá. Các nước lần lượt đầu tư số tiền khổng lồ để nghiên cứu chip tối tân, mong chiếm thế chủ động trong vòng cạnh tranh công nghệ mới. Cùng lúc đó, trí tuệ nhân tạo cũng được trao ngày càng nhiều quyền quyết định, từ đề xuất tin tức đến xét duyệt khoản vay, gần như có mặt ở khắp nơi.",
    st: ["分析原因", "分析原因"], stvi: "Thân bài 1: lý giải nguyên nhân bằng 之所以…是因为…, bổ sung bằng 与此同时." },
  { zh: ["然而，技术的进步也带来了新的隐患。有人担心，自动化会取代大量重复性的工作岗位；也有人警告，倘若算法被少数人操控，公众接收到的信息就可能被悄然筛选，甚至被刻意误导。",
         "然而，技術的進步也帶來了新的隱患。有人擔心，自動化會取代大量重複性的工作崗位；也有人警告，倘若算法被少數人操控，公眾接收到的信息就可能被悄然篩選，甚至被刻意誤導。",
         "rán ér, jì shù de jìn bù yě dài lái le xīn de yǐn huàn. yǒu rén dān xīn, zì dòng huà huì qǔ dài dà liàng chóng fù xìng de gōng zuò gǎng wèi; yě yǒu rén jǐng gào, tǎng ruò suàn fǎ bèi shǎo shù rén cāo kòng, gōng zhòng jiē shōu dào de xìn xī jiù kě néng bèi qiǎo rán shāi xuǎn, shèn zhì bèi kè yì wù dǎo."],
    vi: "Thế nhưng, tiến bộ công nghệ cũng mang lại những hiểm họa mới. Có người lo rằng tự động hóa sẽ thay thế hàng loạt vị trí việc làm mang tính lặp lại; cũng có người cảnh báo, nếu thuật toán bị số ít người thao túng, thông tin công chúng nhận được có thể bị lặng lẽ sàng lọc, thậm chí bị cố ý dẫn dắt sai lệch.",
    st: ["转折提出问题", "轉折提出問題"], stvi: "Thân bài 2: chuyển ý bằng 然而, nêu hai mối lo song song (有人…也有人…), giả định hậu quả bằng 倘若…就…." },
  { zh: ["面对机遇与风险并存的局面，我们既不能盲目乐观，也不必过度恐慌。比较理性的做法是加快制定相关法律，提高算法的透明度，并加强公众的数字素养教育，以免技术在缺乏约束的情况下失控。归根到底，技术本身没有善恶，关键在于人类如何使用它。",
         "面對機遇與風險並存的局面，我們既不能盲目樂觀，也不必過度恐慌。比較理性的做法是加快制定相關法律，提高算法的透明度，並加強公眾的數字素養教育，以免技術在缺乏約束的情況下失控。歸根到底，技術本身沒有善惡，關鍵在於人類如何使用它。",
         "miàn duì jī yù yǔ fēng xiǎn bìng cún de jú miàn, wǒ men jì bù néng máng mù lè guān, yě bú bì guò dù kǒng huāng. bǐ jiào lǐ xìng de zuò fǎ shì jiā kuài zhì dìng xiāng guān fǎ lǜ, tí gāo suàn fǎ de tòu míng dù, bìng jiā qiáng gōng zhòng de shù zì sù yǎng jiào yù, yǐ miǎn jì shù zài quē fá yuē shù de qíng kuàng xià shī kòng. guī gēn dào dǐ, jì shù běn shēn méi yǒu shàn è, guān jiàn zài yú rén lèi rú hé shǐ yòng tā."],
    vi: "Trước cục diện cơ hội và rủi ro cùng tồn tại, chúng ta vừa không thể lạc quan mù quáng, cũng không cần hoảng sợ quá mức. Cách làm lý tính hơn là đẩy nhanh việc xây dựng pháp luật liên quan, nâng cao tính minh bạch của thuật toán, đồng thời tăng cường giáo dục năng lực số cho công chúng, để tránh công nghệ mất kiểm soát khi thiếu ràng buộc. Suy cho cùng, bản thân công nghệ không có thiện ác, mấu chốt nằm ở cách con người sử dụng nó.",
    st: ["提出对策", "提出對策"], stvi: "Kết bài: thái độ cân bằng (既不能…也不必…), liệt kê giải pháp, mục đích phòng tránh bằng 以免, kết luận bằng 归根到底." }
 ]
},
vocab: [
 { w: ["颠覆", "顛覆", "diān fù"], pos: "动", reg: "书面语", vi: "lật đổ; làm đảo lộn hoàn toàn",
   coll: [["颠覆传统", "顛覆傳統", "đảo lộn truyền thống"], ["颠覆性创新", "顛覆性創新", "đổi mới mang tính đột phá"], ["颠覆认知", "顛覆認知", "thay đổi hoàn toàn nhận thức"]],
   syn: { w: ["改变", "改變", "gǎi biàn"], d: "颠覆 là thay đổi triệt để, mang tính cách mạng, làm đảo lộn trật tự cũ (sắc thái mạnh, văn viết); 改变 là thay đổi nói chung ở mức độ bất kỳ, còn dùng như danh từ (发生改变)." },
   ex: [["智能手机彻底颠覆了人们获取信息的方式。", "智能手機徹底顛覆了人們獲取信息的方式。", "zhì néng shǒu jī chè dǐ diān fù le rén men huò qǔ xìn xī de fāng shì.", "Điện thoại thông minh đã đảo lộn hoàn toàn cách con người tiếp nhận thông tin."],
        ["这项研究结果颠覆了人们对睡眠的传统认识。", "這項研究結果顛覆了人們對睡眠的傳統認識。", "zhè xiàng yán jiū jié guǒ diān fù le rén men duì shuì mián de chuán tǒng rèn shi.", "Kết quả nghiên cứu này đã lật đổ nhận thức truyền thống của mọi người về giấc ngủ."]] },
 { w: ["前所未有", "前所未有", "qián suǒ wèi yǒu"], pos: "成", reg: "书面语", vi: "chưa từng có trước đây",
   coll: [["前所未有的挑战", "前所未有的挑戰", "thách thức chưa từng có"], ["以前所未有的速度", "以前所未有的速度", "với tốc độ chưa từng có"], ["规模前所未有", "規模前所未有", "quy mô chưa từng có"]],
   syn: { w: ["史无前例", "史無前例", "shǐ wú qián lì"], d: "前所未有 là “trước nay chưa có”, dùng rộng, kể cả cho cảm nhận cá nhân; 史无前例 nhấn mạnh “lịch sử chưa có tiền lệ”, mức độ mạnh và trang trọng hơn, thường cho sự kiện lớn tầm xã hội, lịch sử." },
   ex: [["全球气候变化给农业带来了前所未有的挑战。", "全球氣候變化給農業帶來了前所未有的挑戰。", "quán qiú qì hòu biàn huà gěi nóng yè dài lái le qián suǒ wèi yǒu de tiǎo zhàn.", "Biến đổi khí hậu toàn cầu mang lại cho nông nghiệp những thách thức chưa từng có."],
        ["这次展览吸引的观众人数前所未有。", "這次展覽吸引的觀眾人數前所未有。", "zhè cì zhǎn lǎn xī yǐn de guān zhòng rén shù qián suǒ wèi yǒu.", "Số lượng khách mà triển lãm lần này thu hút là chưa từng có."]] },
 { w: ["隐患", "隱患", "yǐn huàn"], pos: "名", reg: "书面语", vi: "hiểm họa tiềm ẩn",
   coll: [["安全隐患", "安全隱患", "mối nguy an toàn"], ["消除隐患", "消除隱患", "loại bỏ hiểm họa"], ["埋下隐患", "埋下隱患", "gieo mầm hiểm họa"]],
   syn: { w: ["风险", "風險", "fēng xiǎn"], d: "隐患 là mối nguy đang ẩn giấu, chưa lộ ra, cần 排查、消除 (thiên về an toàn, kỹ thuật); 风险 là khả năng tổn thất trong tương lai, có thể đánh giá, quản trị (评估风险、承担风险), dùng nhiều trong kinh tế – tài chính." },
   ex: [["数据过度集中，为信息安全埋下了隐患。", "數據過度集中，為信息安全埋下了隱患。", "shù jù guò dù jí zhōng, wèi xìn xī ān quán mái xià le yǐn huàn.", "Dữ liệu tập trung quá mức đã gieo mầm hiểm họa cho an ninh thông tin."],
        ["工厂每个月都要排查一次安全隐患。", "工廠每個月都要排查一次安全隱患。", "gōng chǎng měi ge yuè dōu yào pái chá yí cì ān quán yǐn huàn.", "Nhà máy mỗi tháng đều phải rà soát các mối nguy an toàn một lần."]] },
 { w: ["取代", "取代", "qǔ dài"], pos: "动", reg: "书面语", vi: "thay thế (chiếm hẳn vị trí vốn có)",
   coll: [["无法取代", "無法取代", "không thể thay thế"], ["被机器取代", "被機器取代", "bị máy móc thay thế"], ["逐步取代", "逐步取代", "dần dần thay thế"]],
   syn: { w: ["代替", "代替", "dài tì"], d: "取代 là cái mới chiếm hẳn chỗ cái cũ, cái cũ mất vai trò (lâu dài, triệt để); 代替 là thay vào làm thay, có thể chỉ tạm thời, chủ ngữ thường là người cụ thể (我代替他去开会)." },
   ex: [["有人担心，翻译这一职业终将被人工智能取代。", "有人擔心，翻譯這一職業終將被人工智能取代。", "yǒu rén dān xīn, fān yì zhè yì zhí yè zhōng jiāng bèi rén gōng zhì néng qǔ dài.", "Có người lo rằng nghề dịch thuật rồi sẽ bị trí tuệ nhân tạo thay thế."],
        ["电子支付已经逐步取代了现金交易。", "電子支付已經逐步取代了現金交易。", "diàn zǐ zhī fù yǐ jīng zhú bù qǔ dài le xiàn jīn jiāo yì.", "Thanh toán điện tử đã dần thay thế giao dịch tiền mặt."]] },
 { w: ["操控", "操控", "cāo kòng"], pos: "动", reg: "书面语", vi: "thao túng; điều khiển",
   coll: [["操控舆论", "操控輿論", "thao túng dư luận"], ["远程操控", "遠程操控", "điều khiển từ xa"], ["操控市场", "操控市場", "thao túng thị trường"]],
   syn: { w: ["控制", "控制", "kòng zhì"], d: "操控 nhấn mạnh dùng thủ đoạn hoặc kỹ thuật để điều khiển, mang sắc thái tiêu cực khi đối tượng là con người, dư luận, thị trường; 控制 là kiểm soát nói chung, trung tính (控制成本、控制情绪、控制体重)." },
   ex: [["有人利用虚假账号操控网络舆论。", "有人利用虛假帳號操控網絡輿論。", "yǒu rén lì yòng xū jiǎ zhàng hào cāo kòng wǎng luò yú lùn.", "Có kẻ dùng tài khoản giả để thao túng dư luận trên mạng."],
        ["工程师可以在地面远程操控这台探测器。", "工程師可以在地面遠程操控這台探測器。", "gōng chéng shī kě yǐ zài dì miàn yuǎn chéng cāo kòng zhè tái tàn cè qì.", "Kỹ sư có thể điều khiển từ xa thiết bị thăm dò này từ mặt đất."]] },
 { w: ["尖端", "尖端", "jiān duān"], pos: "形/名", reg: "书面语", vi: "mũi nhọn, tối tân (trình độ cao nhất)",
   coll: [["尖端技术", "尖端技術", "công nghệ tối tân"], ["尖端科技", "尖端科技", "khoa học kỹ thuật mũi nhọn"], ["尖端人才", "尖端人才", "nhân tài mũi nhọn"]],
   syn: { w: ["先进", "先進", "xiān jìn"], d: "尖端 chỉ trình độ cao nhất, đứng ở mũi nhọn (thường đi với 技术、科技、领域), không dùng trong câu so sánh; 先进 là tiên tiến, đi trước mức chung, phạm vi rộng và so sánh được (更先进、先进经验)." },
   ex: [["这家企业专注于研发尖端医疗设备。", "這家企業專注於研發尖端醫療設備。", "zhè jiā qǐ yè zhuān zhù yú yán fā jiān duān yī liáo shè bèi.", "Doanh nghiệp này chuyên tâm nghiên cứu phát triển thiết bị y tế tối tân."],
        ["国家正在大力培养尖端科技人才。", "國家正在大力培養尖端科技人才。", "guó jiā zhèng zài dà lì péi yǎng jiān duān kē jì rén cái.", "Nhà nước đang ra sức đào tạo nhân tài khoa học kỹ thuật mũi nhọn."]] },
 { w: ["赋予", "賦予", "fù yǔ"], pos: "动", reg: "书面语", vi: "trao cho, giao phó (quyền, ý nghĩa, sứ mệnh)",
   coll: [["赋予意义", "賦予意義", "mang lại ý nghĩa"], ["赋予权力", "賦予權力", "trao quyền lực"], ["赋予使命", "賦予使命", "giao phó sứ mệnh"]],
   syn: { w: ["给予", "給予", "jǐ yǔ"], d: "赋予 dùng cho thứ trừu tượng lớn lao như quyền lực, sứ mệnh, ý nghĩa, sinh mệnh; 给予 là dành cho, đem lại (sự giúp đỡ, quan tâm, đánh giá): 给予支持、给予表扬." },
   ex: [["法律赋予公民言论自由的权利。", "法律賦予公民言論自由的權利。", "fǎ lǜ fù yǔ gōng mín yán lùn zì yóu de quán lì.", "Pháp luật trao cho công dân quyền tự do ngôn luận."],
        ["设计师赋予了这座老建筑新的生命。", "設計師賦予了這座老建築新的生命。", "shè jì shī fù yǔ le zhè zuò lǎo jiàn zhù xīn de shēng mìng.", "Nhà thiết kế đã thổi sức sống mới vào tòa kiến trúc cũ này."]] },
 { w: ["驱动", "驅動", "qū dòng"], pos: "动/名", reg: "书面语", vi: "dẫn động, thúc đẩy; động lực",
   coll: [["数据驱动", "數據驅動", "dựa trên dữ liệu"], ["创新驱动", "創新驅動", "đổi mới làm động lực"], ["利益驱动", "利益驅動", "lợi ích chi phối"]],
   syn: { w: ["推动", "推動", "tuī dòng"], d: "驱动 nhấn mạnh động lực nội tại hoặc nguồn năng lượng dẫn động (数据驱动、电力驱动), giàu tính kỹ thuật; 推动 là tác động thúc đẩy sự việc tiến lên (推动改革、推动合作), dùng rộng hơn." },
   ex: [["这款应用依靠数据驱动，为用户推荐个性化内容。", "這款應用依靠數據驅動，為用戶推薦個性化內容。", "zhè kuǎn yìng yòng yī kào shù jù qū dòng, wèi yòng hù tuī jiàn gè xìng huà nèi róng.", "Ứng dụng này dựa vào dữ liệu để đề xuất nội dung cá nhân hóa cho người dùng."],
        ["在利益驱动下，一些企业忽视了产品安全。", "在利益驅動下，一些企業忽視了產品安全。", "zài lì yì qū dòng xià, yì xiē qǐ yè hū shì le chǎn pǐn ān quán.", "Dưới sự chi phối của lợi ích, một số doanh nghiệp đã xem nhẹ an toàn sản phẩm."]] }
],
grammar: [
 { code: "七—九 117", name: ["之所以……，是因为……", "之所以……，是因為……"], f: ["之所以 + 结果，是因为 / 是由于 + 原因", "之所以 + 結果，是因為 / 是由於 + 原因"],
   use: "Đảo trật tự nhân – quả: nêu kết quả (đã biết) trước, sau đó nhấn mạnh nguyên nhân. Sắc thái lý giải, rất thường gặp trong nghị luận, báo cáo. Vế sau bắt buộc có 是 (是因为 / 是由于).",
   ex: [["这项政策之所以受到欢迎，是因为它切实解决了民众的困难。", "這項政策之所以受到歡迎，是因為它切實解決了民眾的困難。", "zhè xiàng zhèng cè zhī suǒ yǐ shòu dào huān yíng, shì yīn wèi tā qiè shí jiě jué le mín zhòng de kùn nan.", "Sở dĩ chính sách này được hoan nghênh là vì nó thực sự giải quyết khó khăn của người dân."],
        ["他之所以拒绝那份工作，并不是因为薪水低，而是因为不认同公司的理念。", "他之所以拒絕那份工作，並不是因為薪水低，而是因為不認同公司的理念。", "tā zhī suǒ yǐ jù jué nà fèn gōng zuò, bìng bú shì yīn wèi xīn shuǐ dī, ér shì yīn wèi bú rèn tóng gōng sī de lǐ niàn.", "Anh ấy từ chối công việc đó không phải vì lương thấp mà vì không đồng tình với triết lý của công ty."],
        ["你知道这个实验之所以失败，是由于哪个环节出了问题吗？", "你知道這個實驗之所以失敗，是由於哪個環節出了問題嗎？", "nǐ zhī dào zhè ge shí yàn zhī suǒ yǐ shī bài, shì yóu yú nǎ ge huán jié chū le wèn tí ma?", "Bạn có biết thí nghiệm này thất bại là do khâu nào gặp vấn đề không?"]] },
 { code: "七—九 109", name: ["倘若……，就……", "倘若……，就……"], f: ["倘若 / 假使 / 若 + 假设，（主语）+ 就 / 那么 + 结果", "倘若 / 假使 / 若 + 假設，（主語）+ 就 / 那麼 + 結果"],
   use: "Nêu giả thiết trong văn viết trang trọng, tương đương 如果 nhưng mang sắc thái sách vở, thường dùng trong nghị luận, văn bản quy định, lời cảnh báo. 若 ngắn gọn, hay đi với 则 trong điều khoản.",
   ex: [["倘若缺乏有效监管，市场秩序就会陷入混乱。", "倘若缺乏有效監管，市場秩序就會陷入混亂。", "tǎng ruò quē fá yǒu xiào jiān guǎn, shì chǎng zhì xù jiù huì xiàn rù hùn luàn.", "Nếu thiếu quản lý hữu hiệu, trật tự thị trường sẽ rơi vào hỗn loạn."],
        ["若用户不同意上述条款，则无法使用本服务。", "若用戶不同意上述條款，則無法使用本服務。", "ruò yòng hù bù tóng yì shàng shù tiáo kuǎn, zé wú fǎ shǐ yòng běn fú wù.", "Nếu người dùng không đồng ý các điều khoản trên thì không thể sử dụng dịch vụ này."],
        ["倘若数据真的被泄露了，企业应当承担什么责任呢？", "倘若數據真的被洩露了，企業應當承擔什麼責任呢？", "tǎng ruò shù jù zhēn de bèi xiè lù le, qǐ yè yīng dāng chéng dān shén me zé rèn ne?", "Nếu dữ liệu thật sự bị rò rỉ, doanh nghiệp phải chịu trách nhiệm gì?"]] },
 { code: "七—九 124", name: ["……，以免／免得……", "……，以免／免得……"], f: ["采取措施，以免 / 免得 + 不希望发生的结果", "採取措施，以免 / 免得 + 不希望發生的結果"],
   use: "Nêu mục đích phòng tránh: làm A để tránh B (B là điều xấu). 以免 dùng trong văn viết; 免得 khẩu ngữ hơn. Vế sau là sự việc cần tránh, không thêm 不.",
   ex: [["请妥善保管个人密码，以免造成财产损失。", "請妥善保管個人密碼，以免造成財產損失。", "qǐng tuǒ shàn bǎo guǎn gè rén mì mǎ, yǐ miǎn zào chéng cái chǎn sǔn shī.", "Hãy bảo quản kỹ mật khẩu cá nhân để tránh thiệt hại tài sản."],
        ["你出门前再检查一遍，免得又忘带钥匙。", "你出門前再檢查一遍，免得又忘帶鑰匙。", "nǐ chū mén qián zài jiǎn chá yí biàn, miǎn de yòu wàng dài yào shi.", "Trước khi ra cửa con kiểm tra lại một lượt, kẻo lại quên mang chìa khóa."],
        ["监管部门应及时介入，以免问题进一步扩大。", "監管部門應及時介入，以免問題進一步擴大。", "jiān guǎn bù mén yīng jí shí jiè rù, yǐ miǎn wèn tí jìn yí bù kuò dà.", "Cơ quan quản lý nên kịp thời can thiệp để tránh vấn đề lan rộng thêm."]] }
],
ex: {
 fill: [
  { q: ["数码相机的出现，彻底＿＿了传统胶片行业。", "數碼相機的出現，徹底＿＿了傳統膠片行業。", "shù mǎ xiàng jī de chū xiàn, chè dǐ le chuán tǒng jiāo piàn háng yè."], o: [1, 4, 8, 7], a: 1, e: "彻底颠覆: thay đổi tận gốc một ngành nghề." },
  { q: ["这场疫情对全球供应链造成了＿＿的冲击。", "這場疫情對全球供應鏈造成了＿＿的衝擊。", "zhè chǎng yì qíng duì quán qiú gōng yìng liàn zào chéng le de chōng jī."], o: [2, 6, 3, 8], a: 2, e: "前所未有的冲击: thành ngữ làm định ngữ trước danh từ." },
  { q: ["老旧电线存在严重的火灾＿＿，必须尽快更换。", "老舊電線存在嚴重的火災＿＿，必須盡快更換。", "lǎo jiù diàn xiàn cún zài yán zhòng de huǒ zāi, bì xū jǐn kuài gēng huàn."], o: [3, 6, 2, 5], a: 3, e: "火灾隐患 / 安全隐患: mối nguy đang tiềm ẩn cần loại bỏ." },
  { q: ["随着自动驾驶技术的成熟，部分司机岗位可能会被＿＿。", "隨著自動駕駛技術的成熟，部分司機崗位可能會被＿＿。", "suí zhe zì dòng jià shǐ jì shù de chéng shú, bù fen sī jī gǎng wèi kě néng huì bèi."], o: [4, 1, 7, 5], a: 4, e: "被取代: bị thay thế hẳn trong xu thế lâu dài." },
  { q: ["调查发现，有人利用大量虚假评论＿＿商品排名。", "調查發現，有人利用大量虛假評論＿＿商品排名。", "diào chá fā xiàn, yǒu rén lì yòng dà liàng xū jiǎ píng lùn shāng pǐn pái míng."], o: [5, 8, 4, 1], a: 5, e: "操控排名: dùng thủ đoạn để điều khiển, mang sắc thái tiêu cực." },
  { q: ["这所大学在人工智能等＿＿领域拥有一流的研究团队。", "這所大學在人工智能等＿＿領域擁有一流的研究團隊。", "zhè suǒ dà xué zài rén gōng zhì néng děng lǐng yù yōng yǒu yī liú de yán jiū tuán duì."], o: [6, 2, 3, 7], a: 6, e: "尖端领域: lĩnh vực mũi nhọn." },
  { q: ["法律＿＿了消费者退货和索赔的权利。", "法律＿＿了消費者退貨和索賠的權利。", "fǎ lǜ le xiāo fèi zhě tuì huò hé suǒ péi de quán lì."], o: [7, 4, 1, 8], a: 7, e: "赋予权利: trao quyền (thứ trừu tượng, trang trọng)." },
  { q: ["新能源汽车主要依靠电力＿＿，减少了尾气排放。", "新能源汽車主要依靠電力＿＿，減少了尾氣排放。", "xīn néng yuán qì chē zhǔ yào yī kào diàn lì, jiǎn shǎo le wěi qì pái fàng."], o: [8, 5, 7, 6], a: 8, e: "电力驱动: nguồn năng lượng dẫn động." }
 ],
 mean: [
  { q: "Làm thay đổi hoàn toàn, đảo lộn trật tự hay mô hình vốn có.", o: [1, 4, 8, 5], a: 1, e: "颠覆: mức độ triệt để hơn 改变." },
  { q: ["以前从来没有过。", "以前從來沒有過。", "yǐ qián cóng lái méi yǒu guo."], o: [2, 6, 3, 7], a: 2, e: "Định nghĩa tiếng Trung của 前所未有." },
  { q: "Mối nguy đang ẩn giấu, chưa lộ ra nhưng có thể gây hậu quả.", o: [3, 2, 5, 6], a: 3, e: "隐患: hiểm họa tiềm ẩn." },
  { q: "Chiếm hẳn vị trí của sự vật khác, khiến sự vật cũ mất vai trò.", o: [4, 7, 1, 8], a: 4, e: "取代: thay thế triệt để, lâu dài." },
  { q: "Dùng thủ đoạn hoặc kỹ thuật để điều khiển người, vật hay dư luận.", o: [5, 8, 4, 1], a: 5, e: "操控: thao túng, điều khiển." },
  { q: "Thuộc trình độ cao nhất, đứng ở mũi nhọn của khoa học kỹ thuật.", o: [6, 2, 3, 8], a: 6, e: "尖端: tối tân, mũi nhọn." },
  { q: ["把权力、意义、使命等抽象的东西交给某人或某物。", "把權力、意義、使命等抽象的東西交給某人或某物。", "bǎ quán lì, yì yì, shǐ mìng děng chōu xiàng de dōng xi jiāo gěi mǒu rén huò mǒu wù."], o: [7, 5, 4, 1], a: 7, e: "Định nghĩa của 赋予." },
  { q: "Nguồn động lực bên trong dẫn dắt, thúc đẩy sự vật vận hành.", o: [8, 1, 5, 7], a: 8, e: "驱动: dẫn động, động lực." }
 ],
 syn: [
  { q: ["搬到新城市以后，他的生活习惯发生了很大的＿＿。", "搬到新城市以後，他的生活習慣發生了很大的＿＿。", "bān dào xīn chéng shì yǐ hòu, tā de shēng huó xí guàn fā shēng le hěn dà de."], v: 1, a: "s", e: "Thay đổi thói quen bình thường, làm danh từ sau 发生 → 改变. 颠覆 quá mạnh và không dùng như danh từ ở đây." },
  { q: ["考完试的那一刻，我感到一种＿＿的轻松。", "考完試的那一刻，我感到一種＿＿的輕鬆。", "kǎo wán shì de nà yí kè, wǒ gǎn dào yì zhǒng de qīng sōng."], v: 2, a: "w", e: "Cảm nhận cá nhân → 前所未有. 史无前例 dành cho sự kiện mang tầm lịch sử." },
  { q: ["投资股票有＿＿，入市需谨慎。", "投資股票有＿＿，入市需謹慎。", "tóu zī gǔ piào yǒu, rù shì xū jǐn shèn."], v: 3, a: "s", e: "Khả năng thua lỗ trong đầu tư → 风险 (kết hợp cố định 投资有风险)." },
  { q: ["智能手机几乎＿＿了数码相机的市场地位。", "智能手機幾乎＿＿了數碼相機的市場地位。", "zhì néng shǒu jī jī hū le shù mǎ xiàng jī de shì chǎng dì wèi."], v: 4, a: "w", e: "Chiếm hẳn vị trí thị trường lâu dài → 取代. 代替 thiên về làm thay tạm thời." },
  { q: ["医生提醒他要注意＿＿体重，少吃油炸食品。", "醫生提醒他要注意＿＿體重，少吃油炸食品。", "yī shēng tí xǐng tā yào zhù yì tǐ zhòng, shǎo chī yóu zhá shí pǐn."], v: 5, a: "s", e: "Kiểm soát cân nặng, trung tính → 控制体重. 操控 mang nghĩa thao túng." },
  { q: ["这家医院引进了国外＿＿的管理经验。", "這家醫院引進了國外＿＿的管理經驗。", "zhè jiā yī yuàn yǐn jìn le guó wài de guǎn lǐ jīng yàn."], v: 6, a: "s", e: "先进经验 là kết hợp cố định; 尖端 chỉ đi với kỹ thuật, khoa học, lĩnh vực." },
  { q: ["老人的故事＿＿了这座小镇特殊的意义。", "老人的故事＿＿了這座小鎮特殊的意義。", "lǎo rén de gù shi le zhè zuò xiǎo zhèn tè shū de yì yì."], v: 7, a: "w", e: "赋予意义 là kết hợp cố định; 给予 dùng cho giúp đỡ, quan tâm, đánh giá." },
  { q: ["这台机器由太阳能＿＿，不需要插电。", "這台機器由太陽能＿＿，不需要插電。", "zhè tái jī qì yóu tài yáng néng, bù xū yào chā diàn."], v: 8, a: "w", e: "Nguồn năng lượng dẫn động máy → 驱动. 推动 là thúc đẩy sự việc (改革、合作)." }
 ],
 fix: [
  { q: ["智能手机颠覆了我们的方式获取信息。", "智能手機顛覆了我們的方式獲取信息。", "zhì néng shǒu jī diān fù le wǒ men de fāng shì huò qǔ xìn xī."], a: ["智能手机颠覆了我们获取信息的方式。", "智能手機顛覆了我們獲取信息的方式。", "zhì néng shǒu jī diān fù le wǒ men huò qǔ xìn xī de fāng shì."], v: 1, tag: "语序", e: "Định ngữ 我们获取信息 phải đứng trước trung tâm ngữ 方式." },
  { q: ["这是一次很前所未有的尝试。", "這是一次很前所未有的嘗試。", "zhè shì yí cì hěn qián suǒ wèi yǒu de cháng shì."], a: ["这是一次前所未有的尝试。", "這是一次前所未有的嘗試。", "zhè shì yí cì qián suǒ wèi yǒu de cháng shì."], v: 2, tag: "成语", e: "Thành ngữ 前所未有 đã mang mức độ tuyệt đối, không thêm phó từ 很." },
  { q: ["这座大桥年久失修，存在着很大的危险隐患。", "這座大橋年久失修，存在著很大的危險隱患。", "zhè zuò dà qiáo nián jiǔ shī xiū, cún zài zhe hěn dà de wēi xiǎn yǐn huàn."], a: ["这座大桥年久失修，存在着很大的安全隐患。", "這座大橋年久失修，存在著很大的安全隱患。", "zhè zuò dà qiáo nián jiǔ shī xiū, cún zài zhe hěn dà de ān quán yǐn huàn."], v: 3, tag: "搭配", e: "隐患 đã có nghĩa “mối nguy”; kết hợp đúng là 安全隐患, 危险隐患 thừa nghĩa." },
  { q: ["明天的会议我去不了，请你取代我参加吧。", "明天的會議我去不了，請你取代我參加吧。", "míng tiān de huì yì wǒ qù bu liǎo, qǐng nǐ qǔ dài wǒ cān jiā ba."], a: ["明天的会议我去不了，请你代替我参加吧。", "明天的會議我去不了，請你代替我參加吧。", "míng tiān de huì yì wǒ qù bu liǎo, qǐng nǐ dài tì wǒ cān jiā ba."], v: 4, tag: "近义词", e: "Làm thay một lần, tạm thời → 代替; 取代 là chiếm hẳn vị trí." },
  { q: ["这台无人机可以被操控在两公里以外。", "這台無人機可以被操控在兩公里以外。", "zhè tái wú rén jī kě yǐ bèi cāo kòng zài liǎng gōng lǐ yǐ wài."], a: ["这台无人机可以在两公里以外被操控。", "這台無人機可以在兩公里以外被操控。", "zhè tái wú rén jī kě yǐ zài liǎng gōng lǐ yǐ wài bèi cāo kòng."], v: 5, tag: "语序", e: "Trạng ngữ nơi chốn 在两公里以外 đứng trước cụm động từ 被操控." },
  { q: ["这项技术比那项技术更尖端。", "這項技術比那項技術更尖端。", "zhè xiàng jì shù bǐ nà xiàng jì shù gèng jiān duān."], a: ["这项技术比那项技术更先进。", "這項技術比那項技術更先進。", "zhè xiàng jì shù bǐ nà xiàng jì shù gèng xiān jìn."], v: 6, tag: "近义词", e: "尖端 đã là mức cao nhất, không dùng trong câu so sánh 比…更…; dùng 先进." },
  { q: ["这项工作赋予我们了新的使命。", "這項工作賦予我們了新的使命。", "zhè xiàng gōng zuò fù yǔ wǒ men le xīn de shǐ mìng."], a: ["这项工作赋予了我们新的使命。", "這項工作賦予了我們新的使命。", "zhè xiàng gōng zuò fù yǔ le wǒ men xīn de shǐ mìng."], v: 7, tag: "语法", e: "Trợ từ động thái 了 đứng ngay sau động từ 赋予, trước tân ngữ." },
  { q: ["在创新驱动下，使这座城市的经济快速发展。", "在創新驅動下，使這座城市的經濟快速發展。", "zài chuàng xīn qū dòng xià, shǐ zhè zuò chéng shì de jīng jì kuài sù fā zhǎn."], a: ["在创新驱动下，这座城市的经济快速发展。", "在創新驅動下，這座城市的經濟快速發展。", "zài chuàng xīn qū dòng xià, zhè zuò chéng shì de jīng jì kuài sù fā zhǎn."], v: 8, tag: "缺主语", e: "Cấu trúc 在…下 + 使… làm câu mất chủ ngữ; bỏ 使." }
 ],
 trans: [
  { d: "vz", q: "Trí tuệ nhân tạo đang làm đảo lộn ngành giáo dục với tốc độ chưa từng có.", a: ["人工智能正以前所未有的速度颠覆教育行业。", "人工智能正以前所未有的速度顛覆教育行業。", "rén gōng zhì néng zhèng yǐ qián suǒ wèi yǒu de sù dù diān fù jiào yù háng yè."], kw: [1, 2] },
  { d: "zv", q: ["数据泄露是数字时代最大的隐患之一。", "數據洩露是數字時代最大的隱患之一。", "shù jù xiè lù shì shù zì shí dài zuì dà de yǐn huàn zhī yī."], a: "Rò rỉ dữ liệu là một trong những hiểm họa tiềm ẩn lớn nhất của thời đại số.", kw: [3], kv: ["hiểm họa"] },
  { d: "vz", q: "Máy móc có thể thay thế những công việc lặp đi lặp lại, nhưng không thể thay thế sức sáng tạo của con người.", a: ["机器可以取代重复性的工作，却无法取代人类的创造力。", "機器可以取代重複性的工作，卻無法取代人類的創造力。", "jī qì kě yǐ qǔ dài chóng fù xìng de gōng zuò, què wú fǎ qǔ dài rén lèi de chuàng zào lì."], kw: [4] },
  { d: "zv", q: ["倘若舆论被少数人操控，后果将不堪设想。", "倘若輿論被少數人操控，後果將不堪設想。", "tǎng ruò yú lùn bèi shǎo shù rén cāo kòng, hòu guǒ jiāng bù kān shè xiǎng."], a: "Nếu dư luận bị một số ít người thao túng thì hậu quả sẽ khôn lường.", kw: [5], kv: ["thao túng"] },
  { d: "vz", q: "Các nước đang cạnh tranh gay gắt trong lĩnh vực chip tối tân.", a: ["各国正在尖端芯片领域展开激烈竞争。", "各國正在尖端芯片領域展開激烈競爭。", "gè guó zhèng zài jiān duān xīn piàn lǐng yù zhǎn kāi jī liè jìng zhēng."], kw: [6] },
  { d: "zv", q: ["我们不应把所有的决策权都赋予机器。", "我們不應把所有的決策權都賦予機器。", "wǒ men bù yīng bǎ suǒ yǒu de jué cè quán dōu fù yǔ jī qì."], a: "Chúng ta không nên trao toàn bộ quyền quyết định cho máy móc.", kw: [7], kv: ["trao"] },
  { d: "vz", q: "Doanh nghiệp này dựa vào đổi mới làm động lực tăng trưởng.", a: ["这家企业依靠创新驱动增长。", "這家企業依靠創新驅動增長。", "zhè jiā qǐ yè yī kào chuàng xīn qū dòng zēng zhǎng."], kw: [8] },
  { d: "zv", q: ["由数据驱动的新技术，正在颠覆传统制造业。", "由數據驅動的新技術，正在顛覆傳統製造業。", "yóu shù jù qū dòng de xīn jì shù, zhèng zài diān fù chuán tǒng zhì zào yè."], a: "Những công nghệ mới được dữ liệu dẫn dắt đang làm đảo lộn ngành chế tạo truyền thống.", kw: [1, 8], kv: ["đảo lộn", "dữ liệu"] }
 ],
 order: [
  { a: ["互联网/彻底/颠覆了/传统的/购物方式", "互聯網/徹底/顛覆了/傳統的/購物方式", "hù lián wǎng chè dǐ diān fù le chuán tǒng de gòu wù fāng shì"], v: 1, vi: "Internet đã đảo lộn hoàn toàn phương thức mua sắm truyền thống." },
  { a: ["人类/正面临/一场/前所未有的/技术革命", "人類/正面臨/一場/前所未有的/技術革命", "rén lèi zhèng miàn lín yì chǎng qián suǒ wèi yǒu de jì shù gé mìng"], v: 2, vi: "Nhân loại đang đối mặt một cuộc cách mạng công nghệ chưa từng có." },
  { a: ["数据/过度集中/会/埋下/安全隐患", "數據/過度集中/會/埋下/安全隱患", "shù jù guò dù jí zhōng huì mái xià ān quán yǐn huàn"], v: 3, vi: "Dữ liệu tập trung quá mức sẽ gieo mầm hiểm họa an toàn." },
  { a: ["电子支付/正在/逐步/取代/现金交易", "電子支付/正在/逐步/取代/現金交易", "diàn zǐ zhī fù zhèng zài zhú bù qǔ dài xiàn jīn jiāo yì"], v: 4, vi: "Thanh toán điện tử đang dần thay thế giao dịch tiền mặt." },
  { a: ["有人/企图/利用/虚假信息/操控舆论", "有人/企圖/利用/虛假信息/操控輿論", "yǒu rén qǐ tú lì yòng xū jiǎ xìn xī cāo kòng yú lùn"], v: 5, vi: "Có kẻ toan dùng thông tin giả để thao túng dư luận." },
  { a: ["这家公司/致力于/研发/尖端/医疗设备", "這家公司/致力於/研發/尖端/醫療設備", "zhè jiā gōng sī zhì lì yú yán fā jiān duān yī liáo shè bèi"], v: 6, vi: "Công ty này dốc sức nghiên cứu phát triển thiết bị y tế tối tân." },
  { a: ["法律/赋予/公民/言论自由的/权利", "法律/賦予/公民/言論自由的/權利", "fǎ lǜ fù yǔ gōng mín yán lùn zì yóu de quán lì"], v: 7, vi: "Pháp luật trao cho công dân quyền tự do ngôn luận." },
  { a: ["这座城市的/经济发展/主要/依靠/创新驱动", "這座城市的/經濟發展/主要/依靠/創新驅動", "zhè zuò chéng shì de jīng jì fā zhǎn zhǔ yào yī kào chuàng xīn qū dòng"], v: 8, vi: "Phát triển kinh tế của thành phố này chủ yếu dựa vào đổi mới làm động lực." }
 ]
},
test: {
 listen: {
  lec: { title: "Tin tức: Quy định thẩm định đạo đức AI chính thức có hiệu lực",
   zh: ["据新华社报道，我国首个人工智能伦理审查办法近日正式施行。办法规定，涉及人脸识别、医疗诊断等高风险领域的人工智能项目，在投入使用前必须通过伦理审查。审查重点包括算法是否存在歧视、个人数据是否得到充分保护等。专家指出，这一办法的出台，意味着人工智能发展正从“重速度”转向“重安全”。",
        "據新華社報道，我國首個人工智能倫理審查辦法近日正式施行。辦法規定，涉及人臉識別、醫療診斷等高風險領域的人工智能項目，在投入使用前必須通過倫理審查。審查重點包括算法是否存在歧視、個人數據是否得到充分保護等。專家指出，這一辦法的出台，意味著人工智能發展正從「重速度」轉向「重安全」。",
        "jù xīn huá shè bào dào, wǒ guó shǒu gè rén gōng zhì néng lún lǐ shěn chá bàn fǎ jìn rì zhèng shì shī xíng. bàn fǎ guī dìng, shè jí rén liǎn shí bié, yī liáo zhěn duàn děng gāo fēng xiǎn lǐng yù de rén gōng zhì néng xiàng mù, zài tóu rù shǐ yòng qián bì xū tōng guò lún lǐ shěn chá. shěn chá zhòng diǎn bāo kuò suàn fǎ shì fǒu cún zài qí shì, gè rén shù jù shì fǒu dé dào chōng fèn bǎo hù děng. zhuān jiā zhǐ chū, zhè yí bàn fǎ de chū tái, yì wèi zhe rén gōng zhì néng fā zhǎn zhèng cóng “zhòng sù dù” zhuǎn xiàng “zhòng ān quán”."] },
  dlg: { title: ["学术对话：用人工智能写论文可以吗？", "學術對話：用人工智能寫論文可以嗎？"], lines: [
   ["female", "李教授，现在很多同学用人工智能帮忙写论文，您怎么看？", "李教授，現在很多同學用人工智能幫忙寫論文，您怎麼看？", "lǐ jiào shòu, xiàn zài hěn duō tóng xué yòng rén gōng zhì néng bāng máng xiě lùn wén, nín zěn me kàn?"],
   ["male", "把它当作查资料、改语法的工具，我并不反对。但如果整篇文章都让机器写，那就是学术不端了。", "把它當作查資料、改語法的工具，我並不反對。但如果整篇文章都讓機器寫，那就是學術不端了。", "bǎ tā dàng zuò chá zī liào, gǎi yǔ fǎ de gōng jù, wǒ bìng bù fǎn duì. dàn rú guǒ zhěng piān wén zhāng dōu ràng jī qì xiě, nà jiù shì xué shù bù duān le."],
   ["female", "可是人工智能写得又快又好，以后会不会取代我们自己的思考？", "可是人工智能寫得又快又好，以後會不會取代我們自己的思考？", "kě shì rén gōng zhì néng xiě de yòu kuài yòu hǎo, yǐ hòu huì bu huì qǔ dài wǒ men zì jǐ de sī kǎo?"],
   ["male", "它能模仿语言，却无法替你提出真正有价值的问题。思考能力恰恰是机器最难取代的。", "它能模仿語言，卻無法替你提出真正有價值的問題。思考能力恰恰是機器最難取代的。", "tā néng mó fǎng yǔ yán, què wú fǎ tì nǐ tí chū zhēn zhèng yǒu jià zhí de wèn tí. sī kǎo néng lì qià qià shì jī qì zuì nán qǔ dài de."],
   ["female", "那我们应该怎样合理使用它呢？", "那我們應該怎樣合理使用它呢？", "nà wǒ men yīng gāi zěn yàng hé lǐ shǐ yòng tā ne?"],
   ["male", "首先要说明哪些部分用了人工智能，其次要亲自核对它提供的信息，以免出现事实错误。", "首先要說明哪些部分用了人工智能，其次要親自核對它提供的信息，以免出現事實錯誤。", "shǒu xiān yào shuō míng nǎ xiē bù fen yòng le rén gōng zhì néng, qí cì yào qīn zì hé duì tā tí gōng de xìn xī, yǐ miǎn chū xiàn shì shí cuò wù."],
   ["female", "听说它有时候还会编造参考文献？", "聽說它有時候還會編造參考文獻？", "tīng shuō tā yǒu shí hou hái huì biān zào cān kǎo wén xiàn?"],
   ["male", "对，这正是最大的隐患之一。所以无论技术多么先进，最终为论文负责的都是作者本人。", "對，這正是最大的隱患之一。所以無論技術多麼先進，最終為論文負責的都是作者本人。", "duì, zhè zhèng shì zuì dà de yǐn huàn zhī yī. suǒ yǐ wú lùn jì shù duō me xiān jìn, zuì zhōng wèi lùn wén fù zé de dōu shì zuò zhě běn rén."]
  ] },
  qs: [
   { q: ["根据新闻，哪些人工智能项目必须通过伦理审查？", "根據新聞，哪些人工智能項目必須通過倫理審查？", "gēn jù xīn wén, nǎ xiē rén gōng zhì néng xiàng mù bì xū tōng guò lún lǐ shěn chá?"], o: [["所有手机应用", "所有手機應用"], ["人脸识别、医疗诊断等高风险项目", "人臉識別、醫療診斷等高風險項目"], ["只有政府项目", "只有政府項目"], ["外国企业的项目", "外國企業的項目"]], a: 1, e: "涉及人脸识别、医疗诊断等高风险领域的人工智能项目…必须通过伦理审查." },
   { q: ["专家认为这一办法意味着什么？", "專家認為這一辦法意味著什麼？", "zhuān jiā rèn wéi zhè yí bàn fǎ yì wèi zhe shén me?"], o: [["人工智能发展将停止", "人工智能發展將停止"], ["发展正从“重速度”转向“重安全”", "發展正從「重速度」轉向「重安全」"], ["算法不再需要审查", "算法不再需要審查"], ["个人数据可以随意使用", "個人數據可以隨意使用"]], a: 1, e: "意味着人工智能发展正从“重速度”转向“重安全”." },
   { q: ["李教授对学生使用人工智能的态度是：", "李教授對學生使用人工智能的態度是：", "lǐ jiào shòu duì xué sheng shǐ yòng rén gōng zhì néng de tài dù shì:"], o: [["完全禁止", "完全禁止"], ["可以查资料、改语法，但不能整篇代写", "可以查資料、改語法，但不能整篇代寫"], ["鼓励整篇代写", "鼓勵整篇代寫"], ["无所谓", "無所謂"]], a: 1, e: "把它当作查资料、改语法的工具，我并不反对。但如果整篇文章都让机器写，那就是学术不端了." },
   { q: ["李教授认为最大的隐患之一是什么？", "李教授認為最大的隱患之一是什麼？", "lǐ jiào shòu rèn wéi zuì dà de yǐn huàn zhī yī shì shén me?"], o: [["速度太慢", "速度太慢"], ["价格太贵", "價格太貴"], ["可能编造参考文献", "可能編造參考文獻"], ["语法错误太多", "語法錯誤太多"]], a: 2, e: "听说它有时候还会编造参考文献？——对，这正是最大的隐患之一." }
  ]
 },
 speak: {
  read: 3,
  tips: "Cặp 既不能…也不必… đọc cân nhịp; liệt kê ba giải pháp ngắt rõ sau mỗi dấu phẩy; 归根到底 dừng ngắn rồi đọc chậm câu kết.",
  prompt: ["有人认为人工智能将取代大部分人类工作，你同意吗？请谈谈你的看法。", "有人認為人工智能將取代大部分人類工作，你同意嗎？請談談你的看法。", "yǒu rén rèn wéi rén gōng zhì néng jiāng qǔ dài dà bù fen rén lèi gōng zuò, nǐ tóng yì ma? qǐng tán tan nǐ de kàn fǎ."],
  pvi: "Có người cho rằng AI sẽ thay thế phần lớn công việc của con người. Bạn có đồng ý không? (1–2 phút)",
  outline: ["Nêu lập trường: đồng ý / không đồng ý / đồng ý một phần.", "Thừa nhận: công việc lặp lại sẽ bị thay thế (ví dụ).", "Phản biện: sáng tạo, đồng cảm, phán đoán phức tạp khó bị thay thế – dùng 之所以…是因为….", "Đề xuất: 倘若 chịu học kỹ năng mới thì không sợ bị đào thải; kết luận."],
  kw: [["人工智能", "人工智能"], ["取代", "取代"], ["颠覆", "顛覆"], ["隐患", "隱患"], ["倘若", "倘若"], ["之所以", "之所以"], ["创造力", "創造力"], ["工作", "工作"]],
  model: ["我不完全同意这种看法。人工智能确实会取代一些重复性的工作，比如流水线上的装配和简单的数据录入。但是，人工智能之所以强大，是因为它能高效处理数据，而不是因为它真正理解世界。那些需要创造力、同理心和复杂判断的工作，机器在短时间内很难胜任。倘若我们能不断学习新技能，就不必害怕被淘汰。在我看来，未来更可能的情况是人与机器分工合作，而不是机器完全取代人类。",
          "我不完全同意這種看法。人工智能確實會取代一些重複性的工作，比如流水線上的裝配和簡單的數據錄入。但是，人工智能之所以強大，是因為它能高效處理數據，而不是因為它真正理解世界。那些需要創造力、同理心和複雜判斷的工作，機器在短時間內很難勝任。倘若我們能不斷學習新技能，就不必害怕被淘汰。在我看來，未來更可能的情況是人與機器分工合作，而不是機器完全取代人類。",
          "wǒ bù wán quán tóng yì zhè zhǒng kàn fǎ. rén gōng zhì néng què shí huì qǔ dài yì xiē chóng fù xìng de gōng zuò, bǐ rú liú shuǐ xiàn shang de zhuāng pèi hé jiǎn dān de shù jù lù rù. dàn shì, rén gōng zhì néng zhī suǒ yǐ qiáng dà, shì yīn wèi tā néng gāo xiào chǔ lǐ shù jù, ér bú shì yīn wèi tā zhēn zhèng lǐ jiě shì jiè. nà xiē xū yào chuàng zào lì, tóng lǐ xīn hé fù zá pàn duàn de gōng zuò, jī qì zài duǎn shí jiān nèi hěn nán shèng rèn. tǎng ruò wǒ men néng bú duàn xué xí xīn jì néng, jiù bú bì hài pà bèi táo tài. zài wǒ kàn lái, wèi lái gèng kě néng de qíng kuàng shì rén yǔ jī qì fēn gōng hé zuò, ér bú shì jī qì wán quán qǔ dài rén lèi."]
 },
 read: {
  title: ["算法推荐：方便还是陷阱？", "算法推薦：方便還是陷阱？"],
  paras: [
   ["打开手机，新闻、短视频和购物网站似乎总能猜中你的心思：你喜欢什么，它就推荐什么。这背后是一套复杂的推荐算法，它根据你的浏览记录、停留时间和点赞行为，不断计算你可能感兴趣的内容。",
    "打開手機，新聞、短視頻和購物網站似乎總能猜中你的心思：你喜歡什麼，它就推薦什麼。這背後是一套複雜的推薦算法，它根據你的瀏覽記錄、停留時間和點讚行為，不斷計算你可能感興趣的內容。",
    "dǎ kāi shǒu jī, xīn wén, duǎn shì pín hé gòu wù wǎng zhàn sì hū zǒng néng cāi zhòng nǐ de xīn si: nǐ xǐ huan shén me, tā jiù tuī jiàn shén me. zhè bèi hòu shì yí tào fù zá de tuī jiàn suàn fǎ, tā gēn jù nǐ de liú lǎn jì lù, tíng liú shí jiān hé diǎn zàn xíng wéi, bú duàn jì suàn nǐ kě néng gǎn xìng qù de nèi róng."],
   ["对用户来说，算法推荐无疑节省了寻找信息的时间；对平台来说，它能延长用户的使用时间，带来更多广告收入。然而，越来越多的研究者开始担心“信息茧房”的问题：当一个人长期只接触符合自己偏好的内容，他的视野就会逐渐变窄，甚至对不同的观点产生排斥。",
    "對用戶來說，算法推薦無疑節省了尋找信息的時間；對平台來說，它能延長用戶的使用時間，帶來更多廣告收入。然而，越來越多的研究者開始擔心「信息繭房」的問題：當一個人長期只接觸符合自己偏好的內容，他的視野就會逐漸變窄，甚至對不同的觀點產生排斥。",
    "duì yòng hù lái shuō, suàn fǎ tuī jiàn wú yí jié shěng le xún zhǎo xìn xī de shí jiān; duì píng tái lái shuō, tā néng yán cháng yòng hù de shǐ yòng shí jiān, dài lái gèng duō guǎng gào shōu rù. rán ér, yuè lái yuè duō de yán jiū zhě kāi shǐ dān xīn “xìn xī jiǎn fáng” de wèn tí: dāng yí ge rén cháng qī zhǐ jiē chù fú hé zì jǐ piān hào de nèi róng, tā de shì yě jiù huì zhú jiàn biàn zhǎi, shèn zhì duì bù tóng de guān diǎn chǎn shēng pái chì."],
   ["更值得警惕的是，推荐结果并非完全中立。平台可以通过调整算法，决定哪些内容被更多人看到，哪些内容被悄悄隐藏。为此，一些国家已经要求平台公开推荐规则，并允许用户关闭个性化推荐。",
    "更值得警惕的是，推薦結果並非完全中立。平台可以通過調整算法，決定哪些內容被更多人看到，哪些內容被悄悄隱藏。為此，一些國家已經要求平台公開推薦規則，並允許用戶關閉個性化推薦。",
    "gèng zhí de jǐng tì de shì, tuī jiàn jié guǒ bìng fēi wán quán zhōng lì. píng tái kě yǐ tōng guò tiáo zhěng suàn fǎ, jué dìng nǎ xiē nèi róng bèi gèng duō rén kàn dào, nǎ xiē nèi róng bèi qiāo qiāo yǐn cáng. wèi cǐ, yì xiē guó jiā yǐ jīng yāo qiú píng tái gōng kāi tuī jiàn guī zé, bìng yǔn xǔ yòng hù guān bì gè xìng huà tuī jiàn."],
   ["专家建议，普通用户也应主动打破信息茧房，比如定期关注不同领域的内容，养成多方核实信息的习惯。技术本身并无好坏，关键在于我们是否保持清醒和独立的判断。",
    "專家建議，普通用戶也應主動打破信息繭房，比如定期關注不同領域的內容，養成多方核實信息的習慣。技術本身並無好壞，關鍵在於我們是否保持清醒和獨立的判斷。",
    "zhuān jiā jiàn yì, pǔ tōng yòng hù yě yīng zhǔ dòng dǎ pò xìn xī jiǎn fáng, bǐ rú dìng qī guān zhù bù tóng lǐng yù de nèi róng, yǎng chéng duō fāng hé shí xìn xī de xí guàn. jì shù běn shēn bìng wú hǎo huài, guān jiàn zài yú wǒ men shì fǒu bǎo chí qīng xǐng hé dú lì de pàn duàn."]
  ],
  qs: [
   { q: ["推荐算法主要根据什么来计算用户可能感兴趣的内容？", "推薦算法主要根據什麼來計算用戶可能感興趣的內容？", "tuī jiàn suàn fǎ zhǔ yào gēn jù shén me lái jì suàn yòng hù kě néng gǎn xìng qù de nèi róng?"], o: [["用户的年龄和职业", "用戶的年齡和職業"], ["浏览记录、停留时间和点赞行为", "瀏覽記錄、停留時間和點讚行為"], ["朋友的推荐", "朋友的推薦"], ["随机选择", "隨機選擇"]], a: 1, e: "它根据你的浏览记录、停留时间和点赞行为，不断计算你可能感兴趣的内容." },
   { q: ["文中的“信息茧房”指的是什么？", "文中的「信息繭房」指的是什麼？", "wén zhōng de “xìn xī jiǎn fáng” zhǐ de shì shén me?"], o: [["手机的存储空间", "手機的存儲空間"], ["长期只接触符合偏好的内容，视野变窄", "長期只接觸符合偏好的內容，視野變窄"], ["平台的广告收入", "平台的廣告收入"], ["一种新型手机", "一種新型手機"]], a: 1, e: "当一个人长期只接触符合自己偏好的内容，他的视野就会逐渐变窄." },
   { q: ["作者认为普通用户应该怎么做？", "作者認為普通用戶應該怎麼做？", "zuò zhě rèn wéi pǔ tōng yòng hù yīng gāi zěn me zuò?"], o: [["完全不用手机", "完全不用手機"], ["主动关注不同领域，多方核实信息", "主動關注不同領域，多方核實信息"], ["只看平台推荐的内容", "只看平台推薦的內容"], ["要求平台关闭", "要求平台關閉"]], a: 1, e: "主动打破信息茧房，比如定期关注不同领域的内容，养成多方核实信息的习惯." }
  ]
 },
 write: {
  prompt: ["“人工智能让学习变得更容易了，也让学生变得更懒了。”你同意这种说法吗？请写一篇150～250字的短文。", "「人工智能讓學習變得更容易了，也讓學生變得更懶了。」你同意這種說法嗎？請寫一篇150～250字的短文。", "“rén gōng zhì néng ràng xué xí biàn de gèng róng yì le, yě ràng xué sheng biàn de gèng lǎn le.” nǐ tóng yì zhè zhǒng shuō fǎ ma? qǐng xiě yì piān zì de duǎn wén."],
  pvi: "“AI khiến việc học dễ hơn nhưng cũng khiến học sinh lười hơn.” Bạn có đồng ý không? Viết đoạn văn 150–250 chữ.",
  min: 150, max: 250,
  hints: [["取代", "取代"], ["颠覆", "顛覆"], ["隐患", "隱患"], ["驱动", "驅動"], ["赋予", "賦予"], ["前所未有", "前所未有"]],
  structs: [["之所以……是因为……", "之所以……是因為……"], ["倘若……就……", "倘若……就……"], ["以免", "以免"]],
  check: ["Nêu rõ quan điểm ở câu đầu.", "Phân tích được cả mặt lợi và mặt hại.", "Dùng đúng ít nhất 2 cấu trúc ngữ pháp của bài.", "Dùng ít nhất 3 từ mới, đúng kết hợp từ.", "Có đề xuất / kết luận, độ dài 150–250 chữ."],
  model: ["我认为人工智能既让学习变得更容易，也带来了新的隐患。一方面，它能以前所未有的速度回答问题、整理资料，帮助学生节省大量时间。另一方面，倘若学生把所有作业都交给机器完成，就会逐渐失去独立思考的能力。有些同学之所以成绩下降，正是因为过度依赖人工智能。因此，我们应当把它当作学习的助手，而不是让它取代自己的思考。使用时还要主动核对信息，以免被错误内容误导。只有合理使用，技术才能真正驱动我们进步。",
          "我認為人工智能既讓學習變得更容易，也帶來了新的隱患。一方面，它能以前所未有的速度回答問題、整理資料，幫助學生節省大量時間。另一方面，倘若學生把所有作業都交給機器完成，就會逐漸失去獨立思考的能力。有些同學之所以成績下降，正是因為過度依賴人工智能。因此，我們應當把它當作學習的助手，而不是讓它取代自己的思考。使用時還要主動核對信息，以免被錯誤內容誤導。只有合理使用，技術才能真正驅動我們進步。",
          "wǒ rèn wéi rén gōng zhì néng jì ràng xué xí biàn de gèng róng yì, yě dài lái le xīn de yǐn huàn. yì fāng miàn, tā néng yǐ qián suǒ wèi yǒu de sù dù huí dá wèn tí, zhěng lǐ zī liào, bāng zhù xué sheng jié shěng dà liàng shí jiān. lìng yì fāng miàn, tǎng ruò xué sheng bǎ suǒ yǒu zuò yè dōu jiāo gěi jī qì wán chéng, jiù huì zhú jiàn shī qù dú lì sī kǎo de néng lì. yǒu xiē tóng xué zhī suǒ yǐ chéng jì xià jiàng, zhèng shì yīn wèi guò dù yī lài rén gōng zhì néng. yīn cǐ, wǒ men yīng dāng bǎ tā dàng zuò xué xí de zhù shǒu, ér bú shì ràng tā qǔ dài zì jǐ de sī kǎo. shǐ yòng shí hái yào zhǔ dòng hé duì xìn xī, yǐ miǎn bèi cuò wù nèi róng wù dǎo. zhǐ yǒu hé lǐ shǐ yòng, jì shù cái néng zhēn zhèng qū dòng wǒ men jìn bù."]
 },
 trans: {
  src: "Công nghệ trí tuệ nhân tạo đang thay đổi thế giới với tốc độ chưa từng có. Tuy nhiên, nếu thiếu sự quản lý hữu hiệu, nó có thể trở thành hiểm họa tiềm ẩn của xã hội.",
  model: ["人工智能技术正以前所未有的速度改变世界。然而，倘若缺乏有效的监管，它就可能成为社会的隐患。", "人工智能技術正以前所未有的速度改變世界。然而，倘若缺乏有效的監管，它就可能成為社會的隱患。", "rén gōng zhì néng jì shù zhèng yǐ qián suǒ wèi yǒu de sù dù gǎi biàn shì jiè. rán ér, tǎng ruò quē fá yǒu xiào de jiān guǎn, tā jiù kě néng chéng wéi shè huì de yǐn huàn."],
  kw: [["前所未有", "前所未有"], ["倘若", "倘若"], ["隐患", "隱患"]],
  check: ["Dịch đủ 2 câu, không bỏ ý.", "“với tốc độ chưa từng có” → 以前所未有的速度.", "Câu giả thiết dùng 倘若…就… (văn viết).", "“hiểm họa tiềm ẩn” → 隐患; câu văn mạch lạc."]
 }
}
},
{
id: "l03", no: 3, level: 7, icon: "🎨",
topic: ["文艺", "文藝", "wén yì"],
vi: "Văn học & Nghệ thuật đương đại",
genre: ["文艺评论", "文藝評論"],
summary: "Bài bình luận văn nghệ phân tích vì sao một tiểu thuyết về gia đình bình thường lại lay động hàng triệu độc giả: ý tưởng, cảm hứng, cách khắc họa nhân vật và vai trò của người đọc.",
text: {
 title: ["一部小说为何能打动千万读者", "一部小說為何能打動千萬讀者", "yí bù xiǎo shuō wèi hé néng dǎ dòng qiān wàn dú zhě"],
 paras: [
  { zh: ["近年来，一部描写普通家庭三代人命运的长篇小说意外走红，被改编成电视剧后更是引发了广泛共鸣。许多读者表示，书中人物的悲欢离合，仿佛就是自己家庭的缩影。一部没有离奇情节的作品，为何具有如此强大的感染力？",
         "近年來，一部描寫普通家庭三代人命運的長篇小說意外走紅，被改編成電視劇後更是引發了廣泛共鳴。許多讀者表示，書中人物的悲歡離合，彷彿就是自己家庭的縮影。一部沒有離奇情節的作品，為何具有如此強大的感染力？",
         "jìn nián lái, yí bù miáo xiě pǔ tōng jiā tíng sān dài rén mìng yùn de cháng piān xiǎo shuō yì wài zǒu hóng, bèi gǎi biān chéng diàn shì jù hòu gèng shì yǐn fā le guǎng fàn gòng míng. xǔ duō dú zhě biǎo shì, shū zhōng rén wù de bēi huān lí hé, fǎng fú jiù shì zì jǐ jiā tíng de suō yǐng. yí bù méi yǒu lí qí qíng jié de zuò pǐn, wèi hé jù yǒu rú cǐ qiáng dà de gǎn rǎn lì?"],
    vi: "Những năm gần đây, một cuốn tiểu thuyết dài miêu tả số phận ba thế hệ của một gia đình bình thường bất ngờ nổi tiếng, sau khi được chuyển thể thành phim truyền hình lại càng khơi dậy sự đồng cảm rộng rãi. Nhiều độc giả cho biết những vui buồn hợp tan của nhân vật trong sách dường như chính là hình ảnh thu nhỏ của gia đình mình. Một tác phẩm không có tình tiết ly kỳ, vì sao lại có sức lay động mạnh mẽ đến vậy?",
    st: ["设问引入", "設問引入"], stvi: "Mở bài: nêu hiện tượng tác phẩm “gây sốt”, kết đoạn bằng câu hỏi gợi mở (设问) làm trục cho cả bài." },
  { zh: ["作者在接受采访时透露，这部小说的构思长达十年。她走访了几十个家庭，记录下大量真实的生活细节，许多创作灵感都来自这些平凡的故事。所谓好作品，就是从真实生活中生长出来的作品，而不是闭门造车的产物。",
         "作者在接受採訪時透露，這部小說的構思長達十年。她走訪了幾十個家庭，記錄下大量真實的生活細節，許多創作靈感都來自這些平凡的故事。所謂好作品，就是從真實生活中生長出來的作品，而不是閉門造車的產物。",
         "zuò zhě zài jiē shòu cǎi fǎng shí tòu lù, zhè bù xiǎo shuō de gòu sī cháng dá shí nián. tā zǒu fǎng le jǐ shí ge jiā tíng, jì lù xià dà liàng zhēn shí de shēng huó xì jié, xǔ duō chuàng zuò líng gǎn dōu lái zì zhè xiē píng fán de gù shi. suǒ wèi hǎo zuò pǐn, jiù shì cóng zhēn shí shēng huó zhōng shēng zhǎng chū lái de zuò pǐn, ér bú shì bì mén zào chē de chǎn wù."],
    vi: "Tác giả khi trả lời phỏng vấn đã tiết lộ, ý tưởng của cuốn tiểu thuyết này được ấp ủ suốt mười năm. Bà đã đến thăm hàng chục gia đình, ghi lại vô số chi tiết đời sống chân thực, nhiều cảm hứng sáng tác đều đến từ những câu chuyện bình dị ấy. Cái gọi là tác phẩm hay, chính là tác phẩm lớn lên từ cuộc sống chân thực, chứ không phải sản phẩm của việc đóng cửa tưởng tượng.",
    st: ["分析原因一：真实", "分析原因一：真實"], stvi: "Thân bài 1: lý do thứ nhất – tính chân thực của chất liệu; định nghĩa lại “tác phẩm hay” bằng 所谓…就是…, đối lập 而不是." },
  { zh: ["评论家认为，这部小说最成功之处在于人物塑造。作者用细腻的笔触刻画了一位坚韧的母亲：她不善言辞，却用一顿顿家常饭维系着整个家庭。这样的形象之所以动人，乃是因为它朴素而真实，让每位读者都能找到情感的寄托。",
         "評論家認為，這部小說最成功之處在於人物塑造。作者用細膩的筆觸刻畫了一位堅韌的母親：她不善言辭，卻用一頓頓家常飯維繫著整個家庭。這樣的形象之所以動人，乃是因為它樸素而真實，讓每位讀者都能找到情感的寄託。",
         "píng lùn jiā rèn wéi, zhè bù xiǎo shuō zuì chéng gōng zhī chù zài yú rén wù sù zào. zuò zhě yòng xì nì de bǐ chù kè huà le yí wèi jiān rèn de mǔ qīn: tā bú shàn yán cí, què yòng yí dùn dùn jiā cháng fàn wéi xì zhe zhěng gè jiā tíng. zhè yàng de xíng xiàng zhī suǒ yǐ dòng rén, nǎi shì yīn wèi tā pǔ sù ér zhēn shí, ràng měi wèi dú zhě dōu néng zhǎo dào qíng gǎn de jì tuō."],
    vi: "Các nhà phê bình cho rằng điểm thành công nhất của cuốn tiểu thuyết nằm ở việc khắc họa nhân vật. Tác giả dùng ngòi bút tinh tế khắc họa một người mẹ kiên cường: bà không giỏi ăn nói, nhưng dùng từng bữa cơm gia đình để gắn kết cả nhà. Hình tượng như vậy sở dĩ cảm động, chính là vì nó giản dị mà chân thực, khiến mỗi độc giả đều tìm thấy chỗ gửi gắm tình cảm.",
    st: ["分析原因二：人物", "分析原因二：人物"], stvi: "Thân bài 2: lý do thứ hai – nghệ thuật khắc họa nhân vật; dẫn chứng hình tượng người mẹ, lý giải bằng 之所以…乃是因为…" },
  { zh: ["当然，文学鉴赏离不开读者自身的体验。同样一段文字，有人读出了温情，有人读出了无奈，这正是文学的韵味所在。与其急于寻找标准答案，不如放慢脚步，在字里行间体会作者的用心。毕竟，每一次认真的阅读，都是一场与作者的对话。",
         "當然，文學鑑賞離不開讀者自身的體驗。同樣一段文字，有人讀出了溫情，有人讀出了無奈，這正是文學的韻味所在。與其急於尋找標準答案，不如放慢腳步，在字裡行間體會作者的用心。畢竟，每一次認真的閱讀，都是一場與作者的對話。",
         "dāng rán, wén xué jiàn shǎng lí bu kāi dú zhě zì shēn de tǐ yàn. tóng yàng yí duàn wén zì, yǒu rén dú chū le wēn qíng, yǒu rén dú chū le wú nài, zhè zhèng shì wén xué de yùn wèi suǒ zài. yǔ qí jí yú xún zhǎo biāo zhǔn dá àn, bù rú fàng màn jiǎo bù, zài zì lǐ háng jiān tǐ huì zuò zhě de yòng xīn. bì jìng, měi yí cì rèn zhēn de yuè dú, dōu shì yì chǎng yǔ zuò zhě de duì huà."],
    vi: "Tất nhiên, việc thưởng thức văn học không thể tách rời trải nghiệm của chính người đọc. Cùng một đoạn văn, có người đọc ra sự ấm áp, có người đọc ra nỗi bất lực, đó chính là dư vị của văn chương. Thay vì vội vàng tìm đáp án chuẩn, chi bằng đi chậm lại, cảm nhận tâm huyết của tác giả giữa những dòng chữ. Suy cho cùng, mỗi lần đọc nghiêm túc đều là một cuộc đối thoại với tác giả.",
    st: ["拓展总结", "拓展總結"], stvi: "Kết bài: mở rộng sang vai trò người đọc, dùng phép đối (有人…有人…), đưa lời khuyên bằng 与其…不如…" }
 ]
},
vocab: [
 { w: ["构思", "構思", "gòu sī"], pos: "动/名", reg: "书面语", vi: "lên ý tưởng, bố cục (tác phẩm); ý tưởng",
   coll: [["艺术构思", "藝術構思", "ý tưởng nghệ thuật"], ["构思巧妙", "構思巧妙", "ý tưởng khéo léo"], ["精心构思", "精心構思", "dày công lên ý tưởng"]],
   syn: { w: ["思考", "思考", "sī kǎo"], d: "构思 là quá trình suy nghĩ để hình thành bố cục, nội dung của một tác phẩm hay thiết kế (có sản phẩm sáng tạo); 思考 là suy nghĩ nói chung về vấn đề, đạo lý (独立思考)." },
   ex: [["这篇小说构思巧妙，结尾出人意料。", "這篇小說構思巧妙，結尾出人意料。", "zhè piān xiǎo shuō gòu sī qiǎo miào, jié wěi chū rén yì liào.", "Truyện này ý tưởng khéo léo, cái kết bất ngờ."],
        ["设计师花了半年时间构思这座博物馆的外观。", "設計師花了半年時間構思這座博物館的外觀。", "shè jì shī huā le bàn nián shí jiān gòu sī zhè zuò bó wù guǎn de wài guān.", "Nhà thiết kế mất nửa năm để lên ý tưởng cho diện mạo của bảo tàng này."]] },
 { w: ["灵感", "靈感", "líng gǎn"], pos: "名", reg: "中性", vi: "cảm hứng (sáng tạo)",
   coll: [["创作灵感", "創作靈感", "cảm hứng sáng tác"], ["激发灵感", "激發靈感", "khơi gợi cảm hứng"], ["灵感来源", "靈感來源", "nguồn cảm hứng"]],
   syn: { w: ["想法", "想法", "xiǎng fǎ"], d: "灵感 là ý tưởng sáng tạo bất chợt nảy sinh, thường trong nghệ thuật, khoa học; 想法 là ý kiến, suy nghĩ nói chung, không nhất thiết có tính sáng tạo (你有什么想法？)." },
   ex: [["这首歌的创作灵感来自一次海边旅行。", "這首歌的創作靈感來自一次海邊旅行。", "zhè shǒu gē de chuàng zuò líng gǎn lái zì yí cì hǎi biān lǚ xíng.", "Cảm hứng sáng tác của bài hát này đến từ một chuyến du lịch biển."],
        ["散步常常能激发人的灵感。", "散步常常能激發人的靈感。", "sàn bù cháng cháng néng jī fā rén de líng gǎn.", "Đi dạo thường có thể khơi gợi cảm hứng của con người."]] },
 { w: ["鉴赏", "鑑賞", "jiàn shǎng"], pos: "动", reg: "书面语", vi: "thẩm định và thưởng thức (nghệ thuật)",
   coll: [["艺术鉴赏", "藝術鑑賞", "thưởng thức nghệ thuật"], ["鉴赏能力", "鑑賞能力", "năng lực thẩm định"], ["文学鉴赏", "文學鑑賞", "cảm thụ văn học"]],
   syn: { w: ["欣赏", "欣賞", "xīn shǎng"], d: "鉴赏 bao gồm thẩm định giá trị bằng hiểu biết chuyên môn (đồ cổ, thư họa, văn học); 欣赏 là thưởng thức, yêu thích nói chung (欣赏风景), còn có nghĩa “đánh giá cao một người” (我很欣赏他)." },
   ex: [["这门课旨在提高学生的艺术鉴赏能力。", "這門課旨在提高學生的藝術鑑賞能力。", "zhè mén kè zhǐ zài tí gāo xué sheng de yì shù jiàn shǎng néng lì.", "Môn học này nhằm nâng cao năng lực thưởng thức nghệ thuật của sinh viên."],
        ["鉴赏古代书画需要深厚的历史知识。", "鑑賞古代書畫需要深厚的歷史知識。", "jiàn shǎng gǔ dài shū huà xū yào shēn hòu de lì shǐ zhī shi.", "Thẩm định thư họa cổ cần kiến thức lịch sử sâu dày."]] },
 { w: ["韵味", "韻味", "yùn wèi"], pos: "名", reg: "书面语", vi: "dư vị, ý vị, nét duyên",
   coll: [["富有韵味", "富有韻味", "giàu dư vị"], ["别有韵味", "別有韻味", "có nét duyên riêng"], ["古典韵味", "古典韻味", "phong vị cổ điển"]],
   syn: { w: ["味道", "味道", "wèi dào"], d: "韵味 là dư vị thẩm mỹ, ý vị sâu xa của nghệ thuật, phong cách (thơ, nhạc, dáng vẻ); 味道 trước hết là mùi vị đồ ăn, nghĩa bóng là cảm giác chung (有点儿过年的味道)." },
   ex: [["这首古诗语言简练，却富有韵味。", "這首古詩語言簡練，卻富有韻味。", "zhè shǒu gǔ shī yǔ yán jiǎn liàn, què fù yǒu yùn wèi.", "Bài thơ cổ này ngôn ngữ cô đọng nhưng giàu dư vị."],
        ["老街的石板路和木门别有一番韵味。", "老街的石板路和木門別有一番韻味。", "lǎo jiē de shí bǎn lù hé mù mén bié yǒu yì fān yùn wèi.", "Con đường lát đá và những cánh cửa gỗ của phố cổ mang một nét duyên riêng."]] },
 { w: ["细腻", "細膩", "xì nì"], pos: "形", reg: "中性", vi: "tinh tế, tỉ mỉ (tình cảm, cách miêu tả); mịn màng",
   coll: [["情感细腻", "情感細膩", "tình cảm tinh tế"], ["描写细腻", "描寫細膩", "miêu tả tinh tế"], ["细腻的笔触", "細膩的筆觸", "ngòi bút tinh tế"]],
   syn: { w: ["细致", "細緻", "xì zhì"], d: "细腻 thiên về sự tinh tế của tình cảm, cách thể hiện nghệ thuật, hoặc chất liệu mịn; 细致 thiên về thái độ làm việc cẩn thận, chu đáo (工作细致、细致地检查)." },
   ex: [["这部电影对人物内心的描写非常细腻。", "這部電影對人物內心的描寫非常細膩。", "zhè bù diàn yǐng duì rén wù nèi xīn de miáo xiě fēi cháng xì nì.", "Bộ phim này miêu tả nội tâm nhân vật rất tinh tế."],
        ["她是一个情感细腻的人，很容易被小事感动。", "她是一個情感細膩的人，很容易被小事感動。", "tā shì yí ge qíng gǎn xì nì de rén, hěn róng yì bèi xiǎo shì gǎn dòng.", "Cô ấy là người tình cảm tinh tế, rất dễ cảm động vì những chuyện nhỏ."]] },
 { w: ["塑造", "塑造", "sù zào"], pos: "动", reg: "书面语", vi: "khắc họa, xây dựng (hình tượng); nhào nặn",
   coll: [["塑造形象", "塑造形象", "xây dựng hình tượng"], ["塑造人物", "塑造人物", "khắc họa nhân vật"], ["塑造性格", "塑造性格", "hình thành tính cách"]],
   syn: { w: ["创造", "創造", "chuàng zào"], d: "塑造 là nhào nặn, xây dựng nên hình tượng, tính cách, thương hiệu (nhấn mạnh quá trình định hình); 创造 là tạo ra cái mới chưa từng có (创造奇迹、创造财富)." },
   ex: [["演员成功塑造了一位平凡而伟大的乡村教师。", "演員成功塑造了一位平凡而偉大的鄉村教師。", "yǎn yuán chéng gōng sù zào le yí wèi píng fán ér wěi dà de xiāng cūn jiào shī.", "Diễn viên đã khắc họa thành công một thầy giáo làng bình dị mà vĩ đại."],
        ["家庭环境对孩子性格的塑造影响很大。", "家庭環境對孩子性格的塑造影響很大。", "jiā tíng huán jìng duì hái zi xìng gé de sù zào yǐng xiǎng hěn dà.", "Môi trường gia đình ảnh hưởng lớn đến việc hình thành tính cách của trẻ."]] },
 { w: ["共鸣", "共鳴", "gòng míng"], pos: "名", reg: "中性", vi: "sự đồng cảm, cộng hưởng",
   coll: [["引起共鸣", "引起共鳴", "khơi dậy đồng cảm"], ["产生共鸣", "產生共鳴", "nảy sinh đồng cảm"], ["情感共鸣", "情感共鳴", "cộng hưởng cảm xúc"]],
   syn: { w: ["同感", "同感", "tóng gǎn"], d: "共鸣 là sự cộng hưởng cảm xúc rộng lớn do tác phẩm, quan điểm khơi dậy (引起广泛共鸣); 同感 là cảm nhận giống nhau giữa các cá nhân, thường trong câu 我也有同感." },
   ex: [["这篇文章写出了年轻人的心声，引起了广泛共鸣。", "這篇文章寫出了年輕人的心聲，引起了廣泛共鳴。", "zhè piān wén zhāng xiě chū le nián qīng rén de xīn shēng, yǐn qǐ le guǎng fàn gòng míng.", "Bài viết này nói lên tiếng lòng của người trẻ, khơi dậy sự đồng cảm rộng rãi."],
        ["好的音乐能让不同文化背景的人产生共鸣。", "好的音樂能讓不同文化背景的人產生共鳴。", "hǎo de yīn yuè néng ràng bù tóng wén huà bèi jǐng de rén chǎn shēng gòng míng.", "Âm nhạc hay có thể khiến những người khác nền văn hóa cùng đồng cảm."]] },
 { w: ["感染力", "感染力", "gǎn rǎn lì"], pos: "名", reg: "中性", vi: "sức lay động, sức truyền cảm",
   coll: [["富有感染力", "富有感染力", "giàu sức truyền cảm"], ["艺术感染力", "藝術感染力", "sức lay động nghệ thuật"], ["极具感染力", "極具感染力", "cực kỳ lay động"]],
   syn: { w: ["吸引力", "吸引力", "xī yǐn lì"], d: "感染力 là sức lay động cảm xúc, khiến người khác cảm thấy giống mình (tác phẩm, lời nói, nụ cười); 吸引力 là sức hấp dẫn, lôi cuốn sự chú ý (thị trường, thành phố, công việc)." },
   ex: [["他的演讲富有感染力，台下观众热泪盈眶。", "他的演講富有感染力，台下觀眾熱淚盈眶。", "tā de yǎn jiǎng fù yǒu gǎn rǎn lì, tái xià guān zhòng rè lèi yíng kuàng.", "Bài diễn thuyết của anh ấy giàu sức truyền cảm, khán giả bên dưới rưng rưng nước mắt."],
        ["真实的故事往往比虚构的情节更有感染力。", "真實的故事往往比虛構的情節更有感染力。", "zhēn shí de gù shi wǎng wǎng bǐ xū gòu de qíng jié gèng yǒu gǎn rǎn lì.", "Câu chuyện có thật thường lay động hơn tình tiết hư cấu."]] }
],
grammar: [
 { code: "七—九 081", name: ["所谓……，就是……", "所謂……，就是……"], f: ["所谓 + 概念，（就）是 + 解释", "所謂 + 概念，（就）是 + 解釋"],
   use: "Dùng để giải thích, định nghĩa lại một khái niệm (“cái gọi là… chính là…”). Hai cách dùng: trung tính – định nghĩa thuật ngữ; hoặc đặt khái niệm trong ngoặc kép với hàm ý hoài nghi, châm biếm (所谓的“专家”).",
   ex: [["所谓“过犹不及”，就是说做得过头和做得不够一样不好。", "所謂「過猶不及」，就是說做得過頭和做得不夠一樣不好。", "suǒ wèi “guò yóu bù jí”, jiù shì shuō zuò de guò tóu hé zuò de bú gòu yí yàng bù hǎo.", "Cái gọi là “quá cũng như chưa tới”, chính là nói làm quá và làm chưa đủ đều không tốt như nhau."],
        ["所谓经典，就是每次重读都有新发现的作品。", "所謂經典，就是每次重讀都有新發現的作品。", "suǒ wèi jīng diǎn, jiù shì měi cì chóng dú dōu yǒu xīn fā xiàn de zuò pǐn.", "Cái gọi là kinh điển, chính là tác phẩm mỗi lần đọc lại đều có phát hiện mới."],
        ["他那些所谓的“独家秘诀”，其实谁都知道。", "他那些所謂的「獨家秘訣」，其實誰都知道。", "tā nà xiē suǒ wèi de “dú jiā mì jué”, qí shí shéi dōu zhī dào.", "Mấy cái gọi là “bí quyết độc quyền” của anh ta, thực ra ai cũng biết."]] },
 { code: "七—九 104", name: ["与其……，不如……", "與其……，不如……"], f: ["与其 + 不选的做法，（还）不如 + 选择的做法", "與其 + 不選的做法，（還）不如 + 選擇的做法"],
   use: "So sánh hai lựa chọn và nghiêng về vế sau (“thay vì…, chi bằng…”). Vế 与其 là cách làm bị loại; có thể thêm 还 / 倒 trước 不如 để tăng ngữ khí. Trật tự cố định, không đảo vế.",
   ex: [["与其抱怨环境，不如努力改变自己。", "與其抱怨環境，不如努力改變自己。", "yǔ qí bào yuàn huán jìng, bù rú nǔ lì gǎi biàn zì jǐ.", "Thay vì than phiền về hoàn cảnh, chi bằng nỗ lực thay đổi bản thân."],
        ["与其看电影改编，还不如直接读原著。", "與其看電影改編，還不如直接讀原著。", "yǔ qí kàn diàn yǐng gǎi biān, hái bù rú zhí jiē dú yuán zhù.", "Thay vì xem bản chuyển thể điện ảnh, chẳng thà đọc thẳng nguyên tác."],
        ["与其在网上争论不休，我们何不坐下来好好谈谈？", "與其在網上爭論不休，我們何不坐下來好好談談？", "yǔ qí zài wǎng shang zhēng lùn bù xiū, wǒ men hé bù zuò xià lái hǎo hǎo tán tan?", "Thay vì tranh cãi không dứt trên mạng, sao chúng ta không ngồi xuống nói chuyện tử tế?"]] },
 { code: "七—九 038", name: ["语气副词：乃", "語氣副詞：乃"], f: ["A + 乃 + B（= A 就是 / 正是 B）", "A + 乃 + B（= A 就是 / 正是 B）"],
   use: "Phó từ gốc văn ngôn, mang nghĩa “là, chính là”, khẳng định mạnh và trang trọng; thường trong nhận định, danh ngôn, văn viết (失败乃成功之母). Không dùng trong khẩu ngữ thường ngày, không làm phó từ mức độ.",
   ex: [["失败乃成功之母。", "失敗乃成功之母。", "shī bài nǎi chéng gōng zhī mǔ.", "Thất bại là mẹ thành công."],
        ["此乃本次改革的关键所在。", "此乃本次改革的關鍵所在。", "cǐ nǎi běn cì gǎi gé de guān jiàn suǒ zài.", "Đây chính là điểm then chốt của cuộc cải cách lần này."],
        ["这部作品之所以经久不衰，乃是因为它写出了人性的共通之处。", "這部作品之所以經久不衰，乃是因為它寫出了人性的共通之處。", "zhè bù zuò pǐn zhī suǒ yǐ jīng jiǔ bù shuāi, nǎi shì yīn wèi tā xiě chū le rén xìng de gòng tōng zhī chù.", "Tác phẩm này sở dĩ trường tồn chính là vì nó viết ra được những điểm chung của nhân tính."]] }
],
ex: {
 fill: [
  { q: ["这部电影＿＿新颖，讲述了一个发生在未来的爱情故事。", "這部電影＿＿新穎，講述了一個發生在未來的愛情故事。", "zhè bù diàn yǐng xīn yǐng, jiǎng shù le yí ge fā shēng zài wèi lái de ài qíng gù shi."], o: [1, 2, 6, 3], a: 1, e: "构思新颖: ý tưởng (bố cục) mới mẻ." },
  { q: ["很多画家喜欢去乡村写生，寻找创作＿＿。", "很多畫家喜歡去鄉村寫生，尋找創作＿＿。", "hěn duō huà jiā xǐ huan qù xiāng cūn xiě shēng, xún zhǎo chuàng zuò."], o: [2, 4, 7, 1], a: 2, e: "创作灵感: cảm hứng sáng tác." },
  { q: ["专家仔细＿＿后认定，这幅画是清代的真迹。", "專家仔細＿＿後認定，這幅畫是清代的真跡。", "zhuān jiā zǐ xì hòu rèn dìng, zhè fú huà shì qīng dài de zhēn jì."], o: [3, 6, 1, 5], a: 3, e: "Chuyên gia thẩm định tranh cổ → 鉴赏." },
  { q: ["这首民歌旋律简单，却很有＿＿，让人百听不厌。", "這首民歌旋律簡單，卻很有＿＿，讓人百聽不厭。", "zhè shǒu mín gē xuán lǜ jiǎn dān, què hěn yǒu, ràng rén bǎi tīng bú yàn."], o: [4, 8, 2, 7], a: 4, e: "很有韵味: giàu dư vị khiến người ta nghe mãi không chán." },
  { q: ["作家以＿＿的笔触描写了少女复杂的内心世界。", "作家以＿＿的筆觸描寫了少女複雜的內心世界。", "zuò jiā yǐ de bǐ chù miáo xiě le shào nǚ fù zá de nèi xīn shì jiè."], o: [5, 3, 4, 6], a: 5, e: "细腻的笔触: ngòi bút tinh tế." },
  { q: ["这位演员在剧中成功＿＿了一个外冷内热的警察形象。", "這位演員在劇中成功＿＿了一個外冷內熱的警察形象。", "zhè wèi yǎn yuán zài jù zhōng chéng gōng le yí ge wài lěng nèi rè de jǐng chá xíng xiàng."], o: [6, 1, 3, 2], a: 6, e: "塑造形象: khắc họa hình tượng." },
  { q: ["这篇关于外出打工者的报道，引起了社会的强烈＿＿。", "這篇關於外出打工者的報道，引起了社會的強烈＿＿。", "zhè piān guān yú wài chū dǎ gōng zhě de bào dào, yǐn qǐ le shè huì de qiáng liè."], o: [7, 8, 4, 2], a: 7, e: "引起……共鸣: khơi dậy sự đồng cảm." },
  { q: ["孩子们天真的笑容极具＿＿，让在场的每个人都开心起来。", "孩子們天真的笑容極具＿＿，讓在場的每個人都開心起來。", "hái zi men tiān zhēn de xiào róng jí jù, ràng zài chǎng de měi ge rén dōu kāi xīn qǐ lái."], o: [8, 7, 2, 5], a: 8, e: "极具感染力: nụ cười lan tỏa cảm xúc tới người khác." }
 ],
 mean: [
  { q: "Quá trình suy nghĩ để hình thành bố cục, nội dung của một tác phẩm.", o: [1, 2, 3, 6], a: 1, e: "构思: lên ý tưởng, bố cục." },
  { q: ["创作时突然产生的富有创造性的想法。", "創作時突然產生的富有創造性的想法。", "chuàng zuò shí tū rán chǎn shēng de fù yǒu chuàng zào xìng de xiǎng fǎ."], o: [2, 1, 7, 8], a: 2, e: "Định nghĩa của 灵感." },
  { q: "Dùng hiểu biết chuyên môn để thẩm định và thưởng thức tác phẩm nghệ thuật.", o: [3, 5, 6, 4], a: 3, e: "鉴赏: thẩm định + thưởng thức." },
  { q: "Dư vị, ý vị sâu xa khiến người ta muốn thưởng thức mãi.", o: [4, 8, 7, 5], a: 4, e: "韵味: dư vị thẩm mỹ." },
  { q: "Tinh tế, tỉ mỉ trong tình cảm hay cách miêu tả.", o: [5, 4, 3, 1], a: 5, e: "细腻: tinh tế." },
  { q: "Khắc họa, xây dựng nên một hình tượng nhân vật hay tính cách.", o: [6, 1, 2, 3], a: 6, e: "塑造: khắc họa, nhào nặn." },
  { q: ["因受到感动而产生相同的思想感情。", "因受到感動而產生相同的思想感情。", "yīn shòu dào gǎn dòng ér chǎn shēng xiāng tóng de sī xiǎng gǎn qíng."], o: [7, 8, 2, 4], a: 7, e: "Định nghĩa của 共鸣." },
  { q: "Sức lay động khiến người khác cũng nảy sinh cảm xúc giống mình.", o: [8, 7, 4, 5], a: 8, e: "感染力: sức truyền cảm." }
 ],
 syn: [
  { q: ["遇到难题时，要学会独立＿＿。", "遇到難題時，要學會獨立＿＿。", "yù dào nán tí shí, yào xué huì dú lì."], v: 1, a: "s", e: "独立思考 là kết hợp cố định; 构思 chỉ việc lên ý tưởng cho tác phẩm, thiết kế." },
  { q: ["他说，这首曲子的＿＿是在梦中得到的。", "他說，這首曲子的＿＿是在夢中得到的。", "tā shuō, zhè shǒu qǔ zi de shì zài mèng zhōng dé dào de."], v: 2, a: "w", e: "Ý tưởng sáng tạo bất chợt cho tác phẩm âm nhạc → 灵感." },
  { q: ["我很＿＿他做事认真负责的态度。", "我很＿＿他做事認真負責的態度。", "wǒ hěn tā zuò shì rèn zhēn fù zé de tài dù."], v: 3, a: "s", e: "Đánh giá cao phẩm chất của một người → 欣赏. 鉴赏 dành cho tác phẩm nghệ thuật, đồ vật." },
  { q: ["这首小诗意境悠远，读来很有＿＿。", "這首小詩意境悠遠，讀來很有＿＿。", "zhè shǒu xiǎo shī yì jìng yōu yuǎn, dú lái hěn yǒu."], v: 4, a: "w", e: "Dư vị thẩm mỹ của thơ → 韵味. 味道 thiên về mùi vị, cảm giác chung." },
  { q: ["他工作非常＿＿，从来没出过差错。", "他工作非常＿＿，從來沒出過差錯。", "tā gōng zuò fēi cháng, cóng lái méi chū guo chā cuò."], v: 5, a: "s", e: "Thái độ làm việc cẩn thận → 细致. 细腻 thiên về tình cảm, cách thể hiện nghệ thuật." },
  { q: ["小说中的人物＿＿得十分成功，个个栩栩如生。", "小說中的人物＿＿得十分成功，個個栩栩如生。", "xiǎo shuō zhōng de rén wù de shí fēn chéng gōng, gè gè xǔ xǔ rú shēng."], v: 6, a: "w", e: "Khắc họa nhân vật trong tác phẩm → 塑造. 创造 là tạo ra cái mới (奇迹、财富)." },
  { q: ["这部电影讲述了留守儿童的生活，在全国观众中引起了强烈的＿＿。", "這部電影講述了留守兒童的生活，在全國觀眾中引起了強烈的＿＿。", "zhè bù diàn yǐng jiǎng shù le liú shǒu ér tóng de shēng huó, zài quán guó guān zhòng zhōng yǐn qǐ le qiáng liè de."], v: 7, a: "w", e: "Cộng hưởng cảm xúc rộng lớn trong xã hội → 共鸣; 同感 dùng giữa các cá nhân." },
  { q: ["这座城市凭借优惠的政策，对年轻人很有＿＿。", "這座城市憑藉優惠的政策，對年輕人很有＿＿。", "zhè zuò chéng shì píng jiè yōu huì de zhèng cè, duì nián qīng rén hěn yǒu."], v: 8, a: "s", e: "Sức hút của một thành phố → 吸引力. 感染力 là sức lay động cảm xúc." }
 ],
 fix: [
  { q: ["这部小说的构思非常巧妙地。", "這部小說的構思非常巧妙地。", "zhè bù xiǎo shuō de gòu sī fēi cháng qiǎo miào de."], a: ["这部小说的构思非常巧妙。", "這部小說的構思非常巧妙。", "zhè bù xiǎo shuō de gòu sī fēi cháng qiǎo miào."], v: 1, tag: "助词", e: "巧妙 làm vị ngữ, cuối câu không thêm trợ từ 地." },
  { q: ["他看着窗外的雨，突然发生了灵感。", "他看著窗外的雨，突然發生了靈感。", "tā kàn zhe chuāng wài de yǔ, tū rán fā shēng le líng gǎn."], a: ["他看着窗外的雨，突然有了灵感。", "他看著窗外的雨，突然有了靈感。", "tā kàn zhe chuāng wài de yǔ, tū rán yǒu le líng gǎn."], v: 2, tag: "搭配", e: "灵感 đi với 有了、产生、激发, không đi với 发生." },
  { q: ["周末我们一起去公园鉴赏风景吧。", "週末我們一起去公園鑑賞風景吧。", "zhōu mò wǒ men yì qǐ qù gōng yuán jiàn shǎng fēng jǐng ba."], a: ["周末我们一起去公园欣赏风景吧。", "週末我們一起去公園欣賞風景吧。", "zhōu mò wǒ men yì qǐ qù gōng yuán xīn shǎng fēng jǐng ba."], v: 3, tag: "近义词", e: "Ngắm cảnh thông thường → 欣赏; 鉴赏 mang tính thẩm định chuyên môn." },
  { q: ["这道菜的韵味很咸。", "這道菜的韻味很鹹。", "zhè dào cài de yùn wèi hěn xián."], a: ["这道菜的味道很咸。", "這道菜的味道很鹹。", "zhè dào cài de wèi dào hěn xián."], v: 4, tag: "词义", e: "Mùi vị món ăn → 味道; 韵味 là dư vị thẩm mỹ." },
  { q: ["这幅画笔触粗犷豪放，显得十分细腻。", "這幅畫筆觸粗獷豪放，顯得十分細膩。", "zhè fú huà bǐ chù cū guǎng háo fàng, xiǎn de shí fēn xì nì."], a: ["这幅画笔触轻柔婉转，显得十分细腻。", "這幅畫筆觸輕柔婉轉，顯得十分細膩。", "zhè fú huà bǐ chù qīng róu wǎn zhuǎn, xiǎn de shí fēn xì nì."], v: 5, tag: "词义", e: "粗犷豪放 (phóng khoáng, thô mộc) mâu thuẫn với 细腻 (tinh tế)." },
  { q: ["这部作品塑造了一个善良的形象人物。", "這部作品塑造了一個善良的形象人物。", "zhè bù zuò pǐn sù zào le yí ge shàn liáng de xíng xiàng rén wù."], a: ["这部作品塑造了一个善良的人物形象。", "這部作品塑造了一個善良的人物形象。", "zhè bù zuò pǐn sù zào le yí ge shàn liáng de rén wù xíng xiàng."], v: 6, tag: "语序", e: "Trung tâm ngữ là 形象, định ngữ 人物 đứng trước: 人物形象." },
  { q: ["这部电影共鸣了很多观众。", "這部電影共鳴了很多觀眾。", "zhè bù diàn yǐng gòng míng le hěn duō guān zhòng."], a: ["这部电影引起了很多观众的共鸣。", "這部電影引起了很多觀眾的共鳴。", "zhè bù diàn yǐng yǐn qǐ le hěn duō guān zhòng de gòng míng."], v: 7, tag: "词性", e: "共鸣 là danh từ, không mang tân ngữ; dùng 引起……的共鸣." },
  { q: ["他的演讲很感染力，大家都被打动了。", "他的演講很感染力，大家都被打動了。", "tā de yǎn jiǎng hěn gǎn rǎn lì, dà jiā dōu bèi dǎ dòng le."], a: ["他的演讲很有感染力，大家都被打动了。", "他的演講很有感染力，大家都被打動了。", "tā de yǎn jiǎng hěn yǒu gǎn rǎn lì, dà jiā dōu bèi dǎ dòng le."], v: 8, tag: "词性", e: "感染力 là danh từ, cần động từ 有: 很有感染力." }
 ],
 trans: [
  { d: "vz", q: "Ý tưởng của bộ phim này bắt nguồn từ một cảm hứng bất chợt của đạo diễn.", a: ["这部电影的构思源于导演的一次偶然灵感。", "這部電影的構思源於導演的一次偶然靈感。", "zhè bù diàn yǐng de gòu sī yuán yú dǎo yǎn de yí cì ǒu rán líng gǎn."], kw: [1, 2] },
  { d: "zv", q: ["鉴赏艺术作品需要一定的知识积累。", "鑑賞藝術作品需要一定的知識積累。", "jiàn shǎng yì shù zuò pǐn xū yào yí dìng de zhī shi jī lěi."], a: "Thẩm định và thưởng thức tác phẩm nghệ thuật cần có sự tích lũy kiến thức nhất định.", kw: [3], kv: ["thưởng thức"] },
  { d: "vz", q: "Bài thơ cổ này tuy ngắn nhưng rất giàu dư vị.", a: ["这首古诗虽然简短，却很有韵味。", "這首古詩雖然簡短，卻很有韻味。", "zhè shǒu gǔ shī suī rán jiǎn duǎn, què hěn yǒu yùn wèi."], kw: [4] },
  { d: "zv", q: ["她用细腻的文字记录了外婆的一生。", "她用細膩的文字記錄了外婆的一生。", "tā yòng xì nì de wén zì jì lù le wài pó de yì shēng."], a: "Cô ấy dùng những dòng chữ tinh tế ghi lại cả cuộc đời của bà ngoại.", kw: [5], kv: ["tinh tế"] },
  { d: "vz", q: "Nam diễn viên này rất giỏi khắc họa những nhân vật bình thường.", a: ["这位男演员很擅长塑造普通人物。", "這位男演員很擅長塑造普通人物。", "zhè wèi nán yǎn yuán hěn shàn cháng sù zào pǔ tōng rén wù."], kw: [6] },
  { d: "zv", q: ["只有真实的作品，才能引起读者的共鸣。", "只有真實的作品，才能引起讀者的共鳴。", "zhǐ yǒu zhēn shí de zuò pǐn, cái néng yǐn qǐ dú zhě de gòng míng."], a: "Chỉ có tác phẩm chân thực mới khơi gợi được sự đồng cảm của độc giả.", kw: [7], kv: ["đồng cảm"] },
  { d: "vz", q: "Giọng hát của cô ấy giàu sức truyền cảm.", a: ["她的歌声富有感染力。", "她的歌聲富有感染力。", "tā de gē shēng fù yǒu gǎn rǎn lì."], kw: [8] },
  { d: "zv", q: ["作者塑造的母亲形象极具感染力。", "作者塑造的母親形象極具感染力。", "zuò zhě sù zào de mǔ qīn xíng xiàng jí jù gǎn rǎn lì."], a: "Hình tượng người mẹ mà tác giả khắc họa có sức lay động rất lớn.", kw: [6, 8], kv: ["khắc họa", "lay động"] }
 ],
 order: [
  { a: ["这部/小说的/构思/长达/十年", "這部/小說的/構思/長達/十年", "zhè bù xiǎo shuō de gòu sī cháng dá shí nián"], v: 1, vi: "Ý tưởng của cuốn tiểu thuyết này được ấp ủ suốt mười năm." },
  { a: ["生活/是/艺术创作的/灵感/来源", "生活/是/藝術創作的/靈感/來源", "shēng huó shì yì shù chuàng zuò de líng gǎn lái yuán"], v: 2, vi: "Cuộc sống là nguồn cảm hứng của sáng tác nghệ thuật." },
  { a: ["这门课/能/提高/学生的/鉴赏能力", "這門課/能/提高/學生的/鑑賞能力", "zhè mén kè néng tí gāo xué sheng de jiàn shǎng néng lì"], v: 3, vi: "Môn học này có thể nâng cao năng lực thưởng thức của sinh viên." },
  { a: ["这首/古诗/读起来/别有/韵味", "這首/古詩/讀起來/別有/韻味", "zhè shǒu gǔ shī dú qǐ lái bié yǒu yùn wèi"], v: 4, vi: "Bài thơ cổ này đọc lên có dư vị riêng." },
  { a: ["作者/对/人物心理的/描写/十分细腻", "作者/對/人物心理的/描寫/十分細膩", "zuò zhě duì rén wù xīn lǐ de miáo xiě shí fēn xì nì"], v: 5, vi: "Tác giả miêu tả tâm lý nhân vật vô cùng tinh tế." },
  { a: ["他/在剧中/成功地/塑造了/一位母亲", "他/在劇中/成功地/塑造了/一位母親", "tā zài jù zhōng chéng gōng de sù zào le yí wèi mǔ qīn"], v: 6, vi: "Anh ấy đã khắc họa thành công một người mẹ trong vở kịch." },
  { a: ["这部纪录片/在观众中/引起了/强烈的/共鸣", "這部紀錄片/在觀眾中/引起了/強烈的/共鳴", "zhè bù jì lù piàn zài guān zhòng zhōng yǐn qǐ le qiáng liè de gòng míng"], v: 7, vi: "Bộ phim tài liệu này đã khơi dậy sự đồng cảm mạnh mẽ trong khán giả." },
  { a: ["真实的/故事/往往/更有/感染力", "真實的/故事/往往/更有/感染力", "zhēn shí de gù shi wǎng wǎng gèng yǒu gǎn rǎn lì"], v: 8, vi: "Câu chuyện có thật thường giàu sức lay động hơn." }
 ]
},
test: {
 listen: {
  lec: { title: "Tin tức: Công bố Giải thưởng Văn học Thanh niên toàn quốc",
   zh: ["本报讯，第十届全国青年文学奖昨晚在北京揭晓。获奖作品题材广泛，既有描写乡村变迁的长篇小说，也有关注城市青年精神世界的诗歌。评委会表示，今年的参评作品数量创历届之最，其中不少作者是在校大学生。一位评委指出，获奖作品的共同特点是真诚，它们没有刻意追求华丽的语言，而是用细腻的观察打动读者。",
        "本報訊，第十屆全國青年文學獎昨晚在北京揭曉。獲獎作品題材廣泛，既有描寫鄉村變遷的長篇小說，也有關注城市青年精神世界的詩歌。評委會表示，今年的參評作品數量創歷屆之最，其中不少作者是在校大學生。一位評委指出，獲獎作品的共同特點是真誠，它們沒有刻意追求華麗的語言，而是用細膩的觀察打動讀者。",
        "běn bào xùn, dì shí jiè quán guó qīng nián wén xué jiǎng zuó wǎn zài běi jīng jiē xiǎo. huò jiǎng zuò pǐn tí cái guǎng fàn, jì yǒu miáo xiě xiāng cūn biàn qiān de cháng piān xiǎo shuō, yě yǒu guān zhù chéng shì qīng nián jīng shén shì jiè de shī gē. píng wěi huì biǎo shì, jīn nián de cān píng zuò pǐn shù liàng chuàng lì jiè zhī zuì, qí zhōng bù shǎo zuò zhě shì zài xiào dà xué shēng. yí wèi píng wěi zhǐ chū, huò jiǎng zuò pǐn de gòng tóng tè diǎn shì zhēn chéng, tā men méi yǒu kè yì zhuī qiú huá lì de yǔ yán, ér shì yòng xì nì de guān chá dǎ dòng dú zhě."] },
  dlg: { title: ["访谈：作家谈创作", "訪談：作家談創作"], lines: [
   ["female", "张老师，您的新书很受欢迎。请问您创作时的灵感通常从哪里来？", "張老師，您的新書很受歡迎。請問您創作時的靈感通常從哪裡來？", "zhāng lǎo shī, nín de xīn shū hěn shòu huān yíng. qǐng wèn nín chuàng zuò shí de líng gǎn tōng cháng cóng nǎ lǐ lái?"],
   ["male", "大多来自日常生活。我习惯随身带一个本子，看到有意思的人和事就记下来。", "大多來自日常生活。我習慣隨身帶一個本子，看到有意思的人和事就記下來。", "dà duō lái zì rì cháng shēng huó. wǒ xí guàn suí shēn dài yí ge běn zi, kàn dào yǒu yì si de rén hé shì jiù jì xià lái."],
   ["female", "那您会提前构思好整个故事吗？", "那您會提前構思好整個故事嗎？", "nà nín huì tí qián gòu sī hǎo zhěng gè gù shi ma?"],
   ["male", "会有一个大概的框架，但人物常常会“自己走路”，写着写着就和最初的设想不一样了。", "會有一個大概的框架，但人物常常會「自己走路」，寫著寫著就和最初的設想不一樣了。", "huì yǒu yí ge dà gài de kuàng jià, dàn rén wù cháng cháng huì “zì jǐ zǒu lù”, xiě zhe xiě zhe jiù hé zuì chū de shè xiǎng bù yí yàng le."],
   ["female", "有读者说，书里的父亲形象让他们想起了自己的爸爸。", "有讀者說，書裡的父親形象讓他們想起了自己的爸爸。", "yǒu dú zhě shuō, shū lǐ de fù qīn xíng xiàng ràng tā men xiǎng qǐ le zì jǐ de bà ba."],
   ["male", "这是我最高兴听到的话。塑造人物时，我尽量不去美化，而是写出他的缺点和矛盾。", "這是我最高興聽到的話。塑造人物時，我盡量不去美化，而是寫出他的缺點和矛盾。", "zhè shì wǒ zuì gāo xìng tīng dào de huà. sù zào rén wù shí, wǒ jǐn liàng bú qù měi huà, ér shì xiě chū tā de quē diǎn hé máo dùn."],
   ["female", "对想学写作的年轻人，您有什么建议？", "對想學寫作的年輕人，您有什麼建議？", "duì xiǎng xué xiě zuò de nián qīng rén, nín yǒu shén me jiàn yì?"],
   ["male", "与其一开始就追求华丽的文字，不如多读、多观察，先学会真诚地表达。", "與其一開始就追求華麗的文字，不如多讀、多觀察，先學會真誠地表達。", "yǔ qí yì kāi shǐ jiù zhuī qiú huá lì de wén zì, bù rú duō dú, duō guān chá, xiān xué huì zhēn chéng de biǎo dá."]
  ] },
  qs: [
   { q: ["根据新闻，今年的参评作品有什么特点？", "根據新聞，今年的參評作品有什麼特點？", "gēn jù xīn wén, jīn nián de cān píng zuò pǐn yǒu shén me tè diǎn?"], o: [["数量创历届之最", "數量創歷屆之最"], ["全部是诗歌", "全部是詩歌"], ["作者都是专业作家", "作者都是專業作家"], ["只关注乡村题材", "只關注鄉村題材"]], a: 0, e: "今年的参评作品数量创历届之最." },
   { q: ["评委认为获奖作品的共同特点是什么？", "評委認為獲獎作品的共同特點是什麼？", "píng wěi rèn wéi huò jiǎng zuò pǐn de gòng tóng tè diǎn shì shén me?"], o: [["语言华丽", "語言華麗"], ["真诚，用细腻的观察打动读者", "真誠，用細膩的觀察打動讀者"], ["情节离奇", "情節離奇"], ["篇幅很长", "篇幅很長"]], a: 1, e: "共同特点是真诚…用细腻的观察打动读者." },
   { q: ["张老师的创作灵感大多来自哪里？", "張老師的創作靈感大多來自哪裡？", "zhāng lǎo shī de chuàng zuò líng gǎn dà duō lái zì nǎ lǐ?"], o: [["网络新闻", "網絡新聞"], ["日常生活", "日常生活"], ["外国小说", "外國小說"], ["读者来信", "讀者來信"]], a: 1, e: "大多来自日常生活." },
   { q: ["张老师给年轻人的建议是：", "張老師給年輕人的建議是：", "zhāng lǎo shī gěi nián qīng rén de jiàn yì shì:"], o: [["先追求华丽的文字", "先追求華麗的文字"], ["多读、多观察，学会真诚地表达", "多讀、多觀察，學會真誠地表達"], ["只写自己的故事", "只寫自己的故事"], ["模仿名家的风格", "模仿名家的風格"]], a: 1, e: "与其一开始就追求华丽的文字，不如多读、多观察，先学会真诚地表达." }
  ]
 },
 speak: {
  read: 3,
  tips: "Hai vế 有人读出了温情 / 有人读出了无奈 đọc song song, nhấn 温情 và 无奈; câu 与其…不如… ngắt sau 答案, kéo dài nhẹ ở 用心.",
  prompt: ["请介绍一部让你印象深刻的文学或影视作品，并说说它为什么能打动你。", "請介紹一部讓你印象深刻的文學或影視作品，並說說它為什麼能打動你。", "qǐng jiè shào yí bù ràng nǐ yìn xiàng shēn kè de wén xué huò yǐng shì zuò pǐn, bìng shuō shuo tā wèi shén me néng dǎ dòng nǐ."],
  pvi: "Hãy giới thiệu một tác phẩm văn học hoặc điện ảnh để lại ấn tượng sâu sắc cho bạn và nói vì sao nó lay động bạn (1–2 phút).",
  outline: ["Giới thiệu tác phẩm (tên, thể loại, nội dung chính trong 1–2 câu).", "Phân tích ý tưởng / cách khắc họa nhân vật (构思、塑造、细腻).", "Nói về sự đồng cảm của bản thân (共鸣、感染力) kèm một chi tiết cụ thể.", "Kết luận bằng 所谓…就是… hoặc 与其…不如…"],
  kw: [["构思", "構思"], ["塑造", "塑造"], ["细腻", "細膩"], ["共鸣", "共鳴"], ["感染力", "感染力"], ["韵味", "韻味"], ["所谓", "所謂"], ["与其", "與其"]],
  model: ["我想介绍的是电影《寻梦环游记》。这部电影构思非常巧妙，它通过一个小男孩的冒险，讲述了家人之间的爱与记忆。影片塑造的每个人物都很立体，尤其是那位一直被家人误解的曾祖父，让我非常感动。导演用细腻的画面和音乐表现亲情，最后一幕总能让观众产生强烈的共鸣。在我看来，所谓好作品，就是能让不同国家的观众都流下眼泪的作品。它的感染力恰恰来自最朴素的情感。",
          "我想介紹的是電影《尋夢環遊記》。這部電影構思非常巧妙，它通過一個小男孩的冒險，講述了家人之間的愛與記憶。影片塑造的每個人物都很立體，尤其是那位一直被家人誤解的曾祖父，讓我非常感動。導演用細膩的畫面和音樂表現親情，最後一幕總能讓觀眾產生強烈的共鳴。在我看來，所謂好作品，就是能讓不同國家的觀眾都流下眼淚的作品。它的感染力恰恰來自最樸素的情感。",
          "wǒ xiǎng jiè shào de shì diàn yǐng 《xún mèng huán yóu jì》. zhè bù diàn yǐng gòu sī fēi cháng qiǎo miào, tā tōng guò yí ge xiǎo nán hái de mào xiǎn, jiǎng shù le jiā rén zhī jiān de ài yǔ jì yì. yǐng piàn sù zào de měi ge rén wù dōu hěn lì tǐ, yóu qí shì nà wèi yì zhí bèi jiā rén wù jiě de zēng zǔ fù, ràng wǒ fēi cháng gǎn dòng. dǎo yǎn yòng xì nì de huà miàn hé yīn yuè biǎo xiàn qīn qíng, zuì hòu yí mù zǒng néng ràng guān zhòng chǎn shēng qiáng liè de gòng míng. zài wǒ kàn lái, suǒ wèi hǎo zuò pǐn, jiù shì néng ràng bù tóng guó jiā de guān zhòng dōu liú xià yǎn lèi de zuò pǐn. tā de gǎn rǎn lì qià qià lái zì zuì pǔ sù de qíng gǎn."]
 },
 read: {
  title: ["短视频时代，我们还需要读长篇小说吗？", "短視頻時代，我們還需要讀長篇小說嗎？"],
  paras: [
   ["在短视频盛行的今天，许多人已经很难静下心来读完一本长篇小说。几分钟就能“看完”一部名著的解说视频，在网络上获得了数百万的播放量。有人因此断言，长篇阅读正在走向衰落。",
    "在短視頻盛行的今天，許多人已經很難靜下心來讀完一本長篇小說。幾分鐘就能「看完」一部名著的解說視頻，在網絡上獲得了數百萬的播放量。有人因此斷言，長篇閱讀正在走向衰落。",
    "zài duǎn shì pín shèng xíng de jīn tiān, xǔ duō rén yǐ jīng hěn nán jìng xià xīn lái dú wán yì běn cháng piān xiǎo shuō. jǐ fēn zhōng jiù néng “kàn wán” yí bù míng zhù de jiě shuō shì pín, zài wǎng luò shang huò dé le shù bǎi wàn de bō fàng liàng. yǒu rén yīn cǐ duàn yán, cháng piān yuè dú zhèng zài zǒu xiàng shuāi luò."],
   ["然而，阅读研究者提醒，快速浏览和深度阅读调动的是不同的能力。短视频提供的是被加工过的结论，而阅读小说时，读者需要自己想象场景、体会人物的心理，并在漫长的情节中把握作品的结构。这一过程能够锻炼专注力和共情能力，是任何解说视频都无法替代的。",
    "然而，閱讀研究者提醒，快速瀏覽和深度閱讀調動的是不同的能力。短視頻提供的是被加工過的結論，而閱讀小說時，讀者需要自己想像場景、體會人物的心理，並在漫長的情節中把握作品的結構。這一過程能夠鍛鍊專注力和共情能力，是任何解說視頻都無法替代的。",
    "rán ér, yuè dú yán jiū zhě tí xǐng, kuài sù liú lǎn hé shēn dù yuè dú diào dòng de shì bù tóng de néng lì. duǎn shì pín tí gōng de shì bèi jiā gōng guo de jié lùn, ér yuè dú xiǎo shuō shí, dú zhě xū yào zì jǐ xiǎng xiàng chǎng jǐng, tǐ huì rén wù de xīn lǐ, bìng zài màn cháng de qíng jié zhōng bǎ wò zuò pǐn de jié gòu. zhè yí guò chéng néng gòu duàn liàn zhuān zhù lì hé gòng qíng néng lì, shì rèn hé jiě shuō shì pín dōu wú fǎ tì dài de."],
   ["事实上，长篇小说并没有失去读者。近年来，一些出版社推出了“慢读计划”，邀请读者每天读二十页，并在线上分享感受，参与人数逐年增加。许多年轻人表示，在信息碎片化的时代，读完一部厚书反而成了一种难得的享受。",
    "事實上，長篇小說並沒有失去讀者。近年來，一些出版社推出了「慢讀計劃」，邀請讀者每天讀二十頁，並在線上分享感受，參與人數逐年增加。許多年輕人表示，在信息碎片化的時代，讀完一部厚書反而成了一種難得的享受。",
    "shì shí shang, cháng piān xiǎo shuō bìng méi yǒu shī qù dú zhě. jìn nián lái, yì xiē chū bǎn shè tuī chū le “màn dú jì huà”, yāo qǐng dú zhě měi tiān dú èr shí yè, bìng zài xiàn shang fēn xiǎng gǎn shòu, cān yù rén shù zhú nián zēng jiā. xǔ duō nián qīng rén biǎo shì, zài xìn xī suì piàn huà de shí dài, dú wán yí bù hòu shū fǎn ér chéng le yì zhǒng nán dé de xiǎng shòu."],
   ["可见，问题不在于短视频与长篇小说谁取代谁，而在于我们能否在两者之间找到平衡。前者帮助我们快速了解世界，后者则让我们学会慢下来，认真地理解世界。",
    "可見，問題不在於短視頻與長篇小說誰取代誰，而在於我們能否在兩者之間找到平衡。前者幫助我們快速了解世界，後者則讓我們學會慢下來，認真地理解世界。",
    "kě jiàn, wèn tí bú zài yú duǎn shì pín yǔ cháng piān xiǎo shuō shéi qǔ dài shéi, ér zài yú wǒ men néng fǒu zài liǎng zhě zhī jiān zhǎo dào píng héng. qián zhě bāng zhù wǒ men kuài sù liǎo jiě shì jiè, hòu zhě zé ràng wǒ men xué huì màn xià lái, rèn zhēn de lǐ jiě shì jiè."]
  ],
  qs: [
   { q: ["第一段中“有人断言”的内容是什么？", "第一段中「有人斷言」的內容是什麼？", "dì yī duàn zhōng “yǒu rén duàn yán” de nèi róng shì shén me?"], o: [["短视频即将消失", "短視頻即將消失"], ["长篇阅读正在走向衰落", "長篇閱讀正在走向衰落"], ["名著越来越受欢迎", "名著越來越受歡迎"], ["出版社收入增加", "出版社收入增加"]], a: 1, e: "有人因此断言，长篇阅读正在走向衰落." },
   { q: ["研究者认为阅读长篇小说能锻炼什么能力？", "研究者認為閱讀長篇小說能鍛鍊什麼能力？", "yán jiū zhě rèn wéi yuè dú cháng piān xiǎo shuō néng duàn liàn shén me néng lì?"], o: [["快速浏览的能力", "快速瀏覽的能力"], ["专注力和共情能力", "專注力和共情能力"], ["拍摄视频的能力", "拍攝視頻的能力"], ["记忆数字的能力", "記憶數字的能力"]], a: 1, e: "这一过程能够锻炼专注力和共情能力." },
   { q: ["作者的主要观点是：", "作者的主要觀點是：", "zuò zhě de zhǔ yào guān diǎn shì:"], o: [["短视频应该被禁止", "短視頻應該被禁止"], ["长篇小说已经没有读者", "長篇小說已經沒有讀者"], ["应在短视频与长篇阅读之间找到平衡", "應在短視頻與長篇閱讀之間找到平衡"], ["只有读长篇小说才有价值", "只有讀長篇小說才有價值"]], a: 2, e: "问题不在于谁取代谁，而在于我们能否在两者之间找到平衡." }
  ]
 },
 write: {
  prompt: ["有人说“经典作品已经过时了，年轻人更喜欢网络文学”。请写一篇150～250字的短文，谈谈你对经典与流行的看法。", "有人說「經典作品已經過時了，年輕人更喜歡網絡文學」。請寫一篇150～250字的短文，談談你對經典與流行的看法。", "yǒu rén shuō “jīng diǎn zuò pǐn yǐ jīng guò shí le, nián qīng rén gèng xǐ huan wǎng luò wén xué”. qǐng xiě yì piān zì de duǎn wén, tán tan nǐ duì jīng diǎn yǔ liú xíng de kàn fǎ."],
  pvi: "Có người nói “tác phẩm kinh điển đã lỗi thời, người trẻ thích văn học mạng hơn”. Viết đoạn văn 150–250 chữ nêu quan điểm về kinh điển và phổ biến.",
  min: 150, max: 250,
  hints: [["鉴赏", "鑑賞"], ["韵味", "韻味"], ["共鸣", "共鳴"], ["感染力", "感染力"], ["塑造", "塑造"], ["灵感", "靈感"]],
  structs: [["所谓……就是……", "所謂……就是……"], ["与其……不如……", "與其……不如……"], ["乃", "乃"]],
  check: ["Nêu rõ quan điểm ở câu đầu.", "So sánh được đặc điểm của kinh điển và văn học mạng.", "Dùng đúng ít nhất 2 cấu trúc ngữ pháp của bài.", "Dùng ít nhất 3 từ mới, đúng kết hợp từ.", "Có kết luận, độ dài 150–250 chữ."],
  model: ["我认为经典作品并没有过时，它和网络文学各有价值。网络文学节奏快、形式新，很容易吸引年轻读者；而经典作品经过时间的检验，语言更有韵味，人物塑造也更加深刻。所谓经典，就是每个时代的读者都能从中产生共鸣的作品。比如《红楼梦》中的人物，至今仍有强大的感染力。当然，我们也不必轻视网络文学，其中同样不乏优秀之作。与其争论谁更好，不如提高自己的鉴赏能力，在广泛阅读中发现真正打动自己的文字。阅读乃是一生的功课。",
          "我認為經典作品並沒有過時，它和網絡文學各有價值。網絡文學節奏快、形式新，很容易吸引年輕讀者；而經典作品經過時間的檢驗，語言更有韻味，人物塑造也更加深刻。所謂經典，就是每個時代的讀者都能從中產生共鳴的作品。比如《紅樓夢》中的人物，至今仍有強大的感染力。當然，我們也不必輕視網絡文學，其中同樣不乏優秀之作。與其爭論誰更好，不如提高自己的鑑賞能力，在廣泛閱讀中發現真正打動自己的文字。閱讀乃是一生的功課。",
          "wǒ rèn wéi jīng diǎn zuò pǐn bìng méi yǒu guò shí, tā hé wǎng luò wén xué gè yǒu jià zhí. wǎng luò wén xué jié zòu kuài, xíng shì xīn, hěn róng yì xī yǐn nián qīng dú zhě; ér jīng diǎn zuò pǐn jīng guò shí jiān de jiǎn yàn, yǔ yán gèng yǒu yùn wèi, rén wù sù zào yě gèng jiā shēn kè. suǒ wèi jīng diǎn, jiù shì měi ge shí dài de dú zhě dōu néng cóng zhōng chǎn shēng gòng míng de zuò pǐn. bǐ rú 《hóng lóu mèng》 zhōng de rén wù, zhì jīn réng yǒu qiáng dà de gǎn rǎn lì. dāng rán, wǒ men yě bú bì qīng shì wǎng luò wén xué, qí zhōng tóng yàng bù fá yōu xiù zhī zuò. yǔ qí zhēng lùn shéi gèng hǎo, bù rú tí gāo zì jǐ de jiàn shǎng néng lì, zài guǎng fàn yuè dú zhōng fā xiàn zhēn zhèng dǎ dòng zì jǐ de wén zì. yuè dú nǎi shì yì shēng de gōng kè."]
 },
 trans: {
  src: "Tác phẩm hay không cần đến ngôn từ hoa mỹ. Chỉ những chi tiết chân thực và tinh tế mới có thể khơi gợi sự đồng cảm của độc giả.",
  model: ["好的作品并不需要华丽的语言。只有真实而细腻的细节，才能引起读者的共鸣。", "好的作品並不需要華麗的語言。只有真實而細膩的細節，才能引起讀者的共鳴。", "hǎo de zuò pǐn bìng bù xū yào huá lì de yǔ yán. zhǐ yǒu zhēn shí ér xì nì de xì jié, cái néng yǐn qǐ dú zhě de gòng míng."],
  kw: [["细腻", "細膩"], ["共鸣", "共鳴"], ["只有……才", "只有……才"]],
  check: ["Dịch đủ 2 câu, không bỏ ý.", "“tinh tế” → 细腻; “khơi gợi sự đồng cảm” → 引起共鸣.", "“Chỉ… mới…” → 只有……才……", "Dùng 而 nối hai tính từ (真实而细腻) cho văn phong viết."]
 }
}
},
{
id: "l04", no: 4, level: 7, icon: "🏃",
topic: ["体育", "體育", "tǐ yù"],
vi: "Thể thao & Lối sống năng động",
genre: ["体育专栏", "體育專欄"],
summary: "Chuyên mục thể thao bàn về tinh thần thi đấu đỉnh cao, vai trò của tập luyện khoa học, phong trào vận động toàn dân và thái độ đúng đắn khi tập luyện.",
text: {
 title: ["从“拼搏”到“享受”：全民运动的新风尚", "從「拼搏」到「享受」：全民運動的新風尚", "cóng “pīn bó” dào “xiǎng shòu”: quán mín yùn dòng de xīn fēng shàng"],
 paras: [
  { zh: ["在奥运赛场上，运动员们为了刷新纪录、挑战人类体能的极限，常常要付出常人难以想象的努力。一位游泳冠军曾透露，备战期间她一连三年没有回家过年，每天训练超过六个小时。正是这种顽强拼搏的精神，让无数观众热血沸腾。",
         "在奧運賽場上，運動員們為了刷新紀錄、挑戰人類體能的極限，常常要付出常人難以想像的努力。一位游泳冠軍曾透露，備戰期間她一連三年沒有回家過年，每天訓練超過六個小時。正是這種頑強拼搏的精神，讓無數觀眾熱血沸騰。",
         "zài ào yùn sài chǎng shang, yùn dòng yuán men wèi le shuā xīn jì lù, tiǎo zhàn rén lèi tǐ néng de jí xiàn, cháng cháng yào fù chū cháng rén nán yǐ xiǎng xiàng de nǔ lì. yí wèi yóu yǒng guàn jūn céng tòu lù, bèi zhàn qī jiān tā yì lián sān nián méi yǒu huí jiā guò nián, měi tiān xùn liàn chāo guò liù ge xiǎo shí. zhèng shì zhè zhǒng wán qiáng pīn bó de jīng shén, ràng wú shù guān zhòng rè xuè fèi téng."],
    vi: "Trên đấu trường Olympic, các vận động viên để phá kỷ lục, thách thức giới hạn thể năng của con người, thường phải bỏ ra nỗ lực mà người bình thường khó hình dung. Một nhà vô địch bơi lội từng tiết lộ, trong thời gian chuẩn bị thi đấu cô liền ba năm không về nhà ăn Tết, mỗi ngày tập luyện hơn sáu tiếng. Chính tinh thần dốc sức kiên cường ấy đã khiến vô số khán giả sôi sục nhiệt huyết.",
    st: ["事例引入", "事例引入"], stvi: "Mở bài: dẫn chứng bằng câu chuyện vận động viên, dùng 一连 nhấn mạnh sự liên tục; câu kết đoạn khái quát tinh thần 拼搏." },
  { zh: ["然而，竞技体育的成功离不开科学训练。教练们发现，一味增加训练量反而容易造成伤病，使运动员的身体被过度透支。如今，越来越多的队伍引入运动医学和数据分析，根据每个人的身体状况制订计划，让“苦练”变成“巧练”。",
         "然而，競技體育的成功離不開科學訓練。教練們發現，一味增加訓練量反而容易造成傷病，使運動員的身體被過度透支。如今，越來越多的隊伍引入運動醫學和數據分析，根據每個人的身體狀況制訂計劃，讓「苦練」變成「巧練」。",
         "rán ér, jìng jì tǐ yù de chéng gōng lí bu kāi kē xué xùn liàn. jiào liàn men fā xiàn, yí wèi zēng jiā xùn liàn liàng fǎn ér róng yì zào chéng shāng bìng, shǐ yùn dòng yuán de shēn tǐ bèi guò dù tòu zhī. rú jīn, yuè lái yuè duō de duì wu yǐn rù yùn dòng yī xué hé shù jù fēn xī, gēn jù měi ge rén de shēn tǐ zhuàng kuàng zhì dìng jì huà, ràng “kǔ liàn” biàn chéng “qiǎo liàn”."],
    vi: "Tuy nhiên, thành công của thể thao thi đấu không thể tách rời việc tập luyện khoa học. Các huấn luyện viên phát hiện, cứ tăng khối lượng tập một cách máy móc lại dễ gây chấn thương, khiến cơ thể vận động viên bị vắt kiệt quá mức. Ngày nay, ngày càng nhiều đội đưa y học thể thao và phân tích dữ liệu vào, lập kế hoạch dựa trên thể trạng từng người, biến “tập khổ” thành “tập khéo”.",
    st: ["转折补充", "轉折補充"], stvi: "Thân bài 1: chuyển ý bằng 然而, bổ sung góc nhìn khoa học; đối lập 苦练 / 巧练." },
  { zh: ["体育精神也在深刻影响着普通人的生活。如今，许多城市居民下班后结伴跑步、打球，周末参加马拉松已成为一种时尚。别说年轻人，连六七十岁的老人也加入了健身的行列。在团队运动中，队友之间培养起来的默契，往往会延续到工作和生活中。",
         "體育精神也在深刻影響著普通人的生活。如今，許多城市居民下班後結伴跑步、打球，週末參加馬拉松已成為一種時尚。別說年輕人，連六七十歲的老人也加入了健身的行列。在團隊運動中，隊友之間培養起來的默契，往往會延續到工作和生活中。",
         "tǐ yù jīng shén yě zài shēn kè yǐng xiǎng zhe pǔ tōng rén de shēng huó. rú jīn, xǔ duō chéng shì jū mín xià bān hòu jié bàn pǎo bù, dǎ qiú, zhōu mò cān jiā mǎ lā sōng yǐ chéng wéi yì zhǒng shí shàng. bié shuō nián qīng rén, lián liù qī shí suì de lǎo rén yě jiā rù le jiàn shēn de háng liè. zài tuán duì yùn dòng zhōng, duì yǒu zhī jiān péi yǎng qǐ lái de mò qì, wǎng wǎng huì yán xù dào gōng zuò hé shēng huó zhōng."],
    vi: "Tinh thần thể thao cũng đang ảnh hưởng sâu sắc đến cuộc sống của người bình thường. Ngày nay, nhiều cư dân thành phố sau giờ làm rủ nhau chạy bộ, chơi bóng; cuối tuần tham gia marathon đã trở thành một trào lưu. Đừng nói người trẻ, ngay cả những cụ già sáu bảy mươi tuổi cũng gia nhập hàng ngũ rèn luyện sức khỏe. Trong các môn thể thao đồng đội, sự ăn ý được vun đắp giữa các đồng đội thường kéo dài sang cả công việc và cuộc sống.",
    st: ["拓展到大众", "拓展到大眾"], stvi: "Thân bài 2: mở rộng từ thể thao đỉnh cao sang đời sống đại chúng; tăng tiến bằng 别说…连…也…" },
  { zh: ["当然，坚持运动需要毅力。即便只是每天快走半小时，也很难做到风雨无阻。专家建议，运动应当量力而行，与其盲目追求高强度，不如培养长期的兴趣。毕竟，体育的意义不只在于赢得比赛，更在于让每个人都能享受健康与快乐。",
         "當然，堅持運動需要毅力。即便只是每天快走半小時，也很難做到風雨無阻。專家建議，運動應當量力而行，與其盲目追求高強度，不如培養長期的興趣。畢竟，體育的意義不只在於贏得比賽，更在於讓每個人都能享受健康與快樂。",
         "dāng rán, jiān chí yùn dòng xū yào yì lì. jí biàn zhǐ shì měi tiān kuài zǒu bàn xiǎo shí, yě hěn nán zuò dào fēng yǔ wú zǔ. zhuān jiā jiàn yì, yùn dòng yīng dāng liàng lì ér xíng, yǔ qí máng mù zhuī qiú gāo qiáng dù, bù rú péi yǎng cháng qī de xìng qù. bì jìng, tǐ yù de yì yì bù zhǐ zài yú yíng dé bǐ sài, gèng zài yú ràng měi ge rén dōu néng xiǎng shòu jiàn kāng yǔ kuài lè."],
    vi: "Tất nhiên, kiên trì vận động cần có nghị lực. Dù chỉ là mỗi ngày đi bộ nhanh nửa tiếng, cũng rất khó làm được bất kể mưa gió. Chuyên gia khuyên vận động nên vừa sức, thay vì mù quáng theo đuổi cường độ cao, chi bằng nuôi dưỡng hứng thú lâu dài. Suy cho cùng, ý nghĩa của thể thao không chỉ nằm ở việc thắng trận, mà còn ở việc để mỗi người đều được tận hưởng sức khỏe và niềm vui.",
    st: ["总结建议", "總結建議"], stvi: "Kết bài: nhượng bộ – giả định bằng 即便…也…, đưa lời khuyên, khái quát ý nghĩa bằng 不只在于…更在于…" }
 ]
},
vocab: [
 { w: ["拼搏", "拼搏", "pīn bó"], pos: "动", reg: "书面语", vi: "dốc sức, quyết chiến (tranh đấu)",
   coll: [["顽强拼搏", "頑強拼搏", "dốc sức kiên cường"], ["拼搏精神", "拼搏精神", "tinh thần dốc sức"], ["努力拼搏", "努力拼搏", "nỗ lực phấn đấu"]],
   syn: { w: ["奋斗", "奮鬥", "fèn dòu"], d: "拼搏 nhấn mạnh dốc toàn lực trong một cuộc tranh đấu cụ thể, mang tính quyết liệt (thi đấu, thử thách); 奋斗 là phấn đấu lâu dài vì mục tiêu, lý tưởng (为梦想奋斗一生)." },
   ex: [["中国女排顽强拼搏，最终赢得了冠军。", "中國女排頑強拼搏，最終贏得了冠軍。", "zhōng guó nǚ pái wán qiáng pīn bó, zuì zhōng yíng dé le guàn jūn.", "Đội bóng chuyền nữ Trung Quốc thi đấu kiên cường, cuối cùng giành chức vô địch."],
        ["年轻人应该趁着年轻多拼搏几年。", "年輕人應該趁著年輕多拼搏幾年。", "nián qīng rén yīng gāi chèn zhe nián qīng duō pīn bó jǐ nián.", "Người trẻ nên tranh thủ lúc còn trẻ dốc sức thêm vài năm."]] },
 { w: ["体能", "體能", "tǐ néng"], pos: "名", reg: "中性", vi: "thể năng (năng lực vận động tổng hợp)",
   coll: [["体能训练", "體能訓練", "huấn luyện thể lực"], ["体能测试", "體能測試", "kiểm tra thể lực"], ["体能储备", "體能儲備", "dự trữ thể lực"]],
   syn: { w: ["体力", "體力", "tǐ lì"], d: "体能 là năng lực vận động tổng hợp (sức bền, sức mạnh, tốc độ…), dùng nhiều trong thể thao chuyên nghiệp; 体力 là sức lực cơ thể nói chung (体力劳动、体力不支)." },
   ex: [["这支球队下半场明显体能下降。", "這支球隊下半場明顯體能下降。", "zhè zhī qiú duì xià bàn chǎng míng xiǎn tǐ néng xià jiàng.", "Đội bóng này sang hiệp hai thể lực giảm rõ rệt."],
        ["新兵入伍后首先要进行三个月的体能训练。", "新兵入伍後首先要進行三個月的體能訓練。", "xīn bīng rù wǔ hòu shǒu xiān yào jìn xíng sān ge yuè de tǐ néng xùn liàn.", "Tân binh nhập ngũ trước tiên phải trải qua ba tháng huấn luyện thể lực."]] },
 { w: ["竞技", "競技", "jìng jì"], pos: "名/动", reg: "书面语", vi: "thi đấu (thể thao, kỹ năng)",
   coll: [["竞技体育", "競技體育", "thể thao thi đấu"], ["竞技状态", "競技狀態", "phong độ thi đấu"], ["竞技场", "競技場", "đấu trường"]],
   syn: { w: ["比赛", "比賽", "bǐ sài"], d: "竞技 là danh từ trừu tượng chỉ hoạt động thi đấu, thường làm định ngữ (竞技体育、竞技状态); 比赛 là một trận đấu, cuộc thi cụ thể, đi với lượng từ (一场比赛)." },
   ex: [["竞技体育追求更高、更快、更强。", "競技體育追求更高、更快、更強。", "jìng jì tǐ yù zhuī qiú gèng gāo, gèng kuài, gèng qiáng.", "Thể thao thi đấu theo đuổi cao hơn, nhanh hơn, mạnh hơn."],
        ["赛前一周，运动员调整到了最佳竞技状态。", "賽前一週，運動員調整到了最佳競技狀態。", "sài qián yì zhōu, yùn dòng yuán tiáo zhěng dào le zuì jiā jìng jì zhuàng tài.", "Một tuần trước trận đấu, vận động viên đã điều chỉnh đạt phong độ thi đấu tốt nhất."]] },
 { w: ["毅力", "毅力", "yì lì"], pos: "名", reg: "中性", vi: "nghị lực, ý chí bền bỉ",
   coll: [["顽强的毅力", "頑強的毅力", "nghị lực kiên cường"], ["惊人的毅力", "驚人的毅力", "nghị lực phi thường"], ["考验毅力", "考驗毅力", "thử thách ý chí"]],
   syn: { w: ["耐心", "耐心", "nài xīn"], d: "毅力 là ý chí kiên trì vượt khó trong thời gian dài; 耐心 là sự kiên nhẫn, không nóng vội khi chờ đợi hay làm việc tỉ mỉ (对孩子要有耐心)." },
   ex: [["他凭着惊人的毅力坚持康复训练，重新站了起来。", "他憑著驚人的毅力堅持康復訓練，重新站了起來。", "tā píng zhe jīng rén de yì lì jiān chí kāng fù xùn liàn, chóng xīn zhàn le qǐ lái.", "Nhờ nghị lực phi thường kiên trì tập phục hồi, anh ấy đã đứng dậy được lần nữa."],
        ["学习外语不仅需要方法，更需要毅力。", "學習外語不僅需要方法，更需要毅力。", "xué xí wài yǔ bù jǐn xū yào fāng fǎ, gèng xū yào yì lì.", "Học ngoại ngữ không chỉ cần phương pháp mà còn cần nghị lực."]] },
 { w: ["透支", "透支", "tòu zhī"], pos: "动", reg: "中性", vi: "chi quá mức; vắt kiệt (sức lực, sức khỏe)",
   coll: [["透支体力", "透支體力", "vắt kiệt thể lực"], ["透支健康", "透支健康", "đánh đổi sức khỏe"], ["信用卡透支", "信用卡透支", "thẻ tín dụng chi vượt"]],
   syn: { w: ["消耗", "消耗", "xiāo hào"], d: "透支 là dùng vượt quá giới hạn cho phép (tài khoản, sức lực, sức khỏe), hàm ý tiêu cực, phải trả giá; 消耗 là tiêu hao bình thường (消耗能量、消耗时间)." },
   ex: [["长期熬夜加班，是在透支自己的健康。", "長期熬夜加班，是在透支自己的健康。", "cháng qī áo yè jiā bān, shì zài tòu zhī zì jǐ de jiàn kāng.", "Thức khuya tăng ca lâu dài là đang vắt kiệt sức khỏe của chính mình."],
        ["他的信用卡已经透支了好几个月。", "他的信用卡已經透支了好幾個月。", "tā de xìn yòng kǎ yǐ jīng tòu zhī le hǎo jǐ ge yuè.", "Thẻ tín dụng của anh ấy đã chi vượt hạn mức mấy tháng liền."]] },
 { w: ["极限", "極限", "jí xiàn"], pos: "名", reg: "中性", vi: "giới hạn tột cùng",
   coll: [["挑战极限", "挑戰極限", "thách thức giới hạn"], ["极限运动", "極限運動", "thể thao mạo hiểm"], ["达到极限", "達到極限", "chạm tới giới hạn"]],
   syn: { w: ["界限", "界限", "jiè xiàn"], d: "极限 là mức cao nhất, giới hạn tột cùng của khả năng (thể lực, sức chịu đựng); 界限 là ranh giới phân chia giữa hai sự vật (划清界限、公私界限)." },
   ex: [["马拉松最后五公里，是对身体极限的考验。", "馬拉松最後五公里，是對身體極限的考驗。", "mǎ lā sōng zuì hòu wǔ gōng lǐ, shì duì shēn tǐ jí xiàn de kǎo yàn.", "Năm cây số cuối của marathon là thử thách đối với giới hạn cơ thể."],
        ["攀岩、跳伞等极限运动越来越受年轻人欢迎。", "攀岩、跳傘等極限運動越來越受年輕人歡迎。", "pān yán, tiào sǎn děng jí xiàn yùn dòng yuè lái yuè shòu nián qīng rén huān yíng.", "Những môn thể thao mạo hiểm như leo núi đá, nhảy dù ngày càng được giới trẻ ưa chuộng."]] },
 { w: ["默契", "默契", "mò qì"], pos: "名/形", reg: "中性", vi: "sự ăn ý; ăn ý",
   coll: [["配合默契", "配合默契", "phối hợp ăn ý"], ["培养默契", "培養默契", "vun đắp sự ăn ý"], ["默契十足", "默契十足", "vô cùng ăn ý"]],
   syn: { w: ["配合", "配合", "pèi hé"], d: "默契 là sự ăn ý ngầm, không cần nói cũng hiểu nhau (danh từ / tính từ); 配合 là động từ chỉ hành động phối hợp cùng làm (配合工作、互相配合)." },
   ex: [["两名球员配合默契，打出了一次漂亮的进攻。", "兩名球員配合默契，打出了一次漂亮的進攻。", "liǎng míng qiú yuán pèi hé mò qì, dǎ chū le yí cì piào liang de jìn gōng.", "Hai cầu thủ phối hợp ăn ý, tạo nên một pha tấn công đẹp mắt."],
        ["多年的合作让他们之间形成了一种默契。", "多年的合作讓他們之間形成了一種默契。", "duō nián de hé zuò ràng tā men zhī jiān xíng chéng le yì zhǒng mò qì.", "Nhiều năm hợp tác đã hình thành giữa họ một sự ăn ý."]] },
 { w: ["刷新", "刷新", "shuā xīn"], pos: "动", reg: "中性", vi: "phá (kỷ lục); làm mới",
   coll: [["刷新纪录", "刷新紀錄", "phá kỷ lục"], ["刷新成绩", "刷新成績", "lập thành tích mới"], ["刷新认知", "刷新認知", "làm mới nhận thức"]],
   syn: { w: ["打破", "打破", "dǎ pò"], d: "刷新 nhấn mạnh tạo con số mới cao hơn, thay thế kỷ lục cũ, còn nghĩa “làm mới” (刷新页面); 打破 là phá vỡ cái vốn có, phạm vi rộng (打破纪录、打破沉默、打破常规)." },
   ex: [["她以三分零二秒的成绩刷新了世界纪录。", "她以三分零二秒的成績刷新了世界紀錄。", "tā yǐ sān fēn líng èr miǎo de chéng jì shuā xīn le shì jiè jì lù.", "Cô ấy đã phá kỷ lục thế giới với thành tích 3 phút 02 giây."],
        ["这次旅行彻底刷新了我对沙漠的认识。", "這次旅行徹底刷新了我對沙漠的認識。", "zhè cì lǚ xíng chè dǐ shuā xīn le wǒ duì shā mò de rèn shi.", "Chuyến đi này đã làm mới hoàn toàn hiểu biết của tôi về sa mạc."]] }
],
grammar: [
 { code: "七—九 094", name: ["别说……，连……也／都……", "別說……，連……也／都……"], f: ["别说 + A（较容易的情况），连 + B（更难的情况）+ 也 / 都 + 动词", "別說 + A（較容易的情況），連 + B（更難的情況）+ 也 / 都 + 動詞"],
   use: "Quan hệ tăng tiến: ngay cả trường hợp khó / đặc biệt (B) còn như vậy, huống gì trường hợp thông thường (A). Có thể đảo: 连 B 都…，别说 A 了. Sau 连 bắt buộc có 也 / 都.",
   ex: [["这道题别说小学生，连大学老师都要想半天。", "這道題別說小學生，連大學老師都要想半天。", "zhè dào tí bié shuō xiǎo xué shēng, lián dà xué lǎo shī dōu yào xiǎng bàn tiān.", "Bài này đừng nói học sinh tiểu học, ngay cả giảng viên đại học cũng phải nghĩ mất nửa ngày."],
        ["他忙得别说看电影，连吃饭的时间都没有。", "他忙得別說看電影，連吃飯的時間都沒有。", "tā máng de bié shuō kàn diàn yǐng, lián chī fàn de shí jiān dōu méi yǒu.", "Anh ấy bận đến nỗi đừng nói xem phim, ngay cả thời gian ăn cơm cũng không có."],
        ["这种专业术语，连本专业的学生都不一定懂，别说普通读者了。", "這種專業術語，連本專業的學生都不一定懂，別說普通讀者了。", "zhè zhǒng zhuān yè shù yǔ, lián běn zhuān yè de xué sheng dōu bù yí dìng dǒng, bié shuō pǔ tōng dú zhě le.", "Thuật ngữ chuyên ngành này, ngay cả sinh viên trong ngành cũng chưa chắc hiểu, huống gì độc giả thông thường."]] },
 { code: "七—九 120", name: ["即便……，也……", "即便……，也……"], f: ["即便 + 假设 / 让步，（主语）+ 也 + 结果不变", "即便 + 假設 / 讓步，（主語）+ 也 + 結果不變"],
   use: "Liên từ nhượng bộ – giả thiết trong văn viết, tương đương 即使 (“cho dù…, thì cũng…”). Nhấn mạnh kết quả ở vế sau không thay đổi; đi với 也, không đi với 所以.",
   ex: [["即便下雨，比赛也照常进行。", "即便下雨，比賽也照常進行。", "jí biàn xià yǔ, bǐ sài yě zhào cháng jìn xíng.", "Cho dù trời mưa, trận đấu vẫn diễn ra như thường."],
        ["即便是世界冠军，也有状态不好的时候。", "即便是世界冠軍，也有狀態不好的時候。", "jí biàn shì shì jiè guàn jūn, yě yǒu zhuàng tài bù hǎo de shí hou.", "Ngay cả là nhà vô địch thế giới cũng có lúc phong độ không tốt."],
        ["即便这次没能获胜，你也不必太灰心，对吗？", "即便這次沒能獲勝，你也不必太灰心，對嗎？", "jí biàn zhè cì méi néng huò shèng, nǐ yě bú bì tài huī xīn, duì ma?", "Cho dù lần này không thắng, em cũng không cần quá nản lòng, đúng không?"]] },
 { code: "七—九 027", name: ["方式副词：一连", "方式副詞：一連"], f: ["一连 + 数量（+ 时间 / 次数）+ 动词", "一連 + 數量（+ 時間 / 次數）+ 動詞"],
   use: "Biểu thị hành động hay trạng thái lặp lại liên tục, không gián đoạn (“liền một mạch, liên tiếp”). Sau 一连 là số lượng + đơn vị thời gian hoặc số lần; chữ 一 đọc yì theo biến điệu.",
   ex: [["他一连三天都在实验室工作到深夜。", "他一連三天都在實驗室工作到深夜。", "tā yì lián sān tiān dōu zài shí yàn shì gōng zuò dào shēn yè.", "Anh ấy liền ba ngày đều làm việc ở phòng thí nghiệm đến khuya."],
        ["这支球队一连赢了五场比赛。", "這支球隊一連贏了五場比賽。", "zhè zhī qiú duì yì lián yíng le wǔ chǎng bǐ sài.", "Đội bóng này thắng liền năm trận."],
        ["外面一连下了一个星期的雨，衣服都晒不干。", "外面一連下了一個星期的雨，衣服都曬不乾。", "wài miàn yì lián xià le yí ge xīng qī de yǔ, yī fu dōu shài bu gān.", "Bên ngoài mưa liền một tuần, quần áo phơi mãi không khô."]] }
],
ex: {
 fill: [
  { q: ["运动员们在赛场上顽强＿＿，为国家争得了荣誉。", "運動員們在賽場上頑強＿＿，為國家爭得了榮譽。", "yùn dòng yuán men zài sài chǎng shang wán qiáng, wèi guó jiā zhēng dé le róng yù."], o: [1, 8, 4, 3], a: 1, e: "顽强拼搏 là kết hợp cố định trong thể thao." },
  { q: ["足球比赛对球员的＿＿要求很高，九十分钟要跑十公里以上。", "足球比賽對球員的＿＿要求很高，九十分鐘要跑十公里以上。", "zú qiú bǐ sài duì qiú yuán de yāo qiú hěn gāo, jiǔ shí fēn zhōng yào pǎo shí gōng lǐ yǐ shàng."], o: [2, 6, 7, 3], a: 2, e: "Năng lực vận động tổng hợp của cầu thủ → 体能." },
  { q: ["经过半年的调整，这位老将终于恢复了最佳＿＿状态。", "經過半年的調整，這位老將終於恢復了最佳＿＿狀態。", "jīng guò bàn nián de tiáo zhěng, zhè wèi lǎo jiàng zhōng yú huī fù le zuì jiā zhuàng tài."], o: [3, 2, 4, 7], a: 3, e: "竞技状态 = phong độ thi đấu." },
  { q: ["每天坚持早起跑步五公里，需要很强的＿＿。", "每天堅持早起跑步五公里，需要很強的＿＿。", "měi tiān jiān chí zǎo qǐ pǎo bù wǔ gōng lǐ, xū yào hěn qiáng de."], o: [4, 7, 1, 5], a: 4, e: "Kiên trì lâu dài cần 毅力." },
  { q: ["连续加班一个月，他的身体已经严重＿＿了。", "連續加班一個月，他的身體已經嚴重＿＿了。", "lián xù jiā bān yí ge yuè, tā de shēn tǐ yǐ jīng yán zhòng le."], o: [5, 6, 2, 8], a: 5, e: "Sức khỏe bị dùng quá mức → 透支." },
  { q: ["登山队员们在零下三十度的环境中挑战人体的＿＿。", "登山隊員們在零下三十度的環境中挑戰人體的＿＿。", "dēng shān duì yuán men zài líng xià sān shí dù de huán jìng zhōng tiǎo zhàn rén tǐ de."], o: [6, 3, 2, 5], a: 6, e: "挑战极限: thách thức giới hạn tột cùng." },
  { q: ["这对双打选手合作多年，配合非常＿＿。", "這對雙打選手合作多年，配合非常＿＿。", "zhè duì shuāng dǎ xuǎn shǒu hé zuò duō nián, pèi hé fēi cháng."], o: [7, 4, 1, 3], a: 7, e: "配合默契: phối hợp ăn ý." },
  { q: ["这位年轻的短跑运动员再次＿＿了亚洲纪录。", "這位年輕的短跑運動員再次＿＿了亞洲紀錄。", "zhè wèi nián qīng de duǎn pǎo yùn dòng yuán zài cì le yà zhōu jì lù."], o: [8, 1, 6, 5], a: 8, e: "刷新纪录: phá kỷ lục." }
 ],
 mean: [
  { q: "Dốc toàn lực, quyết liệt tranh đấu để giành thắng lợi.", o: [1, 4, 8, 3], a: 1, e: "拼搏: dốc sức quyết chiến." },
  { q: ["人体在运动中表现出来的能力，如力量、速度、耐力等。", "人體在運動中表現出來的能力，如力量、速度、耐力等。", "rén tǐ zài yùn dòng zhōng biǎo xiàn chū lái de néng lì, rú lì liàng, sù dù, nài lì děng."], o: [2, 6, 5, 7], a: 2, e: "Định nghĩa của 体能." },
  { q: "Hoạt động thi đấu thể thao, so tài kỹ năng (thường làm định ngữ).", o: [3, 1, 7, 2], a: 3, e: "竞技: thi đấu." },
  { q: "Ý chí bền bỉ, kiên trì vượt qua khó khăn trong thời gian dài.", o: [4, 7, 1, 6], a: 4, e: "毅力: nghị lực." },
  { q: "Dùng vượt quá giới hạn cho phép (tiền, sức lực, sức khỏe).", o: [5, 8, 2, 6], a: 5, e: "透支: chi quá mức, vắt kiệt." },
  { q: ["最高的限度。", "最高的限度。", "zuì gāo de xiàn dù."], o: [6, 2, 3, 5], a: 6, e: "Định nghĩa của 极限." },
  { q: "Sự ăn ý ngầm giữa hai bên, không cần nói cũng hiểu nhau.", o: [7, 4, 3, 1], a: 7, e: "默契: ăn ý." },
  { q: "Tạo ra thành tích mới vượt qua kỷ lục cũ.", o: [8, 1, 6, 3], a: 8, e: "刷新: phá (kỷ lục)." }
 ],
 syn: [
  { q: ["女排姑娘们在赛场上顽强＿＿，最终逆转取胜。", "女排姑娘們在賽場上頑強＿＿，最終逆轉取勝。", "nǚ pái gū niang men zài sài chǎng shang wán qiáng, zuì zhōng nì zhuǎn qǔ shèng."], v: 1, a: "w", e: "Dốc sức trong một trận đấu cụ thể → 拼搏. 奋斗 là phấn đấu lâu dài vì lý tưởng." },
  { q: ["搬了一整天家具，他已经＿＿不支了。", "搬了一整天家具，他已經＿＿不支了。", "bān le yì zhěng tiān jiā jù, tā yǐ jīng bù zhī le."], v: 2, a: "s", e: "体力不支 là kết hợp cố định (sức lực cơ thể nói chung)." },
  { q: ["＿＿体育和大众体育的目标并不完全相同。", "＿＿體育和大眾體育的目標並不完全相同。", "tǐ yù hé dà zhòng tǐ yù de mù biāo bìng bù wán quán xiāng tóng."], v: 3, a: "w", e: "竞技体育 (thể thao thi đấu) đối lập với 大众体育; 比赛 là một trận đấu cụ thể." },
  { q: ["照顾小孩子需要很大的＿＿，不能动不动就发脾气。", "照顧小孩子需要很大的＿＿，不能動不動就發脾氣。", "zhào gù xiǎo hái zi xū yào hěn dà de, bù néng dòng bu dòng jiù fā pí qi."], v: 4, a: "s", e: "Không nóng giận khi chăm trẻ → 耐心. 毅力 là ý chí vượt khó lâu dài." },
  { q: ["长期熬夜工作，等于在＿＿自己的生命。", "長期熬夜工作，等於在＿＿自己的生命。", "cháng qī áo yè gōng zuò, děng yú zài zì jǐ de shēng mìng."], v: 5, a: "w", e: "Dùng quá mức, phải trả giá → 透支. 消耗 chỉ tiêu hao bình thường." },
  { q: ["公务员必须分清公与私的＿＿。", "公務員必須分清公與私的＿＿。", "gōng wù yuán bì xū fēn qīng gōng yǔ sī de."], v: 6, a: "s", e: "Ranh giới giữa công và tư → 界限. 极限 là mức tột cùng." },
  { q: ["两人之间早已形成了一种＿＿，一个眼神就能明白对方的意思。", "兩人之間早已形成了一種＿＿，一個眼神就能明白對方的意思。", "liǎng rén zhī jiān zǎo yǐ xíng chéng le yì zhǒng, yí ge yǎn shén jiù néng míng bai duì fāng de yì si."], v: 7, a: "w", e: "形成默契: sự ăn ý ngầm, chỉ cần ánh mắt. 配合 là hành động phối hợp." },
  { q: ["他终于＿＿了沉默，说出了事情的真相。", "他終於＿＿了沉默，說出了事情的真相。", "tā zhōng yú le chén mò, shuō chū le shì qing de zhēn xiàng."], v: 8, a: "s", e: "打破沉默 là kết hợp cố định; 刷新 dùng cho kỷ lục, thành tích, nhận thức." }
 ],
 fix: [
  { q: ["他们拼搏了比赛的胜利。", "他們拼搏了比賽的勝利。", "tā men pīn bó le bǐ sài de shèng lì."], a: ["他们通过拼搏赢得了比赛的胜利。", "他們通過拼搏贏得了比賽的勝利。", "tā men tōng guò pīn bó yíng dé le bǐ sài de shèng lì."], v: 1, tag: "搭配", e: "拼搏 là nội động từ, không mang tân ngữ 胜利; dùng 通过拼搏赢得胜利." },
  { q: ["经过训练，他的体能变得越来越提高了。", "經過訓練，他的體能變得越來越提高了。", "jīng guò xùn liàn, tā de tǐ néng biàn de yuè lái yuè tí gāo le."], a: ["经过训练，他的体能不断提高。", "經過訓練，他的體能不斷提高。", "jīng guò xùn liàn, tā de tǐ néng bú duàn tí gāo."], v: 2, tag: "搭配", e: "变得 + tính từ, không + động từ 提高; dùng 不断提高 hoặc 变得越来越好." },
  { q: ["我们周末去竞技一场足球吧。", "我們週末去競技一場足球吧。", "wǒ men zhōu mò qù jìng jì yì chǎng zú qiú ba."], a: ["我们周末去踢一场足球吧。", "我們週末去踢一場足球吧。", "wǒ men zhōu mò qù tī yì chǎng zú qiú ba."], v: 3, tag: "词义", e: "竞技 là từ trang trọng, trừu tượng, không làm động từ khẩu ngữ với tân ngữ cụ thể; dùng 踢一场足球." },
  { q: ["他是一个很毅力的人。", "他是一個很毅力的人。", "tā shì yí ge hěn yì lì de rén."], a: ["他是一个很有毅力的人。", "他是一個很有毅力的人。", "tā shì yí ge hěn yǒu yì lì de rén."], v: 4, tag: "词性", e: "毅力 là danh từ, cần động từ 有: 很有毅力." },
  { q: ["为了比赛，他透支自己的体力了很多。", "為了比賽，他透支自己的體力了很多。", "wèi le bǐ sài, tā tòu zhī zì jǐ de tǐ lì le hěn duō."], a: ["为了比赛，他严重透支了自己的体力。", "為了比賽，他嚴重透支了自己的體力。", "wèi le bǐ sài, tā yán zhòng tòu zhī le zì jǐ de tǐ lì."], v: 5, tag: "语序", e: "了 đứng sau động từ 透支; mức độ dùng trạng ngữ 严重 đặt trước động từ." },
  { q: ["这已经是我能忍受的最大极限了。", "這已經是我能忍受的最大極限了。", "zhè yǐ jīng shì wǒ néng rěn shòu de zuì dà jí xiàn le."], a: ["这已经是我能忍受的极限了。", "這已經是我能忍受的極限了。", "zhè yǐ jīng shì wǒ néng rěn shòu de jí xiàn le."], v: 6, tag: "成分多余", e: "极限 đã mang nghĩa “mức cao nhất”, thêm 最大 là thừa." },
  { q: ["他们两个人默契地非常好。", "他們兩個人默契地非常好。", "tā men liǎng ge rén mò qì de fēi cháng hǎo."], a: ["他们两个人配合得非常默契。", "他們兩個人配合得非常默契。", "tā men liǎng ge rén pèi hé de fēi cháng mò qì."], v: 7, tag: "语法", e: "Cần động từ + 得 + bổ ngữ trạng thái: 配合得非常默契." },
  { q: ["他刷新了上一届冠军。", "他刷新了上一屆冠軍。", "tā shuā xīn le shàng yí jiè guàn jūn."], a: ["他刷新了上一届冠军保持的纪录。", "他刷新了上一屆冠軍保持的紀錄。", "tā shuā xīn le shàng yí jiè guàn jūn bǎo chí de jì lù."], v: 8, tag: "搭配", e: "刷新 đi với 纪录、成绩, không đi với người (冠军)." }
 ],
 trans: [
  { d: "vz", q: "Các vận động viên thi đấu kiên cường và đã phá kỷ lục thế giới.", a: ["运动员们顽强拼搏，刷新了世界纪录。", "運動員們頑強拼搏，刷新了世界紀錄。", "yùn dòng yuán men wán qiáng pīn bó, shuā xīn le shì jiè jì lù."], kw: [1, 8] },
  { d: "zv", q: ["下半场他的体能明显下降，跑动越来越少。", "下半場他的體能明顯下降，跑動越來越少。", "xià bàn chǎng tā de tǐ néng míng xiǎn xià jiàng, pǎo dòng yuè lái yuè shǎo."], a: "Sang hiệp hai, thể lực của anh ấy giảm rõ rệt, chạy ngày càng ít.", kw: [2], kv: ["thể lực"] },
  { d: "vz", q: "Thể thao thi đấu không chỉ là cuộc đọ sức về thể lực, mà còn là cuộc đọ sức về tâm lý.", a: ["竞技体育不仅是体能的较量，也是心理的较量。", "競技體育不僅是體能的較量，也是心理的較量。", "jìng jì tǐ yù bù jǐn shì tǐ néng de jiào liàng, yě shì xīn lǐ de jiào liàng."], kw: [3] },
  { d: "zv", q: ["凭着顽强的毅力，她最终完成了全程马拉松。", "憑著頑強的毅力，她最終完成了全程馬拉松。", "píng zhe wán qiáng de yì lì, tā zuì zhōng wán chéng le quán chéng mǎ lā sōng."], a: "Nhờ nghị lực kiên cường, cuối cùng cô ấy đã hoàn thành trọn cự ly marathon.", kw: [4], kv: ["nghị lực"] },
  { d: "vz", q: "Đừng vì thành tích mà vắt kiệt sức khỏe của bản thân.", a: ["不要为了成绩而透支自己的健康。", "不要為了成績而透支自己的健康。", "bú yào wèi le chéng jì ér tòu zhī zì jǐ de jiàn kāng."], kw: [5] },
  { d: "zv", q: ["极限运动虽然刺激，但也存在一定的危险。", "極限運動雖然刺激，但也存在一定的危險。", "jí xiàn yùn dòng suī rán cì jī, dàn yě cún zài yí dìng de wēi xiǎn."], a: "Thể thao mạo hiểm tuy kích thích nhưng cũng tồn tại nguy hiểm nhất định.", kw: [6], kv: ["mạo hiểm"] },
  { d: "vz", q: "Sự ăn ý giữa các đồng đội là chìa khóa của chiến thắng.", a: ["队友之间的默契是获胜的关键。", "隊友之間的默契是獲勝的關鍵。", "duì yǒu zhī jiān de mò qì shì huò shèng de guān jiàn."], kw: [7] },
  { d: "zv", q: ["这部纪录片刷新了我对极地生活的认识。", "這部紀錄片刷新了我對極地生活的認識。", "zhè bù jì lù piàn shuā xīn le wǒ duì jí dì shēng huó de rèn shi."], a: "Bộ phim tài liệu này đã làm mới hiểu biết của tôi về cuộc sống ở vùng cực.", kw: [8], kv: ["làm mới"] }
 ],
 order: [
  { a: ["这种/顽强/拼搏的/精神/值得学习", "這種/頑強/拼搏的/精神/值得學習", "zhè zhǒng wán qiáng pīn bó de jīng shén zhí de xué xí"], v: 1, vi: "Tinh thần dốc sức kiên cường này đáng để học tập." },
  { a: ["运动员/每天/都要/进行/体能训练", "運動員/每天/都要/進行/體能訓練", "yùn dòng yuán měi tiān dōu yào jìn xíng tǐ néng xùn liàn"], v: 2, vi: "Vận động viên mỗi ngày đều phải tập thể lực." },
  { a: ["她/在比赛前/调整到了/最佳的/竞技状态", "她/在比賽前/調整到了/最佳的/競技狀態", "tā zài bǐ sài qián tiáo zhěng dào le zuì jiā de jìng jì zhuàng tài"], v: 3, vi: "Trước trận đấu cô ấy đã điều chỉnh đạt phong độ thi đấu tốt nhất." },
  { a: ["学好/一门外语/需要/顽强的/毅力", "學好/一門外語/需要/頑強的/毅力", "xué hǎo yì mén wài yǔ xū yào wán qiáng de yì lì"], v: 4, vi: "Học giỏi một ngoại ngữ cần nghị lực kiên cường." },
  { a: ["长期熬夜/会/严重/透支/身体健康", "長期熬夜/會/嚴重/透支/身體健康", "cháng qī áo yè huì yán zhòng tòu zhī shēn tǐ jiàn kāng"], v: 5, vi: "Thức khuya lâu dài sẽ vắt kiệt nghiêm trọng sức khỏe." },
  { a: ["马拉松/是/对/身体极限的/考验", "馬拉松/是/對/身體極限的/考驗", "mǎ lā sōng shì duì shēn tǐ jí xiàn de kǎo yàn"], v: 6, vi: "Marathon là thử thách đối với giới hạn cơ thể." },
  { a: ["两名球员/之间的/配合/十分/默契", "兩名球員/之間的/配合/十分/默契", "liǎng míng qiú yuán zhī jiān de pèi hé shí fēn mò qì"], v: 7, vi: "Sự phối hợp giữa hai cầu thủ vô cùng ăn ý." },
  { a: ["她/以惊人的成绩/再次/刷新了/世界纪录", "她/以驚人的成績/再次/刷新了/世界紀錄", "tā yǐ jīng rén de chéng jì zài cì shuā xīn le shì jiè jì lù"], v: 8, vi: "Cô ấy lại một lần nữa phá kỷ lục thế giới với thành tích đáng kinh ngạc." }
 ]
},
test: {
 listen: {
  lec: { title: "Tin tức: Báo cáo về phong trào rèn luyện thể thao toàn dân",
   zh: ["本台消息，国家体育总局近日发布报告显示，我国经常参加体育锻炼的人数已超过五亿，比十年前增长了近一倍。报告指出，跑步、健步走和羽毛球是最受欢迎的三项运动，而六十岁以上的老年人群体增长速度最快。专家提醒，大众健身应量力而行，运动前要充分热身，以免造成运动损伤。",
        "本台消息，國家體育總局近日發布報告顯示，我國經常參加體育鍛鍊的人數已超過五億，比十年前增長了近一倍。報告指出，跑步、健步走和羽毛球是最受歡迎的三項運動，而六十歲以上的老年人群體增長速度最快。專家提醒，大眾健身應量力而行，運動前要充分熱身，以免造成運動損傷。",
        "běn tái xiāo xi, guó jiā tǐ yù zǒng jú jìn rì fā bù bào gào xiǎn shì, wǒ guó jīng cháng cān jiā tǐ yù duàn liàn de rén shù yǐ chāo guò wǔ yì, bǐ shí nián qián zēng zhǎng le jìn yí bèi. bào gào zhǐ chū, pǎo bù, jiàn bù zǒu hé yǔ máo qiú shì zuì shòu huān yíng de sān xiàng yùn dòng, ér liù shí suì yǐ shàng de lǎo nián rén qún tǐ zēng zhǎng sù dù zuì kuài. zhuān jiā tí xǐng, dà zhòng jiàn shēn yīng liàng lì ér xíng, yùn dòng qián yào chōng fèn rè shēn, yǐ miǎn zào chéng yùn dòng sǔn shāng."] },
  dlg: { title: ["采访：教练谈胜利的秘诀", "採訪：教練談勝利的秘訣"], lines: [
   ["female", "刘教练，您的队员这次一连赢了四场比赛，有什么秘诀吗？", "劉教練，您的隊員這次一連贏了四場比賽，有什麼秘訣嗎？", "liú jiào liàn, nín de duì yuán zhè cì yì lián yíng le sì chǎng bǐ sài, yǒu shén me mì jué ma?"],
   ["male", "秘诀谈不上。我们这个赛季特别重视体能储备，所以下半场队员们才不会体力不支。", "秘訣談不上。我們這個賽季特別重視體能儲備，所以下半場隊員們才不會體力不支。", "mì jué tán bu shàng. wǒ men zhè ge sài jì tè bié zhòng shì tǐ néng chǔ bèi, suǒ yǐ xià bàn chǎng duì yuán men cái bú huì tǐ lì bù zhī."],
   ["female", "听说您很少让队员加练，这和很多人的想象不一样。", "聽說您很少讓隊員加練，這和很多人的想像不一樣。", "tīng shuō nín hěn shǎo ràng duì yuán jiā liàn, zhè hé hěn duō rén de xiǎng xiàng bù yí yàng."],
   ["male", "训练不是越多越好。过度训练只会透支身体，真正需要的是科学安排和充分休息。", "訓練不是越多越好。過度訓練只會透支身體，真正需要的是科學安排和充分休息。", "xùn liàn bú shì yuè duō yuè hǎo. guò dù xùn liàn zhǐ huì tòu zhī shēn tǐ, zhēn zhèng xū yào de shì kē xué ān pái hé chōng fèn xiū xi."],
   ["female", "队员之间的配合看起来非常默契。", "隊員之間的配合看起來非常默契。", "duì yuán zhī jiān de pèi hé kàn qǐ lái fēi cháng mò qì."],
   ["male", "这是长期磨合的结果。平时我们会一起吃饭、一起看比赛录像，彼此非常了解。", "這是長期磨合的結果。平時我們會一起吃飯、一起看比賽錄像，彼此非常了解。", "zhè shì cháng qī mó hé de jié guǒ. píng shí wǒ men huì yì qǐ chī fàn, yì qǐ kàn bǐ sài lù xiàng, bǐ cǐ fēi cháng liǎo jiě."],
   ["female", "下个月就是总决赛了，您对队员有什么期待？", "下個月就是總決賽了，您對隊員有什麼期待？", "xià ge yuè jiù shì zǒng jué sài le, nín duì duì yuán yǒu shén me qī dài?"],
   ["male", "即便输了比赛，也要拼到最后一分钟。只要尽了全力，就没有遗憾。", "即便輸了比賽，也要拼到最後一分鐘。只要盡了全力，就沒有遺憾。", "jí biàn shū le bǐ sài, yě yào pīn dào zuì hòu yì fēn zhōng. zhǐ yào jìn le quán lì, jiù méi yǒu yí hàn."]
  ] },
  qs: [
   { q: ["根据新闻，哪个群体的健身人数增长最快？", "根據新聞，哪個群體的健身人數增長最快？", "gēn jù xīn wén, nǎ ge qún tǐ de jiàn shēn rén shù zēng zhǎng zuì kuài?"], o: [["大学生", "大學生"], ["六十岁以上的老年人", "六十歲以上的老年人"], ["职业运动员", "職業運動員"], ["中学生", "中學生"]], a: 1, e: "六十岁以上的老年人群体增长速度最快." },
   { q: ["专家对大众健身有什么提醒？", "專家對大眾健身有什麼提醒？", "zhuān jiā duì dà zhòng jiàn shēn yǒu shén me tí xǐng?"], o: [["运动越多越好", "運動越多越好"], ["量力而行，运动前充分热身", "量力而行，運動前充分熱身"], ["只能选择跑步", "只能選擇跑步"], ["每天必须运动三小时", "每天必須運動三小時"]], a: 1, e: "大众健身应量力而行，运动前要充分热身." },
   { q: ["刘教练认为球队获胜的重要原因之一是什么？", "劉教練認為球隊獲勝的重要原因之一是什麼？", "liú jiào liàn rèn wéi qiú duì huò shèng de zhòng yào yuán yīn zhī yī shì shén me?"], o: [["加大训练量", "加大訓練量"], ["重视体能储备", "重視體能儲備"], ["更换队员", "更換隊員"], ["增加比赛场次", "增加比賽場次"]], a: 1, e: "我们这个赛季特别重视体能储备." },
   { q: ["刘教练对总决赛的态度是：", "劉教練對總決賽的態度是：", "liú jiào liàn duì zǒng jué sài de tài dù shì:"], o: [["一定会赢", "一定會贏"], ["输了也无所谓", "輸了也無所謂"], ["即便输了也要拼到最后", "即便輸了也要拼到最後"], ["不想参加", "不想參加"]], a: 2, e: "即便输了比赛，也要拼到最后一分钟." }
  ]
 },
 speak: {
  read: 3,
  tips: "即便…也… đọc liền một hơi; 与其盲目追求高强度 hơi lên, 不如培养长期的兴趣 hạ xuống; nhấn 不只 / 更 trong câu cuối.",
  prompt: ["你认为体育运动对年轻人最大的意义是什么？请结合自己的经历谈谈。", "你認為體育運動對年輕人最大的意義是什麼？請結合自己的經歷談談。", "nǐ rèn wéi tǐ yù yùn dòng duì nián qīng rén zuì dà de yì yì shì shén me? qǐng jié hé zì jǐ de jīng lì tán tan."],
  pvi: "Theo bạn, ý nghĩa lớn nhất của thể thao đối với người trẻ là gì? Hãy liên hệ trải nghiệm bản thân (1–2 phút).",
  outline: ["Nêu ý nghĩa bạn cho là lớn nhất (nghị lực / sức khỏe / tinh thần đồng đội).", "Kể trải nghiệm: lúc bắt đầu khó khăn ra sao (别说…连…也…).", "Quá trình kiên trì, dùng 即便…也… và 一连.", "Kết luận: thể thao giúp gì cho học tập và cuộc sống."],
  kw: [["拼搏", "拼搏"], ["毅力", "毅力"], ["体能", "體能"], ["极限", "極限"], ["默契", "默契"], ["即便", "即便"], ["别说", "別說"], ["健康", "健康"]],
  model: ["我认为体育运动对年轻人最大的意义，是培养坚持的毅力。上大学以后，我加入了学校的篮球队。刚开始训练时，我的体能很差，别说完整地打一场比赛，连跑十圈都很困难。但是教练告诉我们，即便进步很慢，也不能轻易放弃。一个学期下来，我不仅身体变好了，还和队友培养出了很好的默契。更重要的是，在不断挑战自己极限的过程中，我学会了拼搏。这种精神对我的学习和生活都有很大的帮助。",
          "我認為體育運動對年輕人最大的意義，是培養堅持的毅力。上大學以後，我加入了學校的籃球隊。剛開始訓練時，我的體能很差，別說完整地打一場比賽，連跑十圈都很困難。但是教練告訴我們，即便進步很慢，也不能輕易放棄。一個學期下來，我不僅身體變好了，還和隊友培養出了很好的默契。更重要的是，在不斷挑戰自己極限的過程中，我學會了拼搏。這種精神對我的學習和生活都有很大的幫助。",
          "wǒ rèn wéi tǐ yù yùn dòng duì nián qīng rén zuì dà de yì yì, shì péi yǎng jiān chí de yì lì. shàng dà xué yǐ hòu, wǒ jiā rù le xué xiào de lán qiú duì. gāng kāi shǐ xùn liàn shí, wǒ de tǐ néng hěn chà, bié shuō wán zhěng de dǎ yì chǎng bǐ sài, lián pǎo shí quān dōu hěn kùn nan. dàn shì jiào liàn gào su wǒ men, jí biàn jìn bù hěn màn, yě bù néng qīng yì fàng qì. yí ge xué qī xià lái, wǒ bù jǐn shēn tǐ biàn hǎo le, hái hé duì yǒu péi yǎng chū le hěn hǎo de mò qì. gèng zhòng yào de shì, zài bú duàn tiǎo zhàn zì jǐ jí xiàn de guò chéng zhōng, wǒ xué huì le pīn bó. zhè zhǒng jīng shén duì wǒ de xué xí hé shēng huó dōu yǒu hěn dà de bāng zhù."]
 },
 read: {
  title: ["“运动成瘾”也需要警惕", "「運動成癮」也需要警惕"],
  paras: [
   ["随着健身热潮兴起，越来越多的人把运动当成了生活中不可缺少的一部分。然而，医生发现，一些人对运动的热爱已经发展到了“成瘾”的地步：哪怕受了伤，他们也不肯休息；一旦中断训练，就会感到焦虑、烦躁。",
    "隨著健身熱潮興起，越來越多的人把運動當成了生活中不可缺少的一部分。然而，醫生發現，一些人對運動的熱愛已經發展到了「成癮」的地步：哪怕受了傷，他們也不肯休息；一旦中斷訓練，就會感到焦慮、煩躁。",
    "suí zhe jiàn shēn rè cháo xīng qǐ, yuè lái yuè duō de rén bǎ yùn dòng dàng chéng le shēng huó zhōng bù kě quē shǎo de yí bù fen. rán ér, yī shēng fā xiàn, yì xiē rén duì yùn dòng de rè ài yǐ jīng fā zhǎn dào le “chéng yǐn” de dì bù: nǎ pà shòu le shāng, tā men yě bù kěn xiū xi; yí dàn zhōng duàn xùn liàn, jiù huì gǎn dào jiāo lǜ, fán zào."],
   ["心理学家解释说，运动时大脑会分泌一种让人感到愉快的物质，长期大量运动的人容易对这种感觉产生依赖。此外，社交媒体上的“打卡”文化也起到了推波助澜的作用。有些人为了在朋友圈展示自己的跑步距离，不顾身体状况，一连几周每天跑二十公里以上。",
    "心理學家解釋說，運動時大腦會分泌一種讓人感到愉快的物質，長期大量運動的人容易對這種感覺產生依賴。此外，社交媒體上的「打卡」文化也起到了推波助瀾的作用。有些人為了在朋友圈展示自己的跑步距離，不顧身體狀況，一連幾週每天跑二十公里以上。",
    "xīn lǐ xué jiā jiě shì shuō, yùn dòng shí dà nǎo huì fēn mì yì zhǒng ràng rén gǎn dào yú kuài de wù zhì, cháng qī dà liàng yùn dòng de rén róng yì duì zhè zhǒng gǎn jué chǎn shēng yī lài. cǐ wài, shè jiāo méi tǐ shang de “dǎ kǎ” wén huà yě qǐ dào le tuī bō zhù lán de zuò yòng. yǒu xiē rén wèi le zài péng you quān zhǎn shì zì jǐ de pǎo bù jù lí, bú gù shēn tǐ zhuàng kuàng, yì lián jǐ zhōu měi tiān pǎo èr shí gōng lǐ yǐ shàng."],
   ["过度运动的危害不容忽视。它不仅会造成关节和肌肉的损伤，还可能导致免疫力下降、睡眠质量变差。一位运动医学专家指出，健康的运动应该让人感到精力充沛，而不是疲惫不堪。",
    "過度運動的危害不容忽視。它不僅會造成關節和肌肉的損傷，還可能導致免疫力下降、睡眠質量變差。一位運動醫學專家指出，健康的運動應該讓人感到精力充沛，而不是疲憊不堪。",
    "guò dù yùn dòng de wēi hài bù róng hū shì. tā bù jǐn huì zào chéng guān jié hé jī ròu de sǔn shāng, hái kě néng dǎo zhì miǎn yì lì xià jiàng, shuì mián zhì liàng biàn chà. yí wèi yùn dòng yī xué zhuān jiā zhǐ chū, jiàn kāng de yùn dòng yīng gāi ràng rén gǎn dào jīng lì chōng pèi, ér bú shì pí bèi bù kān."],
   ["专家建议，制订运动计划时要循序渐进，每周至少安排一到两天休息。更重要的是，要倾听身体发出的信号，把运动当作享受，而不是负担。归根到底，运动的目的是让我们拥有更健康的身体和更愉快的心情。",
    "專家建議，制訂運動計劃時要循序漸進，每週至少安排一到兩天休息。更重要的是，要傾聽身體發出的信號，把運動當作享受，而不是負擔。歸根到底，運動的目的是讓我們擁有更健康的身體和更愉快的心情。",
    "zhuān jiā jiàn yì, zhì dìng yùn dòng jì huà shí yào xún xù jiàn jìn, měi zhōu zhì shǎo ān pái yī dào liǎng tiān xiū xi. gèng zhòng yào de shì, yào qīng tīng shēn tǐ fā chū de xìn hào, bǎ yùn dòng dàng zuò xiǎng shòu, ér bú shì fù dān. guī gēn dào dǐ, yùn dòng de mù dì shì ràng wǒ men yōng yǒu gèng jiàn kāng de shēn tǐ hé gèng yú kuài de xīn qíng."]
  ],
  qs: [
   { q: ["“运动成瘾”的人有什么表现？", "「運動成癮」的人有什麼表現？", "“yùn dòng chéng yǐn” de rén yǒu shén me biǎo xiàn?"], o: [["不喜欢运动", "不喜歡運動"], ["受伤也不肯休息，中断训练会焦虑", "受傷也不肯休息，中斷訓練會焦慮"], ["只在周末运动", "只在週末運動"], ["运动后马上睡觉", "運動後馬上睡覺"]], a: 1, e: "哪怕受了伤，他们也不肯休息；一旦中断训练，就会感到焦虑、烦躁." },
   { q: ["根据第二段，“打卡”文化起到了什么作用？", "根據第二段，「打卡」文化起到了什麼作用？", "gēn jù dì èr duàn, “dǎ kǎ” wén huà qǐ dào le shén me zuò yòng?"], o: [["帮助人们科学运动", "幫助人們科學運動"], ["推动了过度运动的现象", "推動了過度運動的現象"], ["减少了运动人数", "減少了運動人數"], ["提高了睡眠质量", "提高了睡眠質量"]], a: 1, e: "推波助澜 = đổ thêm dầu vào lửa, thúc đẩy hiện tượng vận động quá mức." },
   { q: ["专家认为健康的运动应该让人感到怎样？", "專家認為健康的運動應該讓人感到怎樣？", "zhuān jiā rèn wéi jiàn kāng de yùn dòng yīng gāi ràng rén gǎn dào zěn yàng?"], o: [["疲惫不堪", "疲憊不堪"], ["精力充沛", "精力充沛"], ["非常焦虑", "非常焦慮"], ["必须疼痛", "必須疼痛"]], a: 1, e: "健康的运动应该让人感到精力充沛，而不是疲惫不堪." }
  ]
 },
 write: {
  prompt: ["“比赛成绩最重要”还是“参与过程更重要”？请写一篇150～250字的短文，谈谈你对体育精神的理解。", "「比賽成績最重要」還是「參與過程更重要」？請寫一篇150～250字的短文，談談你對體育精神的理解。", "“bǐ sài chéng jì zuì zhòng yào” hái shi “cān yù guò chéng gèng zhòng yào”? qǐng xiě yì piān zì de duǎn wén, tán tan nǐ duì tǐ yù jīng shén de lǐ jiě."],
  pvi: "“Thành tích thi đấu quan trọng nhất” hay “quá trình tham gia quan trọng hơn”? Viết đoạn văn 150–250 chữ về cách hiểu tinh thần thể thao.",
  min: 150, max: 250,
  hints: [["拼搏", "拼搏"], ["毅力", "毅力"], ["极限", "極限"], ["默契", "默契"], ["刷新", "刷新"], ["竞技", "競技"]],
  structs: [["别说……连……也……", "別說……連……也……"], ["即便……也……", "即便……也……"], ["一连", "一連"]],
  check: ["Nêu rõ quan điểm ở câu đầu.", "Có dẫn chứng từ thể thao chuyên nghiệp và đời sống thường ngày.", "Dùng đúng ít nhất 2 cấu trúc ngữ pháp của bài.", "Dùng ít nhất 3 từ mới, đúng kết hợp từ.", "Có kết luận, độ dài 150–250 chữ."],
  model: ["在我看来，体育的魅力不仅在于成绩，更在于参与的过程。竞技体育当然重视结果，运动员们为了刷新纪录，常常一连几年刻苦训练，不断挑战身体的极限。然而，真正打动人心的，往往是赛场上那份永不放弃的拼搏精神。即便最终没有拿到奖牌，那些拼到最后一刻的运动员同样值得尊敬。对于普通人来说，运动更是一种生活方式。别说参加比赛，连每天坚持锻炼都需要很强的毅力。在团队运动中，队友之间建立起来的默契与信任，也是比成绩更宝贵的收获。",
          "在我看來，體育的魅力不僅在於成績，更在於參與的過程。競技體育當然重視結果，運動員們為了刷新紀錄，常常一連幾年刻苦訓練，不斷挑戰身體的極限。然而，真正打動人心的，往往是賽場上那份永不放棄的拼搏精神。即便最終沒有拿到獎牌，那些拼到最後一刻的運動員同樣值得尊敬。對於普通人來說，運動更是一種生活方式。別說參加比賽，連每天堅持鍛鍊都需要很強的毅力。在團隊運動中，隊友之間建立起來的默契與信任，也是比成績更寶貴的收穫。",
          "zài wǒ kàn lái, tǐ yù de mèi lì bù jǐn zài yú chéng jì, gèng zài yú cān yù de guò chéng. jìng jì tǐ yù dāng rán zhòng shì jié guǒ, yùn dòng yuán men wèi le shuā xīn jì lù, cháng cháng yì lián jǐ nián kè kǔ xùn liàn, bú duàn tiǎo zhàn shēn tǐ de jí xiàn. rán ér, zhēn zhèng dǎ dòng rén xīn de, wǎng wǎng shì sài chǎng shang nà fèn yǒng bú fàng qì de pīn bó jīng shén. jí biàn zuì zhōng méi yǒu ná dào jiǎng pái, nà xiē pīn dào zuì hòu yí kè de yùn dòng yuán tóng yàng zhí de zūn jìng. duì yú pǔ tōng rén lái shuō, yùn dòng gèng shì yì zhǒng shēng huó fāng shì. bié shuō cān jiā bǐ sài, lián měi tiān jiān chí duàn liàn dōu xū yào hěn qiáng de yì lì. zài tuán duì yùn dòng zhōng, duì yǒu zhī jiān jiàn lì qǐ lái de mò qì yǔ xìn rèn, yě shì bǐ chéng jì gèng bǎo guì de shōu huò."]
 },
 trans: {
  src: "Cho dù không giành được huy chương, tinh thần dốc sức đến phút cuối cùng của các vận động viên vẫn khiến người ta khâm phục.",
  model: ["即便没有获得奖牌，运动员们拼搏到最后一刻的精神仍然令人敬佩。", "即便沒有獲得獎牌，運動員們拼搏到最後一刻的精神仍然令人敬佩。", "jí biàn méi yǒu huò dé jiǎng pái, yùn dòng yuán men pīn bó dào zuì hòu yí kè de jīng shén réng rán lìng rén jìng pèi."],
  kw: [["即便", "即便"], ["拼搏", "拼搏"], ["令人敬佩", "令人敬佩"]],
  check: ["Dùng cấu trúc nhượng bộ 即便…也／仍然….", "“dốc sức” → 拼搏; “phút cuối cùng” → 最后一刻.", "“khiến người ta khâm phục” → 令人敬佩.", "Định ngữ dài (运动员们拼搏到最后一刻的精神) đặt đúng trật tự."]
 }
}
},
{
id: "l05", no: 5, level: 7, icon: "💗",
topic: ["心理情感", "心理情感", "xīn lǐ qíng gǎn"],
vi: "Tâm lý hiện đại & Điều tiết cảm xúc",
genre: ["心理专栏", "心理專欄"],
summary: "Chuyên mục tâm lý bàn về sự lo âu phổ biến ở người trẻ, tác hại của việc kìm nén cảm xúc, các cách giải tỏa – tâm sự và thái độ ôn hòa khi đối diện với cảm xúc.",
text: {
 title: ["学会与情绪和平相处", "學會與情緒和平相處", "xué huì yǔ qíng xù hé píng xiāng chǔ"],
 paras: [
  { zh: ["在快节奏的现代社会，焦虑似乎成了许多年轻人的“标配”。工作压力、人际关系和对未来的不确定，让不少人长期处于紧绷状态。有调查显示，近四成大学生表示自己经常失眠，白天也越发难以集中注意力。",
         "在快節奏的現代社會，焦慮似乎成了許多年輕人的「標配」。工作壓力、人際關係和對未來的不確定，讓不少人長期處於緊繃狀態。有調查顯示，近四成大學生表示自己經常失眠，白天也越發難以集中注意力。",
         "zài kuài jié zòu de xiàn dài shè huì, jiāo lǜ sì hū chéng le xǔ duō nián qīng rén de “biāo pèi”. gōng zuò yā lì, rén jì guān xì hé duì wèi lái de bú què dìng, ràng bù shǎo rén cháng qī chǔ yú jǐn bēng zhuàng tài. yǒu diào chá xiǎn shì, jìn sì chéng dà xué shēng biǎo shì zì jǐ jīng cháng shī mián, bái tiān yě yuè fā nán yǐ jí zhōng zhù yì lì."],
    vi: "Trong xã hội hiện đại nhịp sống nhanh, lo âu dường như đã trở thành “trang bị tiêu chuẩn” của nhiều người trẻ. Áp lực công việc, quan hệ giữa người với người và sự bất định về tương lai khiến không ít người lâu dài ở trong trạng thái căng như dây đàn. Có khảo sát cho thấy gần bốn mươi phần trăm sinh viên cho biết mình thường xuyên mất ngủ, ban ngày cũng càng lúc càng khó tập trung.",
    st: ["现象引入", "現象引入"], stvi: "Mở bài: nêu hiện tượng lo âu phổ biến, liệt kê nguyên nhân, dẫn số liệu khảo sát; 越发 diễn tả mức độ tăng dần." },
  { zh: ["心理学家指出，负面情绪本身并不可怕，可怕的是长期压抑而不加处理。有些人习惯把烦恼藏在心里，表面上若无其事，内心却越来越疲惫，严重时甚至可能发展为抑郁。还有一些人总拿自己和别人比较，久而久之便产生了自卑心理。",
         "心理學家指出，負面情緒本身並不可怕，可怕的是長期壓抑而不加處理。有些人習慣把煩惱藏在心裡，表面上若無其事，內心卻越來越疲憊，嚴重時甚至可能發展為抑鬱。還有一些人總拿自己和別人比較，久而久之便產生了自卑心理。",
         "xīn lǐ xué jiā zhǐ chū, fù miàn qíng xù běn shēn bìng bù kě pà, kě pà de shì cháng qī yā yì ér bù jiā chǔ lǐ. yǒu xiē rén xí guàn bǎ fán nǎo cáng zài xīn lǐ, biǎo miàn shang ruò wú qí shì, nèi xīn què yuè lái yuè pí bèi, yán zhòng shí shèn zhì kě néng fā zhǎn wéi yì yù. hái yǒu yì xiē rén zǒng ná zì jǐ hé bié ren bǐ jiào, jiǔ ér jiǔ zhī biàn chǎn shēng le zì bēi xīn lǐ."],
    vi: "Các nhà tâm lý học chỉ ra rằng bản thân cảm xúc tiêu cực không đáng sợ, đáng sợ là kìm nén lâu dài mà không xử lý. Có người quen giấu phiền muộn trong lòng, bề ngoài như không có chuyện gì, nhưng bên trong ngày càng mệt mỏi, nghiêm trọng còn có thể phát triển thành trầm cảm. Lại có người luôn đem mình so với người khác, lâu dần sinh ra tâm lý tự ti.",
    st: ["分析问题", "分析問題"], stvi: "Thân bài 1: đối lập 并不可怕 / 可怕的是, phân tích hai biểu hiện có hại (kìm nén → trầm cảm; so sánh → tự ti)." },
  { zh: ["那么，该如何调节情绪呢？首先，要找到合适的方式宣泄情绪，比如运动、写日记或听音乐。其次，不妨向信任的朋友或家人倾诉。很多人在把心事说出来的那一刻，不由得松了一口气。必要时，寻求专业的心理咨询也是明智的选择。",
         "那麼，該如何調節情緒呢？首先，要找到合適的方式宣洩情緒，比如運動、寫日記或聽音樂。其次，不妨向信任的朋友或家人傾訴。很多人在把心事說出來的那一刻，不由得鬆了一口氣。必要時，尋求專業的心理諮詢也是明智的選擇。",
         "nà me, gāi rú hé tiáo jié qíng xù ne? shǒu xiān, yào zhǎo dào hé shì de fāng shì xuān xiè qíng xù, bǐ rú yùn dòng, xiě rì jì huò tīng yīn yuè. qí cì, bù fáng xiàng xìn rèn de péng you huò jiā rén qīng sù. hěn duō rén zài bǎ xīn shì shuō chū lái de nà yí kè, bù yóu de sōng le yì kǒu qì. bì yào shí, xún qiú zhuān yè de xīn lǐ zī xún yě shì míng zhì de xuǎn zé."],
    vi: "Vậy nên điều tiết cảm xúc thế nào? Trước hết, cần tìm cách thích hợp để giải tỏa cảm xúc, chẳng hạn vận động, viết nhật ký hoặc nghe nhạc. Thứ hai, chẳng ngại tâm sự với bạn bè hoặc người thân mà mình tin tưởng. Nhiều người vào khoảnh khắc nói ra được tâm sự đã bất giác thở phào nhẹ nhõm. Khi cần thiết, tìm đến tư vấn tâm lý chuyên nghiệp cũng là lựa chọn sáng suốt.",
    st: ["提出方法", "提出方法"], stvi: "Thân bài 2: câu hỏi chuyển đoạn, liệt kê giải pháp theo trình tự 首先…其次…必要时; dùng 不妨 và 不由得." },
  { zh: ["当然，情绪管理并不意味着永远保持快乐。话又说回来，适度的焦虑反而能促使我们提前做好准备。真正健康的心态，是能够接纳自己的各种情绪，以平和的态度面对生活中的起伏。时间和自我理解，往往是治愈心灵最好的良药。",
         "當然，情緒管理並不意味著永遠保持快樂。話又說回來，適度的焦慮反而能促使我們提前做好準備。真正健康的心態，是能夠接納自己的各種情緒，以平和的態度面對生活中的起伏。時間和自我理解，往往是治癒心靈最好的良藥。",
         "dāng rán, qíng xù guǎn lǐ bìng bú yì wèi zhe yǒng yuǎn bǎo chí kuài lè. huà yòu shuō huí lái, shì dù de jiāo lǜ fǎn ér néng cù shǐ wǒ men tí qián zuò hǎo zhǔn bèi. zhēn zhèng jiàn kāng de xīn tài, shì néng gòu jiē nà zì jǐ de gè zhǒng qíng xù, yǐ píng hé de tài dù miàn duì shēng huó zhōng de qǐ fú. shí jiān hé zì wǒ lǐ jiě, wǎng wǎng shì zhì yù xīn líng zuì hǎo de liáng yào."],
    vi: "Tất nhiên, quản lý cảm xúc không có nghĩa là lúc nào cũng phải vui vẻ. Nói đi cũng phải nói lại, lo âu ở mức vừa phải ngược lại còn thúc đẩy chúng ta chuẩn bị trước. Tâm thế thực sự lành mạnh là có thể chấp nhận mọi cảm xúc của bản thân, dùng thái độ ôn hòa đối diện thăng trầm của cuộc sống. Thời gian và sự thấu hiểu chính mình thường là liều thuốc tốt nhất chữa lành tâm hồn.",
    st: ["辩证总结", "辯證總結"], stvi: "Kết bài: nhìn vấn đề hai mặt bằng 话又说回来, định nghĩa tâm thế lành mạnh, kết bằng ẩn dụ 良药." }
 ]
},
vocab: [
 { w: ["焦虑", "焦慮", "jiāo lǜ"], pos: "形/名", reg: "中性", vi: "lo âu, bồn chồn",
   coll: [["焦虑情绪", "焦慮情緒", "tâm trạng lo âu"], ["缓解焦虑", "緩解焦慮", "giảm bớt lo âu"], ["陷入焦虑", "陷入焦慮", "rơi vào lo âu"]],
   syn: { w: ["紧张", "緊張", "jǐn zhāng"], d: "焦虑 là lo âu kéo dài, hướng về tương lai bất định, dùng được như danh từ (焦虑症); 紧张 là căng thẳng tức thời trước sự kiện cụ thể (考试前很紧张), còn dùng cho tình hình, nguồn cung (局势紧张)." },
   ex: [["毕业季临近，不少学生陷入了求职焦虑。", "畢業季臨近，不少學生陷入了求職焦慮。", "bì yè jì lín jìn, bù shǎo xué sheng xiàn rù le qiú zhí jiāo lǜ.", "Mùa tốt nghiệp đến gần, không ít sinh viên rơi vào lo âu tìm việc."],
        ["适当运动有助于缓解焦虑情绪。", "適當運動有助於緩解焦慮情緒。", "shì dàng yùn dòng yǒu zhù yú huǎn jiě jiāo lǜ qíng xù.", "Vận động hợp lý giúp giảm bớt tâm trạng lo âu."]] },
 { w: ["压抑", "壓抑", "yā yì"], pos: "动/形", reg: "中性", vi: "kìm nén, dồn nén; ngột ngạt",
   coll: [["压抑情绪", "壓抑情緒", "kìm nén cảm xúc"], ["气氛压抑", "氣氛壓抑", "bầu không khí ngột ngạt"], ["长期压抑", "長期壓抑", "dồn nén lâu dài"]],
   syn: { w: ["克制", "克制", "kè zhì"], d: "压抑 là đè nén cảm xúc không cho bộc lộ, thường kéo theo hệ quả tiêu cực, còn chỉ không khí ngột ngạt; 克制 là chủ động dùng lý trí kiềm chế (保持克制), sắc thái tích cực hơn." },
   ex: [["长期压抑自己的真实感受，对身心健康都不利。", "長期壓抑自己的真實感受，對身心健康都不利。", "cháng qī yā yì zì jǐ de zhēn shí gǎn shòu, duì shēn xīn jiàn kāng dōu bú lì.", "Kìm nén cảm xúc thật của mình lâu dài đều bất lợi cho sức khỏe thể chất và tinh thần."],
        ["会议室里的气氛十分压抑，没有人愿意先开口。", "會議室裡的氣氛十分壓抑，沒有人願意先開口。", "huì yì shì lǐ de qì fēn shí fēn yā yì, méi yǒu rén yuàn yì xiān kāi kǒu.", "Bầu không khí trong phòng họp rất ngột ngạt, không ai muốn lên tiếng trước."]] },
 { w: ["宣泄", "宣洩", "xuān xiè"], pos: "动", reg: "书面语", vi: "giải tỏa, trút ra (cảm xúc)",
   coll: [["宣泄情绪", "宣洩情緒", "giải tỏa cảm xúc"], ["宣泄不满", "宣洩不滿", "bày tỏ bất mãn"], ["合理宣泄", "合理宣洩", "giải tỏa hợp lý"]],
   syn: { w: ["发泄", "發洩", "fā xiè"], d: "宣泄 là giải tỏa cảm xúc nói chung, sắc thái trung tính – tích cực, văn viết (合理宣泄); 发泄 là trút giận, bực bội, thường nhắm vào đối tượng khác, sắc thái tiêu cực (把气发泄在孩子身上)." },
   ex: [["写日记是一种健康的宣泄方式。", "寫日記是一種健康的宣洩方式。", "xiě rì jì shì yì zhǒng jiàn kāng de xuān xiè fāng shì.", "Viết nhật ký là một cách giải tỏa lành mạnh."],
        ["心理咨询师鼓励来访者把情绪合理地宣泄出来。", "心理諮詢師鼓勵來訪者把情緒合理地宣洩出來。", "xīn lǐ zī xún shī gǔ lì lái fǎng zhě bǎ qíng xù hé lǐ de xuān xiè chū lái.", "Chuyên viên tư vấn tâm lý khuyến khích thân chủ giải tỏa cảm xúc một cách hợp lý."]] },
 { w: ["倾诉", "傾訴", "qīng sù"], pos: "动", reg: "书面语", vi: "dốc bầu tâm sự, giãi bày",
   coll: [["倾诉心事", "傾訴心事", "giãi bày tâm sự"], ["向朋友倾诉", "向朋友傾訴", "tâm sự với bạn bè"], ["倾诉对象", "傾訴對象", "người để tâm sự"]],
   syn: { w: ["诉说", "訴說", "sù shuō"], d: "倾诉 nhấn mạnh dốc hết nỗi lòng sâu kín với người tin cậy (tình cảm mạnh); 诉说 là kể lại, trình bày (诉说经历、诉说委屈), trung tính hơn." },
   ex: [["遇到烦恼时，找个人倾诉一下会好受很多。", "遇到煩惱時，找個人傾訴一下會好受很多。", "yù dào fán nǎo shí, zhǎo ge rén qīng sù yí xià huì hǎo shòu hěn duō.", "Khi gặp phiền muộn, tìm ai đó tâm sự một chút sẽ dễ chịu hơn nhiều."],
        ["她把多年的委屈都向母亲倾诉了出来。", "她把多年的委屈都向母親傾訴了出來。", "tā bǎ duō nián de wěi qu dōu xiàng mǔ qīn qīng sù le chū lái.", "Cô ấy đã giãi bày hết nỗi tủi thân bao năm với mẹ."]] },
 { w: ["抑郁", "抑鬱", "yì yù"], pos: "形/名", reg: "书面语", vi: "u uất; trầm cảm",
   coll: [["抑郁症", "抑鬱症", "bệnh trầm cảm"], ["抑郁情绪", "抑鬱情緒", "cảm xúc u uất"], ["心情抑郁", "心情抑鬱", "tâm trạng u uất"]],
   syn: { w: ["忧郁", "憂鬱", "yōu yù"], d: "抑郁 là tâm trạng bị dồn nén, buồn bã kéo dài, cũng là thuật ngữ y học (抑郁症); 忧郁 thiên về nét buồn man mác trong tính cách, ánh mắt, mang màu sắc văn chương (忧郁的眼神)." },
   ex: [["抑郁症是一种需要专业治疗的疾病，而不是简单的心情不好。", "抑鬱症是一種需要專業治療的疾病，而不是簡單的心情不好。", "yì yù zhèng shì yì zhǒng xū yào zhuān yè zhì liáo de jí bìng, ér bú shì jiǎn dān de xīn qíng bù hǎo.", "Trầm cảm là căn bệnh cần điều trị chuyên nghiệp, chứ không đơn giản là tâm trạng không tốt."],
        ["失业以后，他一度心情抑郁，很少出门。", "失業以後，他一度心情抑鬱，很少出門。", "shī yè yǐ hòu, tā yí dù xīn qíng yì yù, hěn shǎo chū mén.", "Sau khi thất nghiệp, anh ấy có thời gian tâm trạng u uất, rất ít ra ngoài."]] },
 { w: ["平和", "平和", "píng hé"], pos: "形", reg: "中性", vi: "ôn hòa, bình thản",
   coll: [["心态平和", "心態平和", "tâm thế bình thản"], ["语气平和", "語氣平和", "giọng điệu ôn hòa"], ["性情平和", "性情平和", "tính tình ôn hòa"]],
   syn: { w: ["平静", "平靜", "píng jìng"], d: "平和 nói về tính cách, thái độ, giọng điệu ôn hòa, không gay gắt; 平静 là yên tĩnh, không xao động (mặt hồ, cuộc sống, tâm trạng nhất thời)." },
   ex: [["面对批评，他始终保持着平和的心态。", "面對批評，他始終保持著平和的心態。", "miàn duì pī píng, tā shǐ zhōng bǎo chí zhe píng hé de xīn tài.", "Trước những lời phê bình, anh ấy luôn giữ tâm thế bình thản."],
        ["老人说话语气平和，让人感到很亲切。", "老人說話語氣平和，讓人感到很親切。", "lǎo rén shuō huà yǔ qì píng hé, ràng rén gǎn dào hěn qīn qiè.", "Cụ già nói chuyện giọng ôn hòa, khiến người ta thấy rất gần gũi."]] },
 { w: ["治愈", "治癒", "zhì yù"], pos: "动", reg: "中性", vi: "chữa khỏi; chữa lành (tâm hồn)",
   coll: [["彻底治愈", "徹底治癒", "chữa khỏi hoàn toàn"], ["治愈心灵", "治癒心靈", "chữa lành tâm hồn"], ["治愈系", "治癒系", "phong cách chữa lành"]],
   syn: { w: ["治疗", "治療", "zhì liáo"], d: "治愈 nhấn mạnh kết quả đã khỏi hẳn, nghĩa bóng là chữa lành tổn thương tinh thần; 治疗 là quá trình chữa trị, chưa chắc đã khỏi (正在治疗)." },
   ex: [["经过半年的治疗，他的病终于治愈了。", "經過半年的治療，他的病終於治癒了。", "jīng guò bàn nián de zhì liáo, tā de bìng zhōng yú zhì yù le.", "Sau nửa năm điều trị, bệnh của anh ấy cuối cùng đã khỏi."],
        ["这部温暖的电影治愈了许多观众的心。", "這部溫暖的電影治癒了許多觀眾的心。", "zhè bù wēn nuǎn de diàn yǐng zhì yù le xǔ duō guān zhòng de xīn.", "Bộ phim ấm áp này đã chữa lành trái tim của nhiều khán giả."]] },
 { w: ["自卑", "自卑", "zì bēi"], pos: "形", reg: "中性", vi: "tự ti",
   coll: [["感到自卑", "感到自卑", "cảm thấy tự ti"], ["自卑心理", "自卑心理", "tâm lý tự ti"], ["克服自卑", "克服自卑", "vượt qua tự ti"]],
   syn: { w: ["自责", "自責", "zì zé"], d: "自卑 là cảm giác coi mình kém người khác, thiếu tự tin; 自责 là tự trách mình vì đã làm sai điều gì (深深自责)." },
   ex: [["他小时候因为口吃而感到自卑。", "他小時候因為口吃而感到自卑。", "tā xiǎo shí hou yīn wèi kǒu chī ér gǎn dào zì bēi.", "Hồi nhỏ cậu ấy cảm thấy tự ti vì nói lắp."],
        ["老师的鼓励帮助她逐渐克服了自卑心理。", "老師的鼓勵幫助她逐漸克服了自卑心理。", "lǎo shī de gǔ lì bāng zhù tā zhú jiàn kè fú le zì bēi xīn lǐ.", "Sự khích lệ của thầy giáo đã giúp cô ấy dần vượt qua tâm lý tự ti."]] }
],
grammar: [
 { code: "七—九 130", name: ["（不过）话又说回来，……", "（不過）話又說回來，……"], f: ["观点 A，（不过）话又说回来，+ 观点 B（补充或相反）", "觀點 A，（不過）話又說回來，+ 觀點 B（補充或相反）"],
   use: "Chuyển hướng lập luận, nhìn vấn đề từ mặt khác sau khi đã nói một chiều (“nói đi cũng phải nói lại”). Là cách nói khẩu ngữ nhưng rất hay gặp trong phỏng vấn, tạp văn; vế sau là ý bổ sung hoặc đối lập, không dùng để rút kết luận cùng chiều.",
   ex: [["这份工作工资不高，不过话又说回来，能学到很多东西。", "這份工作工資不高，不過話又說回來，能學到很多東西。", "zhè fèn gōng zuò gōng zī bù gāo, bú guò huà yòu shuō huí lái, néng xué dào hěn duō dōng xi.", "Công việc này lương không cao, nhưng nói đi cũng phải nói lại, học được rất nhiều thứ."],
        ["规则确实很繁琐，可话又说回来，没有规则就没有秩序。", "規則確實很繁瑣，可話又說回來，沒有規則就沒有秩序。", "guī zé què shí hěn fán suǒ, kě huà yòu shuō huí lái, méi yǒu guī zé jiù méi yǒu zhì xù.", "Quy tắc quả thật rườm rà, nhưng nói lại, không có quy tắc thì không có trật tự."],
        ["——他迟到了半个小时！——话又说回来，雨下得那么大，也不能全怪他。", "——他遲到了半個小時！——話又說回來，雨下得那麼大，也不能全怪他。", "—— tā chí dào le bàn ge xiǎo shí! —— huà yòu shuō huí lái, yǔ xià de nà me dà, yě bù néng quán guài tā.", "— Anh ta đến muộn nửa tiếng! — Nói đi cũng phải nói lại, mưa to như thế, cũng không thể trách hết anh ta."]] },
 { code: "七—九 011", name: ["程度副词：越发", "程度副詞：越發"], f: ["越发 + 形容词 / 心理动词（程度随时间或条件加深）", "越發 + 形容詞 / 心理動詞（程度隨時間或條件加深）"],
   use: "Biểu thị mức độ ngày càng tăng thêm so với trước (“càng thêm, càng lúc càng”), thường do một nguyên nhân hoặc theo thời gian. Văn viết hơn 更加; hay đi với 随着…、…以后.",
   ex: [["听到这个消息，同学们越发有热情了。", "聽到這個消息，同學們越發有熱情了。", "tīng dào zhè ge xiāo xi, tóng xué men yuè fā yǒu rè qíng le.", "Nghe tin này, các bạn học càng thêm hăng hái."],
        ["随着年龄的增长，他越发不喜欢出远门了。", "隨著年齡的增長，他越發不喜歡出遠門了。", "suí zhe nián líng de zēng zhǎng, tā yuè fā bù xǐ huan chū yuǎn mén le.", "Tuổi càng cao, ông ấy càng không thích đi xa."],
        ["雨停以后，山里的空气越发清新。", "雨停以後，山裡的空氣越發清新。", "yǔ tíng yǐ hòu, shān lǐ de kōng qì yuè fā qīng xīn.", "Sau khi mưa tạnh, không khí trong núi càng thêm trong lành."]] },
 { code: "七—九 025", name: ["方式副词：不由得", "方式副詞：不由得"], f: ["（某种情境）+ 主语 + 不由得 + 动词 / 形容词", "（某種情境）+ 主語 + 不由得 + 動詞 / 形容詞"],
   use: "Không kìm được, bất giác làm gì (phản ứng tự nhiên trước một tình huống). Đứng trước động từ; khác 不得不 (buộc phải làm).",
   ex: [["看到孩子们灿烂的笑脸，她不由得笑了起来。", "看到孩子們燦爛的笑臉，她不由得笑了起來。", "kàn dào hái zi men càn làn de xiào liǎn, tā bù yóu de xiào le qǐ lái.", "Nhìn thấy gương mặt rạng rỡ của bọn trẻ, cô ấy bất giác bật cười."],
        ["想起去世的外婆，他不由得流下了眼泪。", "想起去世的外婆，他不由得流下了眼淚。", "xiǎng qǐ qù shì de wài pó, tā bù yóu de liú xià le yǎn lèi.", "Nhớ đến bà ngoại đã mất, anh ấy không kìm được nước mắt."],
        ["听完他的经历，在场的人都不由得对他肃然起敬。", "聽完他的經歷，在場的人都不由得對他肅然起敬。", "tīng wán tā de jīng lì, zài chǎng de rén dōu bù yóu de duì tā sù rán qǐ jìng.", "Nghe xong trải nghiệm của anh ấy, những người có mặt đều bất giác kính phục."]] }
],
ex: {
 fill: [
  { q: ["考试前一周，他越发＿＿，晚上总是睡不着。", "考試前一週，他越發＿＿，晚上總是睡不著。", "kǎo shì qián yì zhōu, tā yuè fā, wǎn shang zǒng shì shuì bu zháo."], o: [1, 6, 4, 7], a: 1, e: "Lo lắng kéo dài trước kỳ thi, mất ngủ → 焦虑." },
  { q: ["他把所有不满都＿＿在心里，从不对人提起。", "他把所有不滿都＿＿在心裡，從不對人提起。", "tā bǎ suǒ yǒu bù mǎn dōu zài xīn lǐ, cóng bú duì rén tí qǐ."], o: [2, 3, 8, 5], a: 2, e: "Giấu kín không bộc lộ → 压抑在心里." },
  { q: ["拳击运动可以帮助人们＿＿压力。", "拳擊運動可以幫助人們＿＿壓力。", "quán jī yùn dòng kě yǐ bāng zhù rén men yā lì."], o: [3, 2, 4, 7], a: 3, e: "Giải tỏa áp lực một cách lành mạnh → 宣泄." },
  { q: ["每个人都需要一个可以＿＿心事的朋友。", "每個人都需要一個可以＿＿心事的朋友。", "měi ge rén dōu xū yào yí ge kě yǐ xīn shì de péng you."], o: [4, 3, 6, 1], a: 4, e: "倾诉心事: giãi bày tâm sự." },
  { q: ["医生诊断她患上了轻度＿＿症，建议进行心理治疗。", "醫生診斷她患上了輕度＿＿症，建議進行心理治療。", "yī shēng zhěn duàn tā huàn shàng le qīng dù zhèng, jiàn yì jìn xíng xīn lǐ zhì liáo."], o: [5, 1, 8, 2], a: 5, e: "抑郁症: bệnh trầm cảm (thuật ngữ y học)." },
  { q: ["老人性情＿＿，从来不和别人争吵。", "老人性情＿＿，從來不和別人爭吵。", "lǎo rén xìng qíng, cóng lái bù hé bié ren zhēng chǎo."], o: [6, 8, 1, 2], a: 6, e: "性情平和: tính tình ôn hòa." },
  { q: ["有人说，旅行能＿＿心灵的伤痛。", "有人說，旅行能＿＿心靈的傷痛。", "yǒu rén shuō, lǚ xíng néng xīn líng de shāng tòng."], o: [7, 3, 4, 5], a: 7, e: "Chữa lành tổn thương tinh thần → 治愈." },
  { q: ["因为家境贫困，他从小就有些＿＿，不敢在课堂上发言。", "因為家境貧困，他從小就有些＿＿，不敢在課堂上發言。", "yīn wèi jiā jìng pín kùn, tā cóng xiǎo jiù yǒu xiē, bù gǎn zài kè táng shang fā yán."], o: [8, 6, 1, 2], a: 8, e: "Thấy mình kém người khác, không dám phát biểu → 自卑." }
 ],
 mean: [
  { q: "Trạng thái lo lắng, bồn chồn kéo dài về những điều bất định.", o: [1, 2, 5, 8], a: 1, e: "焦虑: lo âu." },
  { q: "Đè nén cảm xúc, không cho bộc lộ ra ngoài.", o: [2, 3, 4, 6], a: 2, e: "压抑: kìm nén." },
  { q: ["把心中积压的情绪释放出来。", "把心中積壓的情緒釋放出來。", "bǎ xīn zhōng jī yā de qíng xù shì fàng chū lái."], o: [3, 4, 2, 7], a: 3, e: "Định nghĩa của 宣泄." },
  { q: "Dốc hết nỗi lòng với người mình tin cậy.", o: [4, 3, 6, 1], a: 4, e: "倾诉: giãi bày tâm sự." },
  { q: "Tâm trạng u uất, buồn bã kéo dài; cũng là tên một bệnh tâm lý.", o: [5, 1, 8, 6], a: 5, e: "抑郁 / 抑郁症." },
  { q: "Ôn hòa, bình thản, không gay gắt.", o: [6, 7, 2, 8], a: 6, e: "平和: ôn hòa." },
  { q: ["病被治好；比喻心灵的创伤得到抚慰。", "病被治好；比喻心靈的創傷得到撫慰。", "bìng bèi zhì hǎo; bǐ yù xīn líng de chuāng shāng dé dào fǔ wèi."], o: [7, 4, 3, 5], a: 7, e: "Định nghĩa của 治愈." },
  { q: "Cho rằng mình kém cỏi hơn người khác, thiếu tự tin.", o: [8, 5, 1, 2], a: 8, e: "自卑: tự ti." }
 ],
 syn: [
  { q: ["第一次上台演讲，他＿＿得说不出话来。", "第一次上台演講，他＿＿得說不出話來。", "dì yī cì shàng tái yǎn jiǎng, tā de shuō bu chū huà lái."], v: 1, a: "s", e: "Căng thẳng tức thời trước sự kiện cụ thể → 紧张. 焦虑 là lo âu kéo dài." },
  { q: ["面对对方的挑衅，他始终保持着＿＿，没有动手。", "面對對方的挑釁，他始終保持著＿＿，沒有動手。", "miàn duì duì fāng de tiǎo xìn, tā shǐ zhōng bǎo chí zhe, méi yǒu dòng shǒu."], v: 2, a: "s", e: "保持克制 = chủ động kiềm chế bằng lý trí; 压抑 mang nghĩa đè nén tiêu cực." },
  { q: ["他把工作中的怒气全都＿＿在家人身上。", "他把工作中的怒氣全都＿＿在家人身上。", "tā bǎ gōng zuò zhōng de nù qì quán dōu zài jiā rén shēn shang."], v: 3, a: "s", e: "Trút giận lên người khác (tiêu cực) → 发泄. 宣泄 là giải tỏa hợp lý." },
  { q: ["她深夜给好友打电话，＿＿了心中积压已久的痛苦。", "她深夜給好友打電話，＿＿了心中積壓已久的痛苦。", "tā shēn yè gěi hǎo yǒu dǎ diàn huà, le xīn zhōng jī yā yǐ jiǔ de tòng kǔ."], v: 4, a: "w", e: "Dốc hết nỗi lòng sâu kín với người tin cậy → 倾诉." },
  { q: ["医生建议患有＿＿症的病人按时服药。", "醫生建議患有＿＿症的病人按時服藥。", "yī shēng jiàn yì huàn yǒu zhèng de bìng rén àn shí fú yào."], v: 5, a: "w", e: "Thuật ngữ y học 抑郁症; 忧郁 không tạo thành tên bệnh." },
  { q: ["风停了，湖面恢复了＿＿。", "風停了，湖面恢復了＿＿。", "fēng tíng le, hú miàn huī fù le."], v: 6, a: "s", e: "Mặt hồ yên ả, không gợn sóng → 平静. 平和 dùng cho tính cách, thái độ." },
  { q: ["这首温柔的歌曲＿＿了许多失眠者的心。", "這首溫柔的歌曲＿＿了許多失眠者的心。", "zhè shǒu wēn róu de gē qǔ le xǔ duō shī mián zhě de xīn."], v: 7, a: "w", e: "Chữa lành tâm hồn (kết quả, nghĩa bóng) → 治愈. 治疗 là quá trình chữa bệnh." },
  { q: ["他总觉得自己长得不好看，因此十分＿＿。", "他總覺得自己長得不好看，因此十分＿＿。", "tā zǒng jué de zì jǐ zhǎng de bù hǎo kàn, yīn cǐ shí fēn."], v: 8, a: "w", e: "Coi mình kém người khác → 自卑. 自责 là tự trách vì lỗi lầm." }
 ],
 fix: [
  { q: ["他焦虑了明天的面试。", "他焦慮了明天的面試。", "tā jiāo lǜ le míng tiān de miàn shì."], a: ["他对明天的面试感到焦虑。", "他對明天的面試感到焦慮。", "tā duì míng tiān de miàn shì gǎn dào jiāo lǜ."], v: 1, tag: "搭配", e: "焦虑 không mang tân ngữ trực tiếp; dùng 对……感到焦虑." },
  { q: ["长期压抑会让人变得越来越开朗。", "長期壓抑會讓人變得越來越開朗。", "cháng qī yā yì huì ràng rén biàn de yuè lái yuè kāi lǎng."], a: ["长期压抑会让人变得越来越沉默。", "長期壓抑會讓人變得越來越沉默。", "cháng qī yā yì huì ràng rén biàn de yuè lái yuè chén mò."], v: 2, tag: "逻辑", e: "Kìm nén lâu dài không thể khiến người ta “cởi mở” (开朗) – mâu thuẫn logic." },
  { q: ["她宣泄了把不满。", "她宣洩了把不滿。", "tā xuān xiè le bǎ bù mǎn."], a: ["她把不满宣泄了出来。", "她把不滿宣洩了出來。", "tā bǎ bù mǎn xuān xiè le chū lái."], v: 3, tag: "语序", e: "Câu chữ 把: 主语 + 把 + 宾语 + 动词 + 其他成分." },
  { q: ["他向我倾诉他的烦恼给我听。", "他向我傾訴他的煩惱給我聽。", "tā xiàng wǒ qīng sù tā de fán nǎo gěi wǒ tīng."], a: ["他向我倾诉他的烦恼。", "他向我傾訴他的煩惱。", "tā xiàng wǒ qīng sù tā de fán nǎo."], v: 4, tag: "成分多余", e: "Đối tượng đã có 向我, thêm 给我听 là thừa." },
  { q: ["他最近很抑郁症，什么都不想做。", "他最近很抑鬱症，什麼都不想做。", "tā zuì jìn hěn yì yù zhèng, shén me dōu bù xiǎng zuò."], a: ["他最近心情很抑郁，什么都不想做。", "他最近心情很抑鬱，什麼都不想做。", "tā zuì jìn xīn qíng hěn yì yù, shén me dōu bù xiǎng zuò."], v: 5, tag: "词性", e: "抑郁症 là danh từ (tên bệnh), không đứng sau 很; dùng tính từ 抑郁." },
  { q: ["他平和地对待了大家很好。", "他平和地對待了大家很好。", "tā píng hé de duì dài le dà jiā hěn hǎo."], a: ["他对待大家很平和。", "他對待大家很平和。", "tā duì dài dà jiā hěn píng hé."], v: 6, tag: "语法", e: "Câu chồng chéo hai cấu trúc; nói gọn: 对待大家很平和." },
  { q: ["他的病正在治愈中，还需要住院一个月。", "他的病正在治癒中，還需要住院一個月。", "tā de bìng zhèng zài zhì yù zhōng, hái xū yào zhù yuàn yí ge yuè."], a: ["他的病正在治疗中，还需要住院一个月。", "他的病正在治療中，還需要住院一個月。", "tā de bìng zhèng zài zhì liáo zhōng, hái xū yào zhù yuàn yí ge yuè."], v: 7, tag: "近义词", e: "治愈 chỉ kết quả đã khỏi, không đi với 正在…中; quá trình dùng 治疗." },
  { q: ["他因为成绩不好而很自卑了自己。", "他因為成績不好而很自卑了自己。", "tā yīn wèi chéng jì bù hǎo ér hěn zì bēi le zì jǐ."], a: ["他因为成绩不好而感到很自卑。", "他因為成績不好而感到很自卑。", "tā yīn wèi chéng jì bù hǎo ér gǎn dào hěn zì bēi."], v: 8, tag: "词性", e: "自卑 là tính từ, không mang tân ngữ 自己; dùng 感到很自卑." }
 ],
 trans: [
  { d: "vz", q: "Áp lực công việc khiến nhiều người trẻ rơi vào lo âu.", a: ["工作压力让许多年轻人陷入了焦虑。", "工作壓力讓許多年輕人陷入了焦慮。", "gōng zuò yā lì ràng xǔ duō nián qīng rén xiàn rù le jiāo lǜ."], kw: [1] },
  { d: "zv", q: ["长期压抑情绪，可能会影响身体健康。", "長期壓抑情緒，可能會影響身體健康。", "cháng qī yā yì qíng xù, kě néng huì yǐng xiǎng shēn tǐ jiàn kāng."], a: "Kìm nén cảm xúc lâu dài có thể ảnh hưởng đến sức khỏe.", kw: [2], kv: ["kìm nén"] },
  { d: "vz", q: "Vận động là một cách giải tỏa cảm xúc lành mạnh.", a: ["运动是一种健康的宣泄情绪的方式。", "運動是一種健康的宣洩情緒的方式。", "yùn dòng shì yì zhǒng jiàn kāng de xuān xiè qíng xù de fāng shì."], kw: [3] },
  { d: "zv", q: ["遇到困难时，她习惯向母亲倾诉。", "遇到困難時，她習慣向母親傾訴。", "yù dào kùn nan shí, tā xí guàn xiàng mǔ qīn qīng sù."], a: "Khi gặp khó khăn, cô ấy quen tâm sự với mẹ.", kw: [4], kv: ["tâm sự"] },
  { d: "vz", q: "Trầm cảm là một căn bệnh, cần được điều trị chuyên nghiệp.", a: ["抑郁症是一种疾病，需要接受专业治疗。", "抑鬱症是一種疾病，需要接受專業治療。", "yì yù zhèng shì yì zhǒng jí bìng, xū yào jiē shòu zhuān yè zhì liáo."], kw: [5] },
  { d: "zv", q: ["无论遇到什么事，他都能保持平和的心态。", "無論遇到什麼事，他都能保持平和的心態。", "wú lùn yù dào shén me shì, tā dōu néng bǎo chí píng hé de xīn tài."], a: "Dù gặp chuyện gì, anh ấy đều giữ được tâm thế ôn hòa.", kw: [6], kv: ["ôn hòa"] },
  { d: "vz", q: "Thời gian là liều thuốc tốt nhất chữa lành nỗi đau.", a: ["时间是治愈伤痛最好的良药。", "時間是治癒傷痛最好的良藥。", "shí jiān shì zhì yù shāng tòng zuì hǎo de liáng yào."], kw: [7] },
  { d: "zv", q: ["不要总拿自己和别人比较，以免产生自卑心理。", "不要總拿自己和別人比較，以免產生自卑心理。", "bú yào zǒng ná zì jǐ hé bié ren bǐ jiào, yǐ miǎn chǎn shēng zì bēi xīn lǐ."], a: "Đừng luôn so sánh mình với người khác, kẻo nảy sinh tâm lý tự ti.", kw: [8], kv: ["tự ti"] }
 ],
 order: [
  { a: ["适当的/运动/有助于/缓解/焦虑情绪", "適當的/運動/有助於/緩解/焦慮情緒", "shì dàng de yùn dòng yǒu zhù yú huǎn jiě jiāo lǜ qíng xù"], v: 1, vi: "Vận động hợp lý giúp giảm bớt tâm trạng lo âu." },
  { a: ["会议室里的/气氛/显得/十分/压抑", "會議室裡的/氣氛/顯得/十分/壓抑", "huì yì shì lǐ de qì fēn xiǎn de shí fēn yā yì"], v: 2, vi: "Bầu không khí trong phòng họp có vẻ rất ngột ngạt." },
  { a: ["写日记/是/一种/宣泄情绪的/好方法", "寫日記/是/一種/宣洩情緒的/好方法", "xiě rì jì shì yì zhǒng xuān xiè qíng xù de hǎo fāng fǎ"], v: 3, vi: "Viết nhật ký là một cách tốt để giải tỏa cảm xúc." },
  { a: ["她/把心事/都/向好友/倾诉了出来", "她/把心事/都/向好友/傾訴了出來", "tā bǎ xīn shì dōu xiàng hǎo yǒu qīng sù le chū lái"], v: 4, vi: "Cô ấy đã giãi bày hết tâm sự với bạn thân." },
  { a: ["抑郁症/需要/及时/接受/专业治疗", "抑鬱症/需要/及時/接受/專業治療", "yì yù zhèng xū yào jí shí jiē shòu zhuān yè zhì liáo"], v: 5, vi: "Trầm cảm cần được điều trị chuyên nghiệp kịp thời." },
  { a: ["他/始终/以/平和的心态/面对挫折", "他/始終/以/平和的心態/面對挫折", "tā shǐ zhōng yǐ píng hé de xīn tài miàn duì cuò zhé"], v: 6, vi: "Anh ấy luôn đối diện thất bại với tâm thế bình thản." },
  { a: ["这部/温暖的/电影/治愈了/很多人", "這部/溫暖的/電影/治癒了/很多人", "zhè bù wēn nuǎn de diàn yǐng zhì yù le hěn duō rén"], v: 7, vi: "Bộ phim ấm áp này đã chữa lành rất nhiều người." },
  { a: ["老师的/鼓励/帮助他/克服了/自卑心理", "老師的/鼓勵/幫助他/克服了/自卑心理", "lǎo shī de gǔ lì bāng zhù tā kè fú le zì bēi xīn lǐ"], v: 8, vi: "Sự khích lệ của thầy giáo đã giúp cậu ấy vượt qua tâm lý tự ti." }
 ]
},
test: {
 listen: {
  lec: { title: "Tin tức: Công bố khảo sát sức khỏe tâm lý sinh viên",
   zh: ["据报道，一项针对全国一万名大学生的心理健康调查结果近日公布。调查显示，约三成的受访者存在不同程度的焦虑情绪，主要原因包括学业压力、就业竞争和人际关系。值得注意的是，超过一半的学生表示，遇到心理问题时不知道该向谁倾诉。专家建议，高校应加强心理健康教育，为学生提供更加便捷的心理咨询服务。",
        "據報道，一項針對全國一萬名大學生的心理健康調查結果近日公布。調查顯示，約三成的受訪者存在不同程度的焦慮情緒，主要原因包括學業壓力、就業競爭和人際關係。值得注意的是，超過一半的學生表示，遇到心理問題時不知道該向誰傾訴。專家建議，高校應加強心理健康教育，為學生提供更加便捷的心理諮詢服務。",
        "jù bào dào, yí xiàng zhēn duì quán guó yí wàn míng dà xué shēng de xīn lǐ jiàn kāng diào chá jié guǒ jìn rì gōng bù. diào chá xiǎn shì, yuē sān chéng de shòu fǎng zhě cún zài bù tóng chéng dù de jiāo lǜ qíng xù, zhǔ yào yuán yīn bāo kuò xué yè yā lì, jiù yè jìng zhēng hé rén jì guān xì. zhí de zhù yì de shì, chāo guò yí bàn de xué sheng biǎo shì, yù dào xīn lǐ wèn tí shí bù zhī dào gāi xiàng shéi qīng sù. zhuān jiā jiàn yì, gāo xiào yīng jiā qiáng xīn lǐ jiàn kāng jiào yù, wèi xué sheng tí gōng gèng jiā biàn jié de xīn lǐ zī xún fú wù."] },
  dlg: { title: ["心理咨询：论文压力让我睡不着", "心理諮詢：論文壓力讓我睡不著"], lines: [
   ["female", "陈老师，最近我总是睡不好，一想到论文就心慌，这是不是焦虑症？", "陳老師，最近我總是睡不好，一想到論文就心慌，這是不是焦慮症？", "chén lǎo shī, zuì jìn wǒ zǒng shì shuì bu hǎo, yì xiǎng dào lùn wén jiù xīn huāng, zhè shì bu shì jiāo lǜ zhèng?"],
   ["male", "先别急着给自己下结论。压力大的时候出现这些反应很正常。这种情况持续多久了？", "先別急著給自己下結論。壓力大的時候出現這些反應很正常。這種情況持續多久了？", "xiān bié jí zhe gěi zì jǐ xià jié lùn. yā lì dà de shí hou chū xiàn zhè xiē fǎn yìng hěn zhèng cháng. zhè zhǒng qíng kuàng chí xù duō jiǔ le?"],
   ["female", "大概一个月了，而且越来越严重，有时候上课都没办法集中注意力。", "大概一個月了，而且越來越嚴重，有時候上課都沒辦法集中注意力。", "dà gài yí ge yuè le, ér qiě yuè lái yuè yán zhòng, yǒu shí hou shàng kè dōu méi bàn fǎ jí zhōng zhù yì lì."],
   ["male", "那确实需要重视。你平时会把烦恼说给别人听吗？", "那確實需要重視。你平時會把煩惱說給別人聽嗎？", "nà què shí xū yào zhòng shì. nǐ píng shí huì bǎ fán nǎo shuō gěi bié ren tīng ma?"],
   ["female", "很少。我怕别人觉得我太脆弱，所以一直压抑着。", "很少。我怕別人覺得我太脆弱，所以一直壓抑著。", "hěn shǎo. wǒ pà bié ren jué de wǒ tài cuì ruò, suǒ yǐ yì zhí yā yì zhe."],
   ["male", "长期压抑反而会让情绪越积越多。找信任的人倾诉，并不代表你软弱。", "長期壓抑反而會讓情緒越積越多。找信任的人傾訴，並不代表你軟弱。", "cháng qī yā yì fǎn ér huì ràng qíng xù yuè jī yuè duō. zhǎo xìn rèn de rén qīng sù, bìng bú dài biǎo nǐ ruǎn ruò."],
   ["female", "除了倾诉，还有别的办法吗？", "除了傾訴，還有別的辦法嗎？", "chú le qīng sù, hái yǒu bié de bàn fǎ ma?"],
   ["male", "可以把论文任务分成小目标，每完成一个就奖励自己。另外，每天运动半小时，也能有效缓解焦虑。如果两周后还没有好转，记得再来找我。", "可以把論文任務分成小目標，每完成一個就獎勵自己。另外，每天運動半小時，也能有效緩解焦慮。如果兩週後還沒有好轉，記得再來找我。", "kě yǐ bǎ lùn wén rèn wu fēn chéng xiǎo mù biāo, měi wán chéng yí ge jiù jiǎng lì zì jǐ. lìng wài, měi tiān yùn dòng bàn xiǎo shí, yě néng yǒu xiào huǎn jiě jiāo lǜ. rú guǒ liǎng zhōu hòu hái méi yǒu hǎo zhuǎn, jì de zài lái zhǎo wǒ."]
  ] },
  qs: [
   { q: ["根据调查，大学生焦虑的主要原因不包括哪一项？", "根據調查，大學生焦慮的主要原因不包括哪一項？", "gēn jù diào chá, dà xué shēng jiāo lǜ de zhǔ yào yuán yīn bù bāo kuò nǎ yí xiàng?"], o: [["学业压力", "學業壓力"], ["就业竞争", "就業競爭"], ["人际关系", "人際關係"], ["家庭经济困难", "家庭經濟困難"]], a: 3, e: "Bản tin chỉ nêu 学业压力、就业竞争和人际关系; không có khó khăn kinh tế gia đình." },
   { q: ["调查中值得注意的问题是什么？", "調查中值得注意的問題是什麼？", "diào chá zhōng zhí de zhù yì de wèn tí shì shén me?"], o: [["大学生不愿意运动", "大學生不願意運動"], ["超过一半的学生不知道该向谁倾诉", "超過一半的學生不知道該向誰傾訴"], ["学校心理老师太多", "學校心理老師太多"], ["大学生都很快乐", "大學生都很快樂"]], a: 1, e: "值得注意的是，超过一半的学生表示…不知道该向谁倾诉." },
   { q: ["女生为什么很少把烦恼告诉别人？", "女生為什麼很少把煩惱告訴別人？", "nǚ shēng wèi shén me hěn shǎo bǎ fán nǎo gào su bié ren?"], o: [["没有朋友", "沒有朋友"], ["怕别人觉得她太脆弱", "怕別人覺得她太脆弱"], ["觉得问题不严重", "覺得問題不嚴重"], ["老师不让说", "老師不讓說"]], a: 1, e: "我怕别人觉得我太脆弱，所以一直压抑着." },
   { q: ["老师给女生的建议不包括：", "老師給女生的建議不包括：", "lǎo shī gěi nǚ shēng de jiàn yì bù bāo kuò:"], o: [["向信任的人倾诉", "向信任的人傾訴"], ["把任务分成小目标", "把任務分成小目標"], ["每天运动半小时", "每天運動半小時"], ["马上休学回家", "馬上休學回家"]], a: 3, e: "Thầy khuyên tâm sự, chia nhỏ mục tiêu, vận động mỗi ngày; không khuyên nghỉ học." }
  ]
 },
 speak: {
  read: 3,
  tips: "话又说回来 dừng ngắn sau cụm này rồi đọc tiếp; nhấn 反而; câu “真正健康的心态，是…” đọc chậm, rõ; kết bằng giọng ấm ở 良药.",
  prompt: ["当你感到压力很大时，通常会怎样调节自己的情绪？请具体谈谈。", "當你感到壓力很大時，通常會怎樣調節自己的情緒？請具體談談。", "dāng nǐ gǎn dào yā lì hěn dà shí, tōng cháng huì zěn yàng tiáo jié zì jǐ de qíng xù? qǐng jù tǐ tán tan."],
  pvi: "Khi cảm thấy áp lực lớn, bạn thường điều tiết cảm xúc thế nào? Hãy nói cụ thể (1–2 phút).",
  outline: ["Mở đầu: nêu tình huống áp lực cụ thể (thi cử, công việc).", "Biểu hiện cảm xúc: 越发焦虑、睡不着…", "Cách giải tỏa: vận động / tâm sự (宣泄、倾诉、不由得).", "Nhìn hai mặt bằng 话又说回来; kết luận với 平和的心态."],
  kw: [["焦虑", "焦慮"], ["压抑", "壓抑"], ["宣泄", "宣洩"], ["倾诉", "傾訴"], ["平和", "平和"], ["不由得", "不由得"], ["话又说回来", "話又說回來"], ["情绪", "情緒"]],
  model: ["当我感到压力很大时，我一般会先找到合适的方式宣泄情绪。比如去年准备考研的时候，我越发焦虑，常常整夜睡不着。后来我开始每天傍晚去跑步，跑完以后，心里不由得轻松了很多。除了运动，我还会给最好的朋友打电话，向她倾诉自己的烦恼。我发现，把情绪长期压抑在心里，只会让问题越来越严重。话又说回来，适度的压力也能让我们更加努力。关键是要学会用平和的心态面对它。",
          "當我感到壓力很大時，我一般會先找到合適的方式宣洩情緒。比如去年準備考研的時候，我越發焦慮，常常整夜睡不著。後來我開始每天傍晚去跑步，跑完以後，心裡不由得輕鬆了很多。除了運動，我還會給最好的朋友打電話，向她傾訴自己的煩惱。我發現，把情緒長期壓抑在心裡，只會讓問題越來越嚴重。話又說回來，適度的壓力也能讓我們更加努力。關鍵是要學會用平和的心態面對它。",
          "dāng wǒ gǎn dào yā lì hěn dà shí, wǒ yì bān huì xiān zhǎo dào hé shì de fāng shì xuān xiè qíng xù. bǐ rú qù nián zhǔn bèi kǎo yán de shí hou, wǒ yuè fā jiāo lǜ, cháng cháng zhěng yè shuì bu zháo. hòu lái wǒ kāi shǐ měi tiān bàng wǎn qù pǎo bù, pǎo wán yǐ hòu, xīn lǐ bù yóu de qīng sōng le hěn duō. chú le yùn dòng, wǒ hái huì gěi zuì hǎo de péng you dǎ diàn huà, xiàng tā qīng sù zì jǐ de fán nǎo. wǒ fā xiàn, bǎ qíng xù cháng qī yā yì zài xīn lǐ, zhǐ huì ràng wèn tí yuè lái yuè yán zhòng. huà yòu shuō huí lái, shì dù de yā lì yě néng ràng wǒ men gèng jiā nǔ lì. guān jiàn shì yào xué huì yòng píng hé de xīn tài miàn duì tā."]
 },
 read: {
  title: ["“治愈系”为何受欢迎", "「治癒系」為何受歡迎"],
  paras: [
   ["近年来，“治愈系”一词频繁出现在各类文化产品中：治愈系电影、治愈系音乐、治愈系插画，甚至还有治愈系美食。这些作品通常节奏缓慢、色彩柔和，讲述的多是平凡生活中的温暖瞬间。",
    "近年來，「治癒系」一詞頻繁出現在各類文化產品中：治癒系電影、治癒系音樂、治癒系插畫，甚至還有治癒系美食。這些作品通常節奏緩慢、色彩柔和，講述的多是平凡生活中的溫暖瞬間。",
    "jìn nián lái, “zhì yù xì” yì cí pín fán chū xiàn zài gè lèi wén huà chǎn pǐn zhōng: zhì yù xì diàn yǐng, zhì yù xì yīn yuè, zhì yù xì chā huà, shèn zhì hái yǒu zhì yù xì měi shí. zhè xiē zuò pǐn tōng cháng jié zòu huǎn màn, sè cǎi róu hé, jiǎng shù de duō shì píng fán shēng huó zhōng de wēn nuǎn shùn jiān."],
   ["社会学家认为，“治愈系”的流行反映了当代人普遍的心理需求。在高强度的工作和激烈的竞争中，许多人长期处于紧张、焦虑的状态，却又缺少倾诉和宣泄的渠道。治愈系作品不讲大道理，不制造冲突，恰好为人们提供了一个暂时逃离现实、放松身心的空间。",
    "社會學家認為，「治癒系」的流行反映了當代人普遍的心理需求。在高強度的工作和激烈的競爭中，許多人長期處於緊張、焦慮的狀態，卻又缺少傾訴和宣洩的渠道。治癒系作品不講大道理，不製造衝突，恰好為人們提供了一個暫時逃離現實、放鬆身心的空間。",
    "shè huì xué jiā rèn wéi, “zhì yù xì” de liú xíng fǎn yìng le dāng dài rén pǔ biàn de xīn lǐ xū qiú. zài gāo qiáng dù de gōng zuò hé jī liè de jìng zhēng zhōng, xǔ duō rén cháng qī chǔ yú jǐn zhāng, jiāo lǜ de zhuàng tài, què yòu quē shǎo qīng sù hé xuān xiè de qú dào. zhì yù xì zuò pǐn bù jiǎng dà dào li, bú zhì zào chōng tū, qià hǎo wèi rén men tí gōng le yí ge zàn shí táo lí xiàn shí, fàng sōng shēn xīn de kōng jiān."],
   ["不过，也有心理学者提醒，治愈系作品带来的安慰往往是短暂的。如果只是一味地逃避，而不去面对真正的压力来源，问题并不会自动消失。对于长期情绪低落、甚至出现抑郁倾向的人来说，及时寻求专业帮助才是更负责任的选择。",
    "不過，也有心理學者提醒，治癒系作品帶來的安慰往往是短暫的。如果只是一味地逃避，而不去面對真正的壓力來源，問題並不會自動消失。對於長期情緒低落、甚至出現抑鬱傾向的人來說，及時尋求專業幫助才是更負責任的選擇。",
    "bú guò, yě yǒu xīn lǐ xué zhě tí xǐng, zhì yù xì zuò pǐn dài lái de ān wèi wǎng wǎng shì duǎn zàn de. rú guǒ zhǐ shì yí wèi de táo bì, ér bú qù miàn duì zhēn zhèng de yā lì lái yuán, wèn tí bìng bú huì zì dòng xiāo shī. duì yú cháng qī qíng xù dī luò, shèn zhì chū xiàn yì yù qīng xiàng de rén lái shuō, jí shí xún qiú zhuān yè bāng zhù cái shì gèng fù zé rèn de xuǎn zé."],
   ["由此看来，“治愈系”更像是一杯温水，它能暂时温暖人心，却无法代替真正的治疗。学会正视自己的情绪，在生活中建立稳定的支持系统，才是走出困境的根本之道。",
    "由此看來，「治癒系」更像是一杯溫水，它能暫時溫暖人心，卻無法代替真正的治療。學會正視自己的情緒，在生活中建立穩定的支持系統，才是走出困境的根本之道。",
    "yóu cǐ kàn lái, “zhì yù xì” gèng xiàng shì yì bēi wēn shuǐ, tā néng zàn shí wēn nuǎn rén xīn, què wú fǎ dài tì zhēn zhèng de zhì liáo. xué huì zhèng shì zì jǐ de qíng xù, zài shēng huó zhōng jiàn lì wěn dìng de zhī chí xì tǒng, cái shì zǒu chū kùn jìng de gēn běn zhī dào."]
  ],
  qs: [
   { q: ["“治愈系”作品通常有什么特点？", "「治癒系」作品通常有什麼特點？", "“zhì yù xì” zuò pǐn tōng cháng yǒu shén me tè diǎn?"], o: [["节奏快、冲突多", "節奏快、衝突多"], ["节奏缓慢、色彩柔和、讲述温暖瞬间", "節奏緩慢、色彩柔和、講述溫暖瞬間"], ["讲很多大道理", "講很多大道理"], ["只有电影这一种形式", "只有電影這一種形式"]], a: 1, e: "节奏缓慢、色彩柔和，讲述的多是平凡生活中的温暖瞬间." },
   { q: ["社会学家认为“治愈系”流行的原因是什么？", "社會學家認為「治癒系」流行的原因是什麼？", "shè huì xué jiā rèn wéi “zhì yù xì” liú xíng de yuán yīn shì shén me?"], o: [["人们越来越有钱", "人們越來越有錢"], ["满足了当代人放松身心的心理需求", "滿足了當代人放鬆身心的心理需求"], ["作品价格便宜", "作品價格便宜"], ["政府大力推广", "政府大力推廣"]], a: 1, e: "反映了当代人普遍的心理需求…提供了一个暂时逃离现实、放松身心的空间." },
   { q: ["作者把“治愈系”比作“一杯温水”，想说明什么？", "作者把「治癒系」比作「一杯溫水」，想說明什麼？", "zuò zhě bǎ “zhì yù xì” bǐ zuò “yì bēi wēn shuǐ”, xiǎng shuō míng shén me?"], o: [["它完全没有作用", "它完全沒有作用"], ["它能暂时安慰人心，但不能代替真正的治疗", "它能暫時安慰人心，但不能代替真正的治療"], ["它比治疗更有效", "它比治療更有效"], ["应该多喝水", "應該多喝水"]], a: 1, e: "它能暂时温暖人心，却无法代替真正的治疗." }
  ]
 },
 write: {
  prompt: ["有人说“负面情绪应该尽量藏起来”，也有人主张“情绪需要表达”。请写一篇150～250字的短文，谈谈你的看法。", "有人說「負面情緒應該盡量藏起來」，也有人主張「情緒需要表達」。請寫一篇150～250字的短文，談談你的看法。", "yǒu rén shuō “fù miàn qíng xù yīng gāi jǐn liàng cáng qǐ lái”, yě yǒu rén zhǔ zhāng “qíng xù xū yào biǎo dá”. qǐng xiě yì piān zì de duǎn wén, tán tan nǐ de kàn fǎ."],
  pvi: "Có người nói “cảm xúc tiêu cực nên giấu đi càng nhiều càng tốt”, cũng có người chủ trương “cảm xúc cần được bày tỏ”. Viết đoạn văn 150–250 chữ nêu quan điểm.",
  min: 150, max: 250,
  hints: [["焦虑", "焦慮"], ["压抑", "壓抑"], ["宣泄", "宣洩"], ["倾诉", "傾訴"], ["平和", "平和"], ["治愈", "治癒"]],
  structs: [["话又说回来", "話又說回來"], ["越发", "越發"], ["不由得", "不由得"]],
  check: ["Nêu rõ quan điểm ở câu đầu.", "Phân tích tác hại của việc kìm nén và lợi ích của việc bày tỏ.", "Dùng đúng ít nhất 2 cấu trúc ngữ pháp của bài.", "Dùng ít nhất 3 từ mới, đúng kết hợp từ.", "Có kết luận biện chứng, độ dài 150–250 chữ."],
  model: ["我认为负面情绪不应该一味隐藏，而是需要以合适的方式表达出来。很多人担心表达情绪会被看作软弱，于是把焦虑和委屈长期压抑在心里。可是，情绪越积越多，人往往会越发疲惫，严重时甚至会影响身体健康。相反，向信任的朋友倾诉，或者通过运动、写作来宣泄情绪，常常能让人不由得松一口气。话又说回来，表达情绪也要注意场合和分寸，不能把怒气发泄在无辜的人身上。只有学会接纳情绪，以平和的心态面对生活，我们才能慢慢治愈自己。",
          "我認為負面情緒不應該一味隱藏，而是需要以合適的方式表達出來。很多人擔心表達情緒會被看作軟弱，於是把焦慮和委屈長期壓抑在心裡。可是，情緒越積越多，人往往會越發疲憊，嚴重時甚至會影響身體健康。相反，向信任的朋友傾訴，或者通過運動、寫作來宣洩情緒，常常能讓人不由得鬆一口氣。話又說回來，表達情緒也要注意場合和分寸，不能把怒氣發洩在無辜的人身上。只有學會接納情緒，以平和的心態面對生活，我們才能慢慢治癒自己。",
          "wǒ rèn wéi fù miàn qíng xù bù yīng gāi yí wèi yǐn cáng, ér shì xū yào yǐ hé shì de fāng shì biǎo dá chū lái. hěn duō rén dān xīn biǎo dá qíng xù huì bèi kàn zuò ruǎn ruò, yú shì bǎ jiāo lǜ hé wěi qu cháng qī yā yì zài xīn lǐ. kě shì, qíng xù yuè jī yuè duō, rén wǎng wǎng huì yuè fā pí bèi, yán zhòng shí shèn zhì huì yǐng xiǎng shēn tǐ jiàn kāng. xiāng fǎn, xiàng xìn rèn de péng you qīng sù, huò zhě tōng guò yùn dòng, xiě zuò lái xuān xiè qíng xù, cháng cháng néng ràng rén bù yóu de sōng yì kǒu qì. huà yòu shuō huí lái, biǎo dá qíng xù yě yào zhù yì chǎng hé hé fēn cùn, bù néng bǎ nù qì fā xiè zài wú gū de rén shēn shang. zhǐ yǒu xué huì jiē nà qíng xù, yǐ píng hé de xīn tài miàn duì shēng huó, wǒ men cái néng màn màn zhì yù zì jǐ."]
 },
 trans: {
  src: "Kìm nén cảm xúc trong thời gian dài sẽ khiến con người ngày càng mệt mỏi. Tâm sự với người mình tin tưởng là một cách giải tỏa lành mạnh.",
  model: ["长期压抑情绪会让人越发疲惫。向信任的人倾诉，是一种健康的宣泄方式。", "長期壓抑情緒會讓人越發疲憊。向信任的人傾訴，是一種健康的宣洩方式。", "cháng qī yā yì qíng xù huì ràng rén yuè fā pí bèi. xiàng xìn rèn de rén qīng sù, shì yì zhǒng jiàn kāng de xuān xiè fāng shì."],
  kw: [["压抑", "壓抑"], ["越发", "越發"], ["倾诉", "傾訴"], ["宣泄", "宣洩"]],
  check: ["Dịch đủ 2 câu, không bỏ ý.", "“kìm nén” → 压抑; “ngày càng” → 越发 / 越来越.", "“tâm sự” → 倾诉; “giải tỏa” → 宣泄.", "Cấu trúc 是一种……的方式 tự nhiên, văn viết."]
 }
}
},
{
id: "l06", no: 6, level: 7, icon: "📚",
topic: ["专业课程", "專業課程", "zhuān yè kè chéng"],
vi: "Phương pháp học tập & Môn học chuyên ngành",
genre: ["学习指南", "學習指南"],
summary: "Bài hướng dẫn học tập cho nghiên cứu sinh: thay đổi phương thức học, cách đọc tài liệu học thuật, học từng bước – học một biết mười và vai trò của giáo sư hướng dẫn.",
text: {
 title: ["研究生如何高效学习专业课程", "研究生如何高效學習專業課程", "yán jiū shēng rú hé gāo xiào xué xí zhuān yè kè chéng"],
 paras: [
  { zh: ["从本科进入研究生阶段，许多同学会发现，学习方式发生了根本的变化。过去“老师讲、学生记”的模式不再适用，取而代之的是大量的自主阅读和独立研究。能否尽快适应这种转变，在很大程度上决定了一个人能否在专业领域深入钻研。",
         "從本科進入研究生階段，許多同學會發現，學習方式發生了根本的變化。過去「老師講、學生記」的模式不再適用，取而代之的是大量的自主閱讀和獨立研究。能否盡快適應這種轉變，在很大程度上決定了一個人能否在專業領域深入鑽研。",
         "cóng běn kē jìn rù yán jiū shēng jiē duàn, xǔ duō tóng xué huì fā xiàn, xué xí fāng shì fā shēng le gēn běn de biàn huà. guò qù “lǎo shī jiǎng, xué sheng jì” de mó shì bú zài shì yòng, qǔ ér dài zhī de shì dà liàng de zì zhǔ yuè dú hé dú lì yán jiū. néng fǒu jǐn kuài shì yìng zhè zhǒng zhuǎn biàn, zài hěn dà chéng dù shang jué dìng le yí ge rén néng fǒu zài zhuān yè lǐng yù shēn rù zuān yán."],
    vi: "Từ đại học bước lên bậc nghiên cứu sinh, nhiều bạn sẽ nhận ra phương thức học tập đã thay đổi tận gốc. Mô hình “thầy giảng, trò chép” trước đây không còn phù hợp, thay vào đó là lượng lớn việc tự đọc và nghiên cứu độc lập. Có thích ứng được nhanh chóng với sự chuyển đổi này hay không, ở mức độ lớn quyết định việc một người có thể đi sâu nghiên cứu trong lĩnh vực chuyên môn hay không.",
    st: ["提出问题", "提出問題"], stvi: "Mở bài: nêu sự thay đổi phương thức học ở bậc sau đại học, đối chiếu “trước đây – nay” (取而代之), đặt vấn đề bằng 能否…决定…能否…" },
  { zh: ["首先，要学会阅读学术文献。面对一个新课题，不妨先读几篇高质量的综述文章，了解该领域的研究现状，进而选择有代表性的原始论文精读。读完后，应及时归纳文章的核心观点和研究方法，并写下自己的疑问。",
         "首先，要學會閱讀學術文獻。面對一個新課題，不妨先讀幾篇高質量的綜述文章，了解該領域的研究現狀，進而選擇有代表性的原始論文精讀。讀完後，應及時歸納文章的核心觀點和研究方法，並寫下自己的疑問。",
         "shǒu xiān, yào xué huì yuè dú xué shù wén xiàn. miàn duì yí ge xīn kè tí, bù fáng xiān dú jǐ piān gāo zhì liàng de zōng shù wén zhāng, liǎo jiě gāi lǐng yù de yán jiū xiàn zhuàng, jìn ér xuǎn zé yǒu dài biǎo xìng de yuán shǐ lùn wén jīng dú. dú wán hòu, yīng jí shí guī nà wén zhāng de hé xīn guān diǎn hé yán jiū fāng fǎ, bìng xiě xià zì jǐ de yí wèn."],
    vi: "Trước hết, phải học cách đọc tài liệu học thuật. Đứng trước một đề tài mới, chẳng ngại đọc trước vài bài tổng quan chất lượng cao để nắm hiện trạng nghiên cứu của lĩnh vực, từ đó chọn các bài báo gốc tiêu biểu để đọc kỹ. Đọc xong, nên kịp thời khái quát quan điểm cốt lõi và phương pháp nghiên cứu của bài, đồng thời ghi lại thắc mắc của mình.",
    st: ["方法一：读文献", "方法一：讀文獻"], stvi: "Thân bài 1: phương pháp thứ nhất, trình tự 先…进而… (từ tổng quan đến bài gốc), sau đó 归纳." },
  { zh: ["其次，学习要循序渐进，切忌急于求成。专业知识往往环环相扣，基础不牢，后面的内容就很难理解。况且，真正的学习不是死记硬背，而是要能举一反三，把学到的方法运用到新的问题上。只有这样日积月累，知识才能真正变成自己的。",
         "其次，學習要循序漸進，切忌急於求成。專業知識往往環環相扣，基礎不牢，後面的內容就很難理解。況且，真正的學習不是死記硬背，而是要能舉一反三，把學到的方法運用到新的問題上。只有這樣日積月累，知識才能真正變成自己的。",
         "qí cì, xué xí yào xún xù jiàn jìn, qiè jì jí yú qiú chéng. zhuān yè zhī shi wǎng wǎng huán huán xiāng kòu, jī chǔ bù láo, hòu miàn de nèi róng jiù hěn nán lǐ jiě. kuàng qiě, zhēn zhèng de xué xí bú shì sǐ jì yìng bèi, ér shì yào néng jǔ yī fǎn sān, bǎ xué dào de fāng fǎ yùn yòng dào xīn de wèn tí shang. zhǐ yǒu zhè yàng rì jī yuè lěi, zhī shi cái néng zhēn zhèng biàn chéng zì jǐ de."],
    vi: "Thứ hai, học phải đi từng bước, tối kỵ nóng vội. Kiến thức chuyên ngành thường móc xích với nhau, nền tảng không vững thì nội dung phía sau rất khó hiểu. Hơn nữa, việc học thực sự không phải là học vẹt, mà phải biết học một biết mười, vận dụng phương pháp đã học vào những vấn đề mới. Chỉ có tích lũy ngày qua tháng lại như vậy, kiến thức mới thực sự trở thành của mình.",
    st: ["方法二：打基础", "方法二：打基礎"], stvi: "Thân bài 2: phương pháp thứ hai, lý giải bằng quan hệ nhân quả (基础不牢…就…), bổ sung lý do bằng 况且 và đối lập 不是…而是…" },
  { zh: ["此外，与导师保持良好的沟通也十分重要。定期汇报进展、主动请教问题，既能及时纠正研究方向，也能培养严谨的学术态度。综上所述，专注的阅读、扎实的积累和有效的交流，是研究生学好专业课程的三把钥匙，缺一不可。",
         "此外，與導師保持良好的溝通也十分重要。定期匯報進展、主動請教問題，既能及時糾正研究方向，也能培養嚴謹的學術態度。綜上所述，專注的閱讀、紮實的積累和有效的交流，是研究生學好專業課程的三把鑰匙，缺一不可。",
         "cǐ wài, yǔ dǎo shī bǎo chí liáng hǎo de gōu tōng yě shí fēn zhòng yào. dìng qī huì bào jìn zhǎn, zhǔ dòng qǐng jiào wèn tí, jì néng jí shí jiū zhèng yán jiū fāng xiàng, yě néng péi yǎng yán jǐn de xué shù tài dù. zōng shàng suǒ shù, zhuān zhù de yuè dú, zhā shi de jī lěi hé yǒu xiào de jiāo liú, shì yán jiū shēng xué hǎo zhuān yè kè chéng de sān bǎ yào shi, quē yī bù kě."],
    vi: "Ngoài ra, giữ liên lạc tốt với giáo sư hướng dẫn cũng vô cùng quan trọng. Định kỳ báo cáo tiến độ, chủ động hỏi han vấn đề vừa giúp kịp thời điều chỉnh hướng nghiên cứu, vừa bồi dưỡng thái độ học thuật cẩn trọng. Tóm lại, đọc chuyên chú, tích lũy vững chắc và trao đổi hiệu quả là ba chiếc chìa khóa để nghiên cứu sinh học tốt môn chuyên ngành, thiếu một cũng không được.",
    st: ["方法三与总结", "方法三與總結"], stvi: "Kết bài: phương pháp thứ ba (此外), sau đó tổng kết bằng 综上所述 và ẩn dụ “ba chiếc chìa khóa”." }
 ]
},
vocab: [
 { w: ["钻研", "鑽研", "zuān yán"], pos: "动", reg: "书面语", vi: "nghiền ngẫm, đi sâu nghiên cứu",
   coll: [["刻苦钻研", "刻苦鑽研", "miệt mài nghiên cứu"], ["钻研业务", "鑽研業務", "trau dồi nghiệp vụ"], ["潜心钻研", "潛心鑽研", "chuyên tâm nghiên cứu"]],
   syn: { w: ["研究", "研究", "yán jiū"], d: "钻研 nhấn mạnh sự đi sâu, nghiền ngẫm, chuyên tâm (thái độ cá nhân); 研究 là nghiên cứu nói chung, có thể là hoạt động có hệ thống (研究机构), còn có nghĩa “bàn bạc xem xét” (研究一下)." },
   ex: [["他多年来潜心钻研古代汉语语法。", "他多年來潛心鑽研古代漢語語法。", "tā duō nián lái qián xīn zuān yán gǔ dài hàn yǔ yǔ fǎ.", "Nhiều năm nay ông chuyên tâm nghiên cứu ngữ pháp tiếng Hán cổ."],
        ["年轻医生应当刻苦钻研业务，不断提高医术。", "年輕醫生應當刻苦鑽研業務，不斷提高醫術。", "nián qīng yī shēng yīng dāng kè kǔ zuān yán yè wù, bú duàn tí gāo yī shù.", "Bác sĩ trẻ nên miệt mài trau dồi nghiệp vụ, không ngừng nâng cao y thuật."]] },
 { w: ["文献", "文獻", "wén xiàn"], pos: "名", reg: "书面语", vi: "tài liệu (học thuật), văn hiến",
   coll: [["参考文献", "參考文獻", "tài liệu tham khảo"], ["查阅文献", "查閱文獻", "tra cứu tài liệu"], ["文献综述", "文獻綜述", "tổng quan tài liệu"]],
   syn: { w: ["资料", "資料", "zī liào"], d: "文献 là tài liệu có giá trị học thuật, lịch sử, thường đã công bố (sách, bài báo khoa học); 资料 là tư liệu nói chung, phạm vi rộng (学习资料、个人资料)." },
   ex: [["论文最后必须列出所有参考文献。", "論文最後必須列出所有參考文獻。", "lùn wén zuì hòu bì xū liè chū suǒ yǒu cān kǎo wén xiàn.", "Cuối luận văn phải liệt kê toàn bộ tài liệu tham khảo."],
        ["为了写好这篇综述，她查阅了两百多篇文献。", "為了寫好這篇綜述，她查閱了兩百多篇文獻。", "wèi le xiě hǎo zhè piān zōng shù, tā chá yuè le liǎng bǎi duō piān wén xiàn.", "Để viết tốt bài tổng quan này, cô ấy đã tra cứu hơn hai trăm tài liệu."]] },
 { w: ["严谨", "嚴謹", "yán jǐn"], pos: "形", reg: "书面语", vi: "chặt chẽ, cẩn trọng",
   coll: [["治学严谨", "治學嚴謹", "làm học thuật cẩn trọng"], ["逻辑严谨", "邏輯嚴謹", "logic chặt chẽ"], ["结构严谨", "結構嚴謹", "kết cấu chặt chẽ"]],
   syn: { w: ["严格", "嚴格", "yán gé"], d: "严谨 là chặt chẽ, cẩn trọng, không sơ hở (lập luận, thái độ học thuật, kết cấu); 严格 là nghiêm ngặt về yêu cầu, tiêu chuẩn, quản lý (严格要求、严格执行)." },
   ex: [["他以治学严谨著称，每个数据都要反复核对。", "他以治學嚴謹著稱，每個數據都要反覆核對。", "tā yǐ zhì xué yán jǐn zhù chēng, měi ge shù jù dōu yào fǎn fù hé duì.", "Ông nổi tiếng làm học thuật cẩn trọng, mỗi số liệu đều phải đối chiếu nhiều lần."],
        ["这篇文章逻辑严谨，论证充分。", "這篇文章邏輯嚴謹，論證充分。", "zhè piān wén zhāng luó jí yán jǐn, lùn zhèng chōng fèn.", "Bài viết này logic chặt chẽ, lập luận đầy đủ."]] },
 { w: ["归纳", "歸納", "guī nà"], pos: "动", reg: "书面语", vi: "quy nạp, khái quát",
   coll: [["归纳总结", "歸納總結", "quy nạp tổng kết"], ["归纳要点", "歸納要點", "khái quát ý chính"], ["归纳法", "歸納法", "phương pháp quy nạp"]],
   syn: { w: ["总结", "總結", "zǒng jié"], d: "归纳 là rút ra quy luật, ý chính chung từ nhiều sự việc cụ thể (phương pháp tư duy); 总结 là tổng kết, nhìn lại một quá trình để rút kinh nghiệm (总结经验、工作总结)." },
   ex: [["请把这篇文章的主要观点归纳成三条。", "請把這篇文章的主要觀點歸納成三條。", "qǐng bǎ zhè piān wén zhāng de zhǔ yào guān diǎn guī nà chéng sān tiáo.", "Hãy khái quát các quan điểm chính của bài này thành ba điểm."],
        ["研究者从大量案例中归纳出了一些共同规律。", "研究者從大量案例中歸納出了一些共同規律。", "yán jiū zhě cóng dà liàng àn lì zhōng guī nà chū le yì xiē gòng tóng guī lǜ.", "Nhà nghiên cứu đã quy nạp ra một số quy luật chung từ lượng lớn trường hợp."]] },
 { w: ["循序渐进", "循序漸進", "xún xù jiàn jìn"], pos: "成", reg: "书面语", vi: "tuần tự tiệm tiến, từng bước một",
   coll: [["循序渐进地学习", "循序漸進地學習", "học từng bước"], ["坚持循序渐进", "堅持循序漸進", "kiên trì đi từng bước"], ["循序渐进的原则", "循序漸進的原則", "nguyên tắc tuần tự"]],
   syn: { w: ["按部就班", "按部就班", "àn bù jiù bān"], d: "循序渐进 mang nghĩa tích cực: tiến bộ dần theo trình tự hợp lý; 按部就班 là làm theo trình tự có sẵn, đôi khi hàm ý cứng nhắc, thiếu sáng tạo." },
   ex: [["学习外语要循序渐进，不能急于求成。", "學習外語要循序漸進，不能急於求成。", "xué xí wài yǔ yào xún xù jiàn jìn, bù néng jí yú qiú chéng.", "Học ngoại ngữ phải đi từng bước, không thể nóng vội."],
        ["康复训练应当遵循循序渐进的原则。", "康復訓練應當遵循循序漸進的原則。", "kāng fù xùn liàn yīng dāng zūn xún xún xù jiàn jìn de yuán zé.", "Tập phục hồi chức năng nên tuân theo nguyên tắc tuần tự từng bước."]] },
 { w: ["举一反三", "舉一反三", "jǔ yī fǎn sān"], pos: "成", reg: "中性", vi: "học một biết mười, suy một ra ba",
   coll: [["学会举一反三", "學會舉一反三", "học cách suy một ra ba"], ["能够举一反三", "能夠舉一反三", "có thể học một biết mười"], ["举一反三的能力", "舉一反三的能力", "khả năng suy rộng"]],
   syn: { w: ["触类旁通", "觸類旁通", "chù lèi páng tōng"], d: "举一反三 nhấn mạnh từ một ví dụ suy ra nhiều trường hợp tương tự; 触类旁通 nhấn mạnh nắm được một loại thì thông hiểu các loại liên quan, thường giữa các lĩnh vực khác nhau." },
   ex: [["好老师不仅教知识，更教学生举一反三。", "好老師不僅教知識，更教學生舉一反三。", "hǎo lǎo shī bù jǐn jiāo zhī shi, gèng jiāo xué sheng jǔ yī fǎn sān.", "Thầy giỏi không chỉ dạy kiến thức mà còn dạy học trò cách suy một ra ba."],
        ["做完这道例题，你应该能举一反三，解决同类问题。", "做完這道例題，你應該能舉一反三，解決同類問題。", "zuò wán zhè dào lì tí, nǐ yīng gāi néng jǔ yī fǎn sān, jiě jué tóng lèi wèn tí.", "Làm xong bài mẫu này, em nên có thể suy rộng ra để giải các bài cùng loại."]] },
 { w: ["导师", "導師", "dǎo shī"], pos: "名", reg: "中性", vi: "giáo sư hướng dẫn; người dẫn dắt",
   coll: [["研究生导师", "研究生導師", "giảng viên hướng dẫn cao học"], ["博士生导师", "博士生導師", "giáo sư hướng dẫn tiến sĩ"], ["人生导师", "人生導師", "người thầy dẫn đường cuộc đời"]],
   syn: { w: ["老师", "老師", "lǎo shī"], d: "导师 là người hướng dẫn trực tiếp luận văn, nghiên cứu (quan hệ một – một, gắn bó lâu dài), nghĩa bóng là người dẫn đường; 老师 là giáo viên nói chung, cũng là cách xưng hô thông dụng." },
   ex: [["我的导师每周都会和我们讨论研究进展。", "我的導師每週都會和我們討論研究進展。", "wǒ de dǎo shī měi zhōu dōu huì hé wǒ men tǎo lùn yán jiū jìn zhǎn.", "Giáo sư hướng dẫn của tôi tuần nào cũng thảo luận tiến độ nghiên cứu với chúng tôi."],
        ["父亲是我人生中最重要的导师。", "父親是我人生中最重要的導師。", "fù qīn shì wǒ rén shēng zhōng zuì zhòng yào de dǎo shī.", "Cha là người thầy dẫn đường quan trọng nhất trong cuộc đời tôi."]] },
 { w: ["专注", "專注", "zhuān zhù"], pos: "形/动", reg: "中性", vi: "chuyên chú, tập trung",
   coll: [["专注于", "專注於", "chuyên tâm vào"], ["神情专注", "神情專注", "vẻ mặt chăm chú"], ["保持专注", "保持專注", "giữ sự tập trung"]],
   syn: { w: ["专心", "專心", "zhuān xīn"], d: "专注 trang trọng hơn, có thể mang tân ngữ qua 于 (专注于研究), nhấn mạnh dồn toàn bộ tâm trí lâu dài; 专心 thông dụng, thường làm trạng ngữ (专心听讲、专心做作业)." },
   ex: [["这家公司二十年来一直专注于医疗器械的研发。", "這家公司二十年來一直專注於醫療器械的研發。", "zhè jiā gōng sī èr shí nián lái yì zhí zhuān zhù yú yī liáo qì xiè de yán fā.", "Hai mươi năm nay, công ty này luôn chuyên tâm vào nghiên cứu phát triển thiết bị y tế."],
        ["手机通知太多，人们越来越难以保持专注。", "手機通知太多，人們越來越難以保持專注。", "shǒu jī tōng zhī tài duō, rén men yuè lái yuè nán yǐ bǎo chí zhuān zhù.", "Thông báo điện thoại quá nhiều, con người ngày càng khó giữ được sự tập trung."]] }
],
grammar: [
 { code: "七—九 078", name: ["综上所述", "綜上所述"], f: ["（前文论述）。综上所述，+ 总结性结论", "（前文論述）。綜上所述，+ 總結性結論"],
   use: "Cụm cố định mở đầu phần kết luận, tổng hợp những gì đã trình bày (“tóm lại, tổng hợp những điều trên”). Rất trang trọng, dùng trong luận văn, báo cáo, phát biểu; chỉ đứng ở phần kết, không dùng mở bài.",
   ex: [["综上所述，本研究的假设得到了数据的支持。", "綜上所述，本研究的假設得到了數據的支持。", "zōng shàng suǒ shù, běn yán jiū de jiǎ shè dé dào le shù jù de zhī chí.", "Tóm lại, giả thuyết của nghiên cứu này được dữ liệu ủng hộ."],
        ["综上所述，我方认为大学不应取消期末考试。", "綜上所述，我方認為大學不應取消期末考試。", "zōng shàng suǒ shù, wǒ fāng rèn wéi dà xué bù yīng qǔ xiāo qī mò kǎo shì.", "Tổng hợp những điều trên, phía chúng tôi cho rằng đại học không nên bỏ thi cuối kỳ."],
        ["综上所述，该方案在技术上可行，但成本问题仍需进一步论证。", "綜上所述，該方案在技術上可行，但成本問題仍需進一步論證。", "zōng shàng suǒ shù, gāi fāng àn zài jì shù shang kě xíng, dàn chéng běn wèn tí réng xū jìn yí bù lùn zhèng.", "Tóm lại, phương án này khả thi về kỹ thuật, nhưng vấn đề chi phí vẫn cần luận chứng thêm."]] },
 { code: "七—九 096", name: ["……，进而……", "……，進而……"], f: ["A（第一步），进而 + B（更进一步）", "A（第一步），進而 + B（更進一步）"],
   use: "Quan hệ tăng tiến theo trình tự: trên cơ sở A, tiến thêm một bước làm hoặc dẫn tới B (“từ đó tiến tới…”). Văn viết; sau 进而 thường không lặp lại chủ ngữ.",
   ex: [["我们要先了解学生的需求，进而设计合适的课程。", "我們要先了解學生的需求，進而設計合適的課程。", "wǒ men yào xiān liǎo jiě xué sheng de xū qiú, jìn ér shè jì hé shì de kè chéng.", "Chúng ta phải tìm hiểu nhu cầu của học viên trước, từ đó thiết kế khóa học phù hợp."],
        ["工人失业后收入下降，进而对社会产生不满。", "工人失業後收入下降，進而對社會產生不滿。", "gōng rén shī yè hòu shōu rù xià jiàng, jìn ér duì shè huì chǎn shēng bù mǎn.", "Công nhân sau khi thất nghiệp thu nhập giảm, từ đó nảy sinh bất mãn với xã hội."],
        ["我们能否从个案出发，进而总结出普遍的规律？", "我們能否從個案出發，進而總結出普遍的規律？", "wǒ men néng fǒu cóng gè àn chū fā, jìn ér zǒng jié chū pǔ biàn de guī lǜ?", "Liệu chúng ta có thể xuất phát từ trường hợp cá biệt, từ đó khái quát ra quy luật phổ biến không?"]] },
 { code: "七—九 097", name: ["……，况且……", "……，況且……"], f: ["理由一，况且（+ 又 / 还 / 也）+ 理由二", "理由一，況且（+ 又 / 還 / 也）+ 理由二"],
   use: "Bổ sung thêm một lý do có tính tăng tiến (“huống hồ, vả lại, hơn nữa”) để củng cố kết luận. Lý do sau phải cùng chiều với lý do trước.",
   ex: [["时间已经很晚了，况且外面还下着雨，你就别回去了。", "時間已經很晚了，況且外面還下著雨，你就別回去了。", "shí jiān yǐ jīng hěn wǎn le, kuàng qiě wài miàn hái xià zhe yǔ, nǐ jiù bié huí qù le.", "Đã muộn lắm rồi, vả lại bên ngoài còn đang mưa, cậu đừng về nữa."],
        ["这个结论样本量太小，况且没有设置对照组，可信度很低。", "這個結論樣本量太小，況且沒有設置對照組，可信度很低。", "zhè ge jié lùn yàng běn liàng tài xiǎo, kuàng qiě méi yǒu shè zhì duì zhào zǔ, kě xìn dù hěn dī.", "Kết luận này cỡ mẫu quá nhỏ, hơn nữa không có nhóm đối chứng, độ tin cậy rất thấp."],
        ["我们何必急于下结论呢？况且现有的证据也并不充分。", "我們何必急於下結論呢？況且現有的證據也並不充分。", "wǒ men hé bì jí yú xià jié lùn ne? kuàng qiě xiàn yǒu de zhèng jù yě bìng bù chōng fèn.", "Chúng ta cần gì vội kết luận? Vả lại bằng chứng hiện có cũng chưa đầy đủ."]] }
],
ex: {
 fill: [
  { q: ["他对古代建筑十分着迷，多年来一直潜心＿＿。", "他對古代建築十分著迷，多年來一直潛心＿＿。", "tā duì gǔ dài jiàn zhù shí fēn zháo mí, duō nián lái yì zhí qián xīn."], o: [1, 4, 8, 6], a: 1, e: "潜心钻研: chuyên tâm đi sâu nghiên cứu." },
  { q: ["写论文之前，必须先查阅大量相关＿＿。", "寫論文之前，必須先查閱大量相關＿＿。", "xiě lùn wén zhī qián, bì xū xiān chá yuè dà liàng xiāng guān."], o: [2, 7, 3, 5], a: 2, e: "查阅文献: tra cứu tài liệu học thuật." },
  { q: ["科学研究需要＿＿的态度，任何一个数据都不能马虎。", "科學研究需要＿＿的態度，任何一個數據都不能馬虎。", "kē xué yán jiū xū yào de tài dù, rèn hé yí ge shù jù dōu bù néng mǎ hu."], o: [3, 8, 1, 2], a: 3, e: "严谨的态度: thái độ cẩn trọng." },
  { q: ["读完这一章后，请＿＿出作者的三个主要论点。", "讀完這一章後，請＿＿出作者的三個主要論點。", "dú wán zhè yì zhāng hòu, qǐng chū zuò zhě de sān ge zhǔ yào lùn diǎn."], o: [4, 1, 6, 5], a: 4, e: "归纳出论点: khái quát ra luận điểm." },
  { q: ["学习书法要＿＿，先练好基本笔画，再练整字。", "學習書法要＿＿，先練好基本筆畫，再練整字。", "xué xí shū fǎ yào, xiān liàn hǎo jī běn bǐ huà, zài liàn zhěng zì."], o: [5, 6, 3, 8], a: 5, e: "Học theo trình tự từ dễ đến khó → 循序渐进." },
  { q: ["聪明的学生做完一道题，就能＿＿，解决一类题。", "聰明的學生做完一道題，就能＿＿，解決一類題。", "cōng ming de xué sheng zuò wán yí dào tí, jiù néng, jiě jué yí lèi tí."], o: [6, 5, 4, 1], a: 6, e: "Từ một bài suy ra cả loại → 举一反三." },
  { q: ["他的硕士论文是在＿＿的悉心指导下完成的。", "他的碩士論文是在＿＿的悉心指導下完成的。", "tā de shuò shì lùn wén shì zài de xī xīn zhǐ dǎo xià wán chéng de."], o: [7, 2, 3, 8], a: 7, e: "Người hướng dẫn luận văn → 导师." },
  { q: ["这家企业二十年来一直＿＿于新能源技术的研发。", "這家企業二十年來一直＿＿於新能源技術的研發。", "zhè jiā qǐ yè èr shí nián lái yì zhí yú xīn néng yuán jì shù de yán fā."], o: [8, 1, 3, 7], a: 8, e: "专注于: chuyên tâm vào." }
 ],
 mean: [
  { q: "Đi sâu nghiên cứu, nghiền ngẫm một cách chuyên tâm.", o: [1, 4, 8, 2], a: 1, e: "钻研: đi sâu nghiên cứu." },
  { q: ["有历史价值或学术价值的图书、论文等资料。", "有歷史價值或學術價值的圖書、論文等資料。", "yǒu lì shǐ jià zhí huò xué shù jià zhí de tú shū, lùn wén děng zī liào."], o: [2, 7, 4, 3], a: 2, e: "Định nghĩa của 文献." },
  { q: "Chặt chẽ, cẩn trọng, không có sơ hở (thái độ, lập luận).", o: [3, 8, 5, 1], a: 3, e: "严谨: chặt chẽ, cẩn trọng." },
  { q: "Rút ra quy luật, ý chính chung từ nhiều sự việc cụ thể.", o: [4, 1, 6, 2], a: 4, e: "归纳: quy nạp, khái quát." },
  { q: "Tiến bộ dần dần theo trình tự hợp lý, không nóng vội.", o: [5, 6, 3, 8], a: 5, e: "循序渐进: từng bước một." },
  { q: ["从一件事情类推而知道许多事情。", "從一件事情類推而知道許多事情。", "cóng yí jiàn shì qing lèi tuī ér zhī dào xǔ duō shì qing."], o: [6, 5, 4, 1], a: 6, e: "Định nghĩa của 举一反三." },
  { q: "Người trực tiếp hướng dẫn luận văn, nghiên cứu của học viên.", o: [7, 2, 3, 8], a: 7, e: "导师: giáo sư hướng dẫn." },
  { q: "Dồn hết tâm trí vào một việc, không bị phân tán.", o: [8, 3, 1, 5], a: 8, e: "专注: chuyên chú." }
 ],
 syn: [
  { q: ["这个问题比较复杂，我们开会＿＿一下再决定。", "這個問題比較複雜，我們開會＿＿一下再決定。", "zhè ge wèn tí bǐ jiào fù zá, wǒ men kāi huì yí xià zài jué dìng."], v: 1, a: "s", e: "研究一下 = bàn bạc xem xét; 钻研 là đi sâu nghiền ngẫm học vấn, không dùng cho việc họp bàn." },
  { q: ["入学时，请填写好个人＿＿表。", "入學時，請填寫好個人＿＿表。", "rù xué shí, qǐng tián xiě hǎo gè rén biǎo."], v: 2, a: "s", e: "个人资料 = thông tin cá nhân; 文献 là tài liệu học thuật, lịch sử." },
  { q: ["学校对考试纪律要求十分＿＿。", "學校對考試紀律要求十分＿＿。", "xué xiào duì kǎo shì jì lǜ yāo qiú shí fēn."], v: 3, a: "s", e: "Yêu cầu, quy định nghiêm ngặt → 严格; 严谨 dùng cho thái độ học thuật, logic." },
  { q: ["从个别事实推出一般结论的推理方法，叫作＿＿法。", "從個別事實推出一般結論的推理方法，叫作＿＿法。", "cóng gè bié shì shí tuī chū yì bān jié lùn de tuī lǐ fāng fǎ, jiào zuò fǎ."], v: 4, a: "w", e: "Thuật ngữ logic 归纳法 (phương pháp quy nạp); không có “总结法”." },
  { q: ["健身要＿＿，第一天就跑二十公里很容易受伤。", "健身要＿＿，第一天就跑二十公里很容易受傷。", "jiàn shēn yào, dì yī tiān jiù pǎo èr shí gōng lǐ hěn róng yì shòu shāng."], v: 5, a: "w", e: "Tiến dần từng bước một cách hợp lý → 循序渐进; 按部就班 hàm ý làm theo lề lối có sẵn." },
  { q: ["老师讲了一个例子，他马上就能＿＿，自己解出了另外三道题。", "老師講了一個例子，他馬上就能＿＿，自己解出了另外三道題。", "lǎo shī jiǎng le yí ge lì zi, tā mǎ shàng jiù néng, zì jǐ jiě chū le lìng wài sān dào tí."], v: 6, a: "w", e: "Từ một ví dụ suy ra ba bài tương tự → 举一反三 (đúng nghĩa đen “nêu một suy ra ba”)." },
  { q: ["博士生的论文选题需要得到＿＿的同意。", "博士生的論文選題需要得到＿＿的同意。", "bó shì shēng de lùn wén xuǎn tí xū yào dé dào de tóng yì."], v: 7, a: "w", e: "Người hướng dẫn trực tiếp luận án → 导师." },
  { q: ["上课时要＿＿听讲，不要玩手机。", "上課時要＿＿聽講，不要玩手機。", "shàng kè shí yào tīng jiǎng, bú yào wán shǒu jī."], v: 8, a: "s", e: "Làm trạng ngữ thông dụng trước động từ → 专心听讲." }
 ],
 fix: [
  { q: ["他钻研了这个问题得很深。", "他鑽研了這個問題得很深。", "tā zuān yán le zhè ge wèn tí de hěn shēn."], a: ["他把这个问题钻研得很深。", "他把這個問題鑽研得很深。", "tā bǎ zhè ge wèn tí zuān yán de hěn shēn."], v: 1, tag: "语法", e: "Có tân ngữ và bổ ngữ trạng thái thì dùng câu chữ 把 (hoặc lặp động từ); không đặt 了 + tân ngữ trước 得." },
  { q: ["这篇论文参考了很多文献资料们。", "這篇論文參考了很多文獻資料們。", "zhè piān lùn wén cān kǎo le hěn duō wén xiàn zī liào men."], a: ["这篇论文参考了大量文献。", "這篇論文參考了大量文獻。", "zhè piān lùn wén cān kǎo le dà liàng wén xiàn."], v: 2, tag: "语法", e: "们 chỉ dùng cho người; 文献资料 lặp nghĩa, văn viết dùng 大量文献." },
  { q: ["学校对学生的要求非常严谨。", "學校對學生的要求非常嚴謹。", "xué xiào duì xué sheng de yāo qiú fēi cháng yán jǐn."], a: ["学校对学生的要求非常严格。", "學校對學生的要求非常嚴格。", "xué xiào duì xué sheng de yāo qiú fēi cháng yán gé."], v: 3, tag: "近义词", e: "要求 đi với 严格; 严谨 đi với 治学、逻辑、结构." },
  { q: ["他归纳了一个结论从这些数据中。", "他歸納了一個結論從這些數據中。", "tā guī nà le yí ge jié lùn cóng zhè xiē shù jù zhōng."], a: ["他从这些数据中归纳出了一个结论。", "他從這些數據中歸納出了一個結論。", "tā cóng zhè xiē shù jù zhōng guī nà chū le yí ge jié lùn."], v: 4, tag: "语序", e: "Trạng ngữ giới từ 从…中 đặt trước động từ; dùng bổ ngữ xu hướng 出." },
  { q: ["他学习一向循序渐进，总想一夜之间就掌握所有知识。", "他學習一向循序漸進，總想一夜之間就掌握所有知識。", "tā xué xí yí xiàng xún xù jiàn jìn, zǒng xiǎng yí yè zhī jiān jiù zhǎng wò suǒ yǒu zhī shi."], a: ["他学习一向循序渐进，从不想一夜之间就掌握所有知识。", "他學習一向循序漸進，從不想一夜之間就掌握所有知識。", "tā xué xí yí xiàng xún xù jiàn jìn, cóng bù xiǎng yí yè zhī jiān jiù zhǎng wò suǒ yǒu zhī shi."], v: 5, tag: "逻辑", e: "循序渐进 (từng bước) mâu thuẫn với muốn nắm hết trong một đêm; vế sau phải phủ định." },
  { q: ["他很举一反三，学什么都很快。", "他很舉一反三，學什麼都很快。", "tā hěn jǔ yī fǎn sān, xué shén me dōu hěn kuài."], a: ["他很善于举一反三，学什么都很快。", "他很善於舉一反三，學什麼都很快。", "tā hěn shàn yú jǔ yī fǎn sān, xué shén me dōu hěn kuài."], v: 6, tag: "成语", e: "Thành ngữ động từ 举一反三 không đứng ngay sau 很; thêm 善于." },
  { q: ["我的导师指导我的论文了很多。", "我的導師指導我的論文了很多。", "wǒ de dǎo shī zhǐ dǎo wǒ de lùn wén le hěn duō."], a: ["我的导师对我的论文进行了很多指导。", "我的導師對我的論文進行了很多指導。", "wǒ de dǎo shī duì wǒ de lùn wén jìn xíng le hěn duō zhǐ dǎo."], v: 7, tag: "语序", e: "Sai vị trí 了 và thành phần 很多; dùng 对……进行了很多指导." },
  { q: ["他专注于看书，连别人叫他都听见了。", "他專注於看書，連別人叫他都聽見了。", "tā zhuān zhù yú kàn shū, lián bié ren jiào tā dōu tīng jiàn le."], a: ["他专注于看书，连别人叫他都没听见。", "他專注於看書，連別人叫他都沒聽見。", "tā zhuān zhù yú kàn shū, lián bié ren jiào tā dōu méi tīng jiàn."], v: 8, tag: "逻辑", e: "Chuyên chú đến mức “ngay cả… cũng” phải là không nghe thấy; cấu trúc 连…都… nhấn mạnh mức độ." }
 ],
 trans: [
  { d: "vz", q: "Dưới sự hướng dẫn của giáo sư, anh ấy chuyên tâm nghiên cứu ngữ pháp tiếng Hán cổ.", a: ["在导师的指导下，他潜心钻研古代汉语语法。", "在導師的指導下，他潛心鑽研古代漢語語法。", "zài dǎo shī de zhǐ dǎo xià, tā qián xīn zuān yán gǔ dài hàn yǔ yǔ fǎ."], kw: [1, 7] },
  { d: "zv", q: ["文献综述是学术论文中不可缺少的一部分。", "文獻綜述是學術論文中不可缺少的一部分。", "wén xiàn zōng shù shì xué shù lùn wén zhōng bù kě quē shǎo de yí bù fen."], a: "Tổng quan tài liệu là một phần không thể thiếu trong luận văn học thuật.", kw: [2], kv: ["tài liệu"] },
  { d: "vz", q: "Nghiên cứu khoa học đòi hỏi thái độ cẩn trọng.", a: ["科学研究需要严谨的态度。", "科學研究需要嚴謹的態度。", "kē xué yán jiū xū yào yán jǐn de tài dù."], kw: [3] },
  { d: "zv", q: ["他从大量实验数据中归纳出了一条新规律。", "他從大量實驗數據中歸納出了一條新規律。", "tā cóng dà liàng shí yàn shù jù zhōng guī nà chū le yì tiáo xīn guī lǜ."], a: "Anh ấy đã quy nạp ra một quy luật mới từ lượng lớn dữ liệu thí nghiệm.", kw: [4], kv: ["quy nạp"] },
  { d: "vz", q: "Học ngoại ngữ phải đi từng bước, không thể nóng vội.", a: ["学外语要循序渐进，不能急于求成。", "學外語要循序漸進，不能急於求成。", "xué wài yǔ yào xún xù jiàn jìn, bù néng jí yú qiú chéng."], kw: [5] },
  { d: "zv", q: ["学习的关键在于举一反三，而不是死记硬背。", "學習的關鍵在於舉一反三，而不是死記硬背。", "xué xí de guān jiàn zài yú jǔ yī fǎn sān, ér bú shì sǐ jì yìng bèi."], a: "Mấu chốt của việc học là học một biết mười, chứ không phải học vẹt.", kw: [6], kv: ["học một biết mười"] },
  { d: "vz", q: "Trong thời đại số, giữ được sự tập trung ngày càng khó.", a: ["在数字时代，保持专注越来越难。", "在數字時代，保持專注越來越難。", "zài shù zì shí dài, bǎo chí zhuān zhù yuè lái yuè nán."], kw: [8] },
  { d: "zv", q: ["我的导师治学严谨，对每个数据都要求反复核对。", "我的導師治學嚴謹，對每個數據都要求反覆核對。", "wǒ de dǎo shī zhì xué yán jǐn, duì měi ge shù jù dōu yāo qiú fǎn fù hé duì."], a: "Giáo sư hướng dẫn của tôi làm học thuật rất cẩn trọng, yêu cầu đối chiếu mọi số liệu nhiều lần.", kw: [3, 7], kv: ["cẩn trọng", "hướng dẫn"] }
 ],
 order: [
  { a: ["他/多年来/一直/潜心/钻研这个课题", "他/多年來/一直/潛心/鑽研這個課題", "tā duō nián lái yì zhí qián xīn zuān yán zhè ge kè tí"], v: 1, vi: "Nhiều năm nay anh ấy luôn chuyên tâm nghiên cứu đề tài này." },
  { a: ["写论文前/必须/先/查阅/大量文献", "寫論文前/必須/先/查閱/大量文獻", "xiě lùn wén qián bì xū xiān chá yuè dà liàng wén xiàn"], v: 2, vi: "Trước khi viết luận văn phải tra cứu lượng lớn tài liệu." },
  { a: ["这位教授/以/治学严谨/而/闻名", "這位教授/以/治學嚴謹/而/聞名", "zhè wèi jiào shòu yǐ zhì xué yán jǐn ér wén míng"], v: 3, vi: "Vị giáo sư này nổi tiếng vì làm học thuật cẩn trọng." },
  { a: ["请/把/文章的要点/归纳成/三条", "請/把/文章的要點/歸納成/三條", "qǐng bǎ wén zhāng de yào diǎn guī nà chéng sān tiáo"], v: 4, vi: "Hãy khái quát ý chính của bài thành ba điểm." },
  { a: ["学习/任何技能/都/应该/循序渐进", "學習/任何技能/都/應該/循序漸進", "xué xí rèn hé jì néng dōu yīng gāi xún xù jiàn jìn"], v: 5, vi: "Học bất kỳ kỹ năng nào cũng nên đi từng bước." },
  { a: ["好的老师/会/引导学生/学会/举一反三", "好的老師/會/引導學生/學會/舉一反三", "hǎo de lǎo shī huì yǐn dǎo xué sheng xué huì jǔ yī fǎn sān"], v: 6, vi: "Người thầy giỏi sẽ dẫn dắt học trò biết học một suy ra ba." },
  { a: ["我/每周/都/向导师/汇报研究进展", "我/每週/都/向導師/匯報研究進展", "wǒ měi zhōu dōu xiàng dǎo shī huì bào yán jiū jìn zhǎn"], v: 7, vi: "Tuần nào tôi cũng báo cáo tiến độ nghiên cứu với giáo sư hướng dẫn." },
  { a: ["这家公司/一直/专注于/新能源/技术研发", "這家公司/一直/專注於/新能源/技術研發", "zhè jiā gōng sī yì zhí zhuān zhù yú xīn néng yuán jì shù yán fā"], v: 8, vi: "Công ty này luôn chuyên tâm vào nghiên cứu phát triển công nghệ năng lượng mới." }
 ]
},
test: {
 listen: {
  lec: { title: "Tin tức: Tăng cường giáo dục quy phạm học thuật cho nghiên cứu sinh",
   zh: ["本报讯，教育部近日发布通知，要求各高校进一步加强研究生学术规范教育。通知指出，研究生入学后第一学期必须修读学术写作与文献检索课程，学习如何正确引用他人成果、规范列出参考文献。对于抄袭、伪造数据等学术不端行为，学校将一律从严处理。专家认为，这一举措有助于从源头上培养研究生严谨的治学态度。",
        "本報訊，教育部近日發布通知，要求各高校進一步加強研究生學術規範教育。通知指出，研究生入學後第一學期必須修讀學術寫作與文獻檢索課程，學習如何正確引用他人成果、規範列出參考文獻。對於抄襲、偽造數據等學術不端行為，學校將一律從嚴處理。專家認為，這一舉措有助於從源頭上培養研究生嚴謹的治學態度。",
        "běn bào xùn, jiào yù bù jìn rì fā bù tōng zhī, yāo qiú gè gāo xiào jìn yí bù jiā qiáng yán jiū shēng xué shù guī fàn jiào yù. tōng zhī zhǐ chū, yán jiū shēng rù xué hòu dì yī xué qī bì xū xiū dú xué shù xiě zuò yǔ wén xiàn jiǎn suǒ kè chéng, xué xí rú hé zhèng què yǐn yòng tā rén chéng guǒ, guī fàn liè chū cān kǎo wén xiàn. duì yú chāo xí, wěi zào shù jù děng xué shù bù duān xíng wéi, xué xiào jiāng yí lǜ cóng yán chǔ lǐ. zhuān jiā rèn wéi, zhè yì jǔ cuò yǒu zhù yú cóng yuán tóu shang péi yǎng yán jiū shēng yán jǐn de zhì xué tài dù."] },
  dlg: { title: ["学术对话：如何高效阅读文献", "學術對話：如何高效閱讀文獻"], lines: [
   ["female", "周老师，我读文献的速度太慢了，一篇英文论文要看一整天，怎么办？", "周老師，我讀文獻的速度太慢了，一篇英文論文要看一整天，怎麼辦？", "zhōu lǎo shī, wǒ dú wén xiàn de sù dù tài màn le, yì piān yīng wén lùn wén yào kàn yì zhěng tiān, zěn me bàn?"],
   ["male", "刚开始都是这样。你不必每个字都读，可以先看摘要和结论，判断这篇文章对你有没有用。", "剛開始都是這樣。你不必每個字都讀，可以先看摘要和結論，判斷這篇文章對你有沒有用。", "gāng kāi shǐ dōu shì zhè yàng. nǐ bú bì měi ge zì dōu dú, kě yǐ xiān kàn zhāi yào hé jié lùn, pàn duàn zhè piān wén zhāng duì nǐ yǒu méi yǒu yòng."],
   ["female", "那如果确定有用，再精读吗？", "那如果確定有用，再精讀嗎？", "nà rú guǒ què dìng yǒu yòng, zài jīng dú ma?"],
   ["male", "对。精读的时候重点看研究方法和数据，读完后用几句话归纳它的核心观点。", "對。精讀的時候重點看研究方法和數據，讀完後用幾句話歸納它的核心觀點。", "duì. jīng dú de shí hou zhòng diǎn kàn yán jiū fāng fǎ hé shù jù, dú wán hòu yòng jǐ jù huà guī nà tā de hé xīn guān diǎn."],
   ["female", "可是我读了很多，写论文的时候还是不知道从哪里下笔。", "可是我讀了很多，寫論文的時候還是不知道從哪裡下筆。", "kě shì wǒ dú le hěn duō, xiě lùn wén de shí hou hái shi bù zhī dào cóng nǎ lǐ xià bǐ."],
   ["male", "那是因为你还没有形成自己的问题。读文献不是为了读而读，而是要找到别人还没有解决的问题。", "那是因為你還沒有形成自己的問題。讀文獻不是為了讀而讀，而是要找到別人還沒有解決的問題。", "nà shì yīn wèi nǐ hái méi yǒu xíng chéng zì jǐ de wèn tí. dú wén xiàn bú shì wèi le dú ér dú, ér shì yào zhǎo dào bié ren hái méi yǒu jiě jué de wèn tí."],
   ["female", "明白了。那我下周可以把整理好的读书笔记发给您看看吗？", "明白了。那我下週可以把整理好的讀書筆記發給您看看嗎？", "míng bai le. nà wǒ xià zhōu kě yǐ bǎ zhěng lǐ hǎo de dú shū bǐ jì fā gěi nín kàn kan ma?"],
   ["male", "当然可以。学术研究要循序渐进，先把基础打牢，后面的路就会越走越宽。", "當然可以。學術研究要循序漸進，先把基礎打牢，後面的路就會越走越寬。", "dāng rán kě yǐ. xué shù yán jiū yào xún xù jiàn jìn, xiān bǎ jī chǔ dǎ láo, hòu miàn de lù jiù huì yuè zǒu yuè kuān."]
  ] },
  qs: [
   { q: ["根据新闻，研究生第一学期必须修读什么课程？", "根據新聞，研究生第一學期必須修讀什麼課程？", "gēn jù xīn wén, yán jiū shēng dì yī xué qī bì xū xiū dú shén me kè chéng?"], o: [["外语口语", "外語口語"], ["学术写作与文献检索", "學術寫作與文獻檢索"], ["计算机编程", "計算機編程"], ["体育", "體育"]], a: 1, e: "第一学期必须修读学术写作与文献检索课程." },
   { q: ["专家认为这一举措有什么作用？", "專家認為這一舉措有什麼作用？", "zhuān jiā rèn wéi zhè yì jǔ cuò yǒu shén me zuò yòng?"], o: [["减少研究生人数", "減少研究生人數"], ["培养研究生严谨的治学态度", "培養研究生嚴謹的治學態度"], ["提高学费", "提高學費"], ["缩短学制", "縮短學制"]], a: 1, e: "有助于从源头上培养研究生严谨的治学态度." },
   { q: ["周老师建议刚开始读文献时先看什么？", "周老師建議剛開始讀文獻時先看什麼？", "zhōu lǎo shī jiàn yì gāng kāi shǐ dú wén xiàn shí xiān kàn shén me?"], o: [["参考文献", "參考文獻"], ["摘要和结论", "摘要和結論"], ["全部正文", "全部正文"], ["作者简介", "作者簡介"]], a: 1, e: "可以先看摘要和结论，判断这篇文章对你有没有用." },
   { q: ["周老师认为学生不知道怎么下笔的原因是什么？", "周老師認為學生不知道怎麼下筆的原因是什麼？", "zhōu lǎo shī rèn wéi xué sheng bù zhī dào zěn me xià bǐ de yuán yīn shì shén me?"], o: [["读的文献太少", "讀的文獻太少"], ["还没有形成自己的研究问题", "還沒有形成自己的研究問題"], ["英语不好", "英語不好"], ["时间不够", "時間不夠"]], a: 1, e: "那是因为你还没有形成自己的问题." }
  ]
 },
 speak: {
  read: 1,
  tips: "Liệt kê các bước theo trình tự: ngắt rõ sau 文献、现状; nhấn 进而 (chuyển bước); câu cuối đọc chậm, rõ ràng từng cụm 核心观点 / 研究方法.",
  prompt: ["请介绍一种你认为最有效的学习方法，并说明理由。", "請介紹一種你認為最有效的學習方法，並說明理由。", "qǐng jiè shào yì zhǒng nǐ rèn wéi zuì yǒu xiào de xué xí fāng fǎ, bìng shuō míng lǐ yóu."],
  pvi: "Hãy giới thiệu một phương pháp học mà bạn cho là hiệu quả nhất và nêu lý do (1–2 phút).",
  outline: ["Nêu tên phương pháp (ví dụ: khái quát rồi vận dụng).", "Mô tả cách làm bằng ví dụ cụ thể, dùng 进而.", "Lý do thêm: học từng bước, tập trung – dùng 况且.", "Kết luận bằng 综上所述."],
  kw: [["循序渐进", "循序漸進"], ["举一反三", "舉一反三"], ["归纳", "歸納"], ["专注", "專注"], ["严谨", "嚴謹"], ["进而", "進而"], ["况且", "況且"], ["综上所述", "綜上所述"]],
  model: ["我认为最有效的学习方法是“先归纳，再运用”。以学习汉语语法为例，我每学完一个语法点，都会把课本上的例句归纳成几条规则，进而自己造句练习。这样不仅记得牢，还能举一反三。当然，学习一定要循序渐进，基础没打好就急着学难的内容，只会事倍功半。况且，每天专注学习一个小时，效果往往比心不在焉地学三个小时更好。综上所述，方法、耐心和专注，是学好一门课程的关键。",
          "我認為最有效的學習方法是「先歸納，再運用」。以學習漢語語法為例，我每學完一個語法點，都會把課本上的例句歸納成幾條規則，進而自己造句練習。這樣不僅記得牢，還能舉一反三。當然，學習一定要循序漸進，基礎沒打好就急著學難的內容，只會事倍功半。況且，每天專注學習一個小時，效果往往比心不在焉地學三個小時更好。綜上所述，方法、耐心和專注，是學好一門課程的關鍵。",
          "wǒ rèn wéi zuì yǒu xiào de xué xí fāng fǎ shì “xiān guī nà, zài yùn yòng”. yǐ xué xí hàn yǔ yǔ fǎ wéi lì, wǒ měi xué wán yí ge yǔ fǎ diǎn, dōu huì bǎ kè běn shang de lì jù guī nà chéng jǐ tiáo guī zé, jìn ér zì jǐ zào jù liàn xí. zhè yàng bù jǐn jì de láo, hái néng jǔ yī fǎn sān. dāng rán, xué xí yí dìng yào xún xù jiàn jìn, jī chǔ méi dǎ hǎo jiù jí zhe xué nán de nèi róng, zhǐ huì shì bèi gōng bàn. kuàng qiě, měi tiān zhuān zhù xué xí yí ge xiǎo shí, xiào guǒ wǎng wǎng bǐ xīn bú zài yān de xué sān ge xiǎo shí gèng hǎo. zōng shàng suǒ shù, fāng fǎ, nài xīn hé zhuān zhù, shì xué hǎo yì mén kè chéng de guān jiàn."]
 },
 read: {
  title: ["跨学科学习：通才还是专才？", "跨學科學習：通才還是專才？"],
  paras: [
   ["近年来，越来越多的大学开设了跨学科专业，例如“人工智能与法律”“环境科学与经济学”等。支持者认为，现实世界中的复杂问题往往无法依靠单一学科解决，培养具有多学科视野的人才是大势所趋。",
    "近年來，越來越多的大學開設了跨學科專業，例如「人工智能與法律」「環境科學與經濟學」等。支持者認為，現實世界中的複雜問題往往無法依靠單一學科解決，培養具有多學科視野的人才是大勢所趨。",
    "jìn nián lái, yuè lái yuè duō de dà xué kāi shè le kuà xué kē zhuān yè, lì rú “rén gōng zhì néng yǔ fǎ lǜ” “huán jìng kē xué yǔ jīng jì xué” děng. zhī chí zhě rèn wéi, xiàn shí shì jiè zhōng de fù zá wèn tí wǎng wǎng wú fǎ yī kào dān yī xué kē jiě jué, péi yǎng jù yǒu duō xué kē shì yě de rén cái shì dà shì suǒ qū."],
   ["然而，也有学者对此表示担忧。他们指出，任何一门学科都需要长时间的专注与钻研，如果学生同时学习几个领域，很可能样样都懂一点，却样样都不精通。况且，本科阶段的学习时间有限，过早分散精力，反而不利于打下扎实的专业基础。",
    "然而，也有學者對此表示擔憂。他們指出，任何一門學科都需要長時間的專注與鑽研，如果學生同時學習幾個領域，很可能樣樣都懂一點，卻樣樣都不精通。況且，本科階段的學習時間有限，過早分散精力，反而不利於打下紮實的專業基礎。",
    "rán ér, yě yǒu xué zhě duì cǐ biǎo shì dān yōu. tā men zhǐ chū, rèn hé yì mén xué kē dōu xū yào cháng shí jiān de zhuān zhù yǔ zuān yán, rú guǒ xué sheng tóng shí xué xí jǐ ge lǐng yù, hěn kě néng yàng yàng dōu dǒng yì diǎn, què yàng yàng dōu bù jīng tōng. kuàng qiě, běn kē jiē duàn de xué xí shí jiān yǒu xiàn, guò zǎo fēn sàn jīng lì, fǎn ér bú lì yú dǎ xià zhā shi de zhuān yè jī chǔ."],
   ["一位教育学教授提出了折中的看法：跨学科学习并不意味着放弃专业深度，而是在掌握一门核心学科的基础上，再有选择地涉猎相关领域。她把这种人才形象地比作字母“T”：竖线代表专业的深度，横线代表知识的广度。",
    "一位教育學教授提出了折中的看法：跨學科學習並不意味著放棄專業深度，而是在掌握一門核心學科的基礎上，再有選擇地涉獵相關領域。她把這種人才形象地比作字母「T」：豎線代表專業的深度，橫線代表知識的廣度。",
    "yí wèi jiào yù xué jiào shòu tí chū le zhé zhōng de kàn fǎ: kuà xué kē xué xí bìng bú yì wèi zhe fàng qì zhuān yè shēn dù, ér shì zài zhǎng wò yì mén hé xīn xué kē de jī chǔ shang, zài yǒu xuǎn zé de shè liè xiāng guān lǐng yù. tā bǎ zhè zhǒng rén cái xíng xiàng de bǐ zuò zì mǔ “”: shù xiàn dài biǎo zhuān yè de shēn dù, héng xiàn dài biǎo zhī shi de guǎng dù."],
   ["由此可见，问题的关键不在于选择“通才”还是“专才”，而在于如何根据个人兴趣和社会需求，在深度与广度之间找到恰当的平衡。对于每一位学生来说，先专注于一个领域打好基础，再逐步拓宽视野，或许是更稳妥的选择。",
    "由此可見，問題的關鍵不在於選擇「通才」還是「專才」，而在於如何根據個人興趣和社會需求，在深度與廣度之間找到恰當的平衡。對於每一位學生來說，先專注於一個領域打好基礎，再逐步拓寬視野，或許是更穩妥的選擇。",
    "yóu cǐ kě jiàn, wèn tí de guān jiàn bú zài yú xuǎn zé “tōng cái” hái shi “zhuān cái”, ér zài yú rú hé gēn jù gè rén xìng qù hé shè huì xū qiú, zài shēn dù yǔ guǎng dù zhī jiān zhǎo dào qià dàng de píng héng. duì yú měi yí wèi xué sheng lái shuō, xiān zhuān zhù yú yí ge lǐng yù dǎ hǎo jī chǔ, zài zhú bù tuò kuān shì yě, huò xǔ shì gèng wěn tuǒ de xuǎn zé."]
  ],
  qs: [
   { q: ["支持跨学科专业的人认为理由是什么？", "支持跨學科專業的人認為理由是什麼？", "zhī chí kuà xué kē zhuān yè de rén rèn wéi lǐ yóu shì shén me?"], o: [["可以减少学费", "可以減少學費"], ["复杂问题往往无法依靠单一学科解决", "複雜問題往往無法依靠單一學科解決"], ["学生不喜欢传统专业", "學生不喜歡傳統專業"], ["老师数量不够", "老師數量不夠"]], a: 1, e: "现实世界中的复杂问题往往无法依靠单一学科解决." },
   { q: ["第二段中学者担忧的是什么？", "第二段中學者擔憂的是什麼？", "dì èr duàn zhōng xué zhě dān yōu de shì shén me?"], o: [["学生学习太专注", "學生學習太專注"], ["学生可能样样都懂一点，却样样都不精通", "學生可能樣樣都懂一點，卻樣樣都不精通"], ["跨学科专业太少", "跨學科專業太少"], ["教材太贵", "教材太貴"]], a: 1, e: "很可能样样都懂一点，却样样都不精通." },
   { q: ["文中“T”型人才的竖线和横线分别代表什么？", "文中「T」型人才的豎線和橫線分別代表什麼？", "wén zhōng “” xíng rén cái de shù xiàn hé héng xiàn fēn bié dài biǎo shén me?"], o: [["年龄和经验", "年齡和經驗"], ["专业的深度和知识的广度", "專業的深度和知識的廣度"], ["理论和实践", "理論和實踐"], ["中文和外语", "中文和外語"]], a: 1, e: "竖线代表专业的深度，横线代表知识的广度." }
  ]
 },
 write: {
  prompt: ["研究生阶段应该“专注于一个领域深入钻研”，还是“广泛涉猎多个领域”？请写一篇150～250字的短文，谈谈你的观点。", "研究生階段應該「專注於一個領域深入鑽研」，還是「廣泛涉獵多個領域」？請寫一篇150～250字的短文，談談你的觀點。", "yán jiū shēng jiē duàn yīng gāi “zhuān zhù yú yí ge lǐng yù shēn rù zuān yán”, hái shi “guǎng fàn shè liè duō ge lǐng yù”? qǐng xiě yì piān zì de duǎn wén, tán tan nǐ de guān diǎn."],
  pvi: "Ở bậc sau đại học nên “tập trung đi sâu một lĩnh vực” hay “đọc rộng nhiều lĩnh vực”? Viết đoạn văn 150–250 chữ nêu quan điểm.",
  min: 150, max: 250,
  hints: [["钻研", "鑽研"], ["专注", "專注"], ["严谨", "嚴謹"], ["循序渐进", "循序漸進"], ["举一反三", "舉一反三"], ["导师", "導師"]],
  structs: [["进而", "進而"], ["况且", "況且"], ["综上所述", "綜上所述"]],
  check: ["Nêu rõ quan điểm ở câu đầu.", "Có ít nhất 2 luận cứ, có ví dụ hoặc lý giải.", "Dùng đúng ít nhất 2 cấu trúc ngữ pháp của bài.", "Dùng ít nhất 3 từ mới, đúng kết hợp từ.", "Kết bài bằng 综上所述, độ dài 150–250 chữ."],
  model: ["我认为研究生阶段应当以专注于一个领域深入钻研为主，同时适度涉猎相关学科。首先，研究生的主要任务是在专业领域做出原创性的研究，这需要长期积累和严谨的思考，不可能一蹴而就。况且，学术研究必须循序渐进，只有打牢专业基础，才能发现真正有价值的问题，进而提出新的观点。其次，适当了解其他学科的方法，能够帮助我们举一反三，找到解决问题的新思路。在这个过程中，导师的指导也十分重要。综上所述，以专为主、专博结合，才是研究生学习的合理路径。",
          "我認為研究生階段應當以專注於一個領域深入鑽研為主，同時適度涉獵相關學科。首先，研究生的主要任務是在專業領域做出原創性的研究，這需要長期積累和嚴謹的思考，不可能一蹴而就。況且，學術研究必須循序漸進，只有打牢專業基礎，才能發現真正有價值的問題，進而提出新的觀點。其次，適當了解其他學科的方法，能夠幫助我們舉一反三，找到解決問題的新思路。在這個過程中，導師的指導也十分重要。綜上所述，以專為主、專博結合，才是研究生學習的合理路徑。",
          "wǒ rèn wéi yán jiū shēng jiē duàn yīng dāng yǐ zhuān zhù yú yí ge lǐng yù shēn rù zuān yán wéi zhǔ, tóng shí shì dù shè liè xiāng guān xué kē. shǒu xiān, yán jiū shēng de zhǔ yào rèn wu shì zài zhuān yè lǐng yù zuò chū yuán chuàng xìng de yán jiū, zhè xū yào cháng qī jī lěi hé yán jǐn de sī kǎo, bù kě néng yí cù ér jiù. kuàng qiě, xué shù yán jiū bì xū xún xù jiàn jìn, zhǐ yǒu dǎ láo zhuān yè jī chǔ, cái néng fā xiàn zhēn zhèng yǒu jià zhí de wèn tí, jìn ér tí chū xīn de guān diǎn. qí cì, shì dàng liǎo jiě qí tā xué kē de fāng fǎ, néng gòu bāng zhù wǒ men jǔ yī fǎn sān, zhǎo dào jiě jué wèn tí de xīn sī lù. zài zhè ge guò chéng zhōng, dǎo shī de zhǐ dǎo yě shí fēn zhòng yào. zōng shàng suǒ shù, yǐ zhuān wéi zhǔ, zhuān bó jié hé, cái shì yán jiū shēng xué xí de hé lǐ lù jìng."]
 },
 trans: {
  src: "Việc học phải đi từng bước, không thể nóng vội. Hơn nữa, chỉ khi tập trung tinh thần mới có thể thực sự học một biết mười.",
  model: ["学习要循序渐进，不能急于求成。况且，只有专注，才能真正做到举一反三。", "學習要循序漸進，不能急於求成。況且，只有專注，才能真正做到舉一反三。", "xué xí yào xún xù jiàn jìn, bù néng jí yú qiú chéng. kuàng qiě, zhǐ yǒu zhuān zhù, cái néng zhēn zhèng zuò dào jǔ yī fǎn sān."],
  kw: [["循序渐进", "循序漸進"], ["况且", "況且"], ["专注", "專注"], ["举一反三", "舉一反三"]],
  check: ["Dịch đủ 2 câu, không bỏ ý.", "“từng bước” → 循序渐进; “nóng vội” → 急于求成.", "“Hơn nữa” → 况且; “chỉ khi… mới…” → 只有……才……", "“học một biết mười” → 举一反三."]
 }
}
}
]);
/* AUDIO_MANIFEST_START
[
 {
  "id": "l01_text",
  "type": "single",
  "role": "news",
  "simp": "在学术圈里，专业能力固然重要，但交往中的礼仪同样不可忽视。一封措辞得体的邮件、一次周到的会议安排，往往能让陌生的同行对你留下良好的第一印象。相反，若忽视基本礼仪，未免会让人觉得你缺乏修养，甚至影响日后的合作。向素未谋面的学者请求指导时，语气尤其需要谦逊。开头应先表达敬意，简要说明自己的身份和来意，结尾不妨写上“如蒙赐教，不胜感激”。这样的表达既礼貌又不卑不亢，对方即使无法回复，也能感受到你的诚意。在正式场合，礼仪还体现在细节之中。会议开幕时，主办方往往会邀请资深学者致辞；发言者应控制时间，不随意打断他人。如果对方因日程繁忙而迟迟没有回复，我们也应当学会体谅，何必为一时的沉默而耿耿于怀呢？说到底，礼仪并不是繁琐的形式，而是对他人时间与劳动的尊重。一个懂得分寸、愿意体谅他人的人，往往更容易赢得信任。在日益频繁的国际学术交流中，掌握这些看似细微的规范，正是走向更广阔舞台的第一步。",
  "trad": "在學術圈裡，專業能力固然重要，但交往中的禮儀同樣不可忽視。一封措辭得體的郵件、一次周到的會議安排，往往能讓陌生的同行對你留下良好的第一印象。相反，若忽視基本禮儀，未免會讓人覺得你缺乏修養，甚至影響日後的合作。向素未謀面的學者請求指導時，語氣尤其需要謙遜。開頭應先表達敬意，簡要說明自己的身份和來意，結尾不妨寫上「如蒙賜教，不勝感激」。這樣的表達既禮貌又不卑不亢，對方即使無法回覆，也能感受到你的誠意。在正式場合，禮儀還體現在細節之中。會議開幕時，主辦方往往會邀請資深學者致辭；發言者應控制時間，不隨意打斷他人。如果對方因日程繁忙而遲遲沒有回覆，我們也應當學會體諒，何必為一時的沉默而耿耿於懷呢？說到底，禮儀並不是繁瑣的形式，而是對他人時間與勞動的尊重。一個懂得分寸、願意體諒他人的人，往往更容易贏得信任。在日益頻繁的國際學術交流中，掌握這些看似細微的規範，正是走向更廣闊舞台的第一步。"
 },
 {
  "id": "l01_text_p1",
  "type": "single",
  "role": "news",
  "simp": "在学术圈里，专业能力固然重要，但交往中的礼仪同样不可忽视。一封措辞得体的邮件、一次周到的会议安排，往往能让陌生的同行对你留下良好的第一印象。相反，若忽视基本礼仪，未免会让人觉得你缺乏修养，甚至影响日后的合作。",
  "trad": "在學術圈裡，專業能力固然重要，但交往中的禮儀同樣不可忽視。一封措辭得體的郵件、一次周到的會議安排，往往能讓陌生的同行對你留下良好的第一印象。相反，若忽視基本禮儀，未免會讓人覺得你缺乏修養，甚至影響日後的合作。"
 },
 {
  "id": "l01_text_p2",
  "type": "single",
  "role": "news",
  "simp": "向素未谋面的学者请求指导时，语气尤其需要谦逊。开头应先表达敬意，简要说明自己的身份和来意，结尾不妨写上“如蒙赐教，不胜感激”。这样的表达既礼貌又不卑不亢，对方即使无法回复，也能感受到你的诚意。",
  "trad": "向素未謀面的學者請求指導時，語氣尤其需要謙遜。開頭應先表達敬意，簡要說明自己的身份和來意，結尾不妨寫上「如蒙賜教，不勝感激」。這樣的表達既禮貌又不卑不亢，對方即使無法回覆，也能感受到你的誠意。"
 },
 {
  "id": "l01_text_p3",
  "type": "single",
  "role": "news",
  "simp": "在正式场合，礼仪还体现在细节之中。会议开幕时，主办方往往会邀请资深学者致辞；发言者应控制时间，不随意打断他人。如果对方因日程繁忙而迟迟没有回复，我们也应当学会体谅，何必为一时的沉默而耿耿于怀呢？",
  "trad": "在正式場合，禮儀還體現在細節之中。會議開幕時，主辦方往往會邀請資深學者致辭；發言者應控制時間，不隨意打斷他人。如果對方因日程繁忙而遲遲沒有回覆，我們也應當學會體諒，何必為一時的沉默而耿耿於懷呢？"
 },
 {
  "id": "l01_text_p4",
  "type": "single",
  "role": "news",
  "simp": "说到底，礼仪并不是繁琐的形式，而是对他人时间与劳动的尊重。一个懂得分寸、愿意体谅他人的人，往往更容易赢得信任。在日益频繁的国际学术交流中，掌握这些看似细微的规范，正是走向更广阔舞台的第一步。",
  "trad": "說到底，禮儀並不是繁瑣的形式，而是對他人時間與勞動的尊重。一個懂得分寸、願意體諒他人的人，往往更容易贏得信任。在日益頻繁的國際學術交流中，掌握這些看似細微的規範，正是走向更廣闊舞台的第一步。"
 },
 {
  "id": "l01_v01",
  "type": "single",
  "role": "female",
  "simp": "礼仪",
  "trad": "禮儀"
 },
 {
  "id": "l01_v01_e1",
  "type": "single",
  "role": "female",
  "simp": "在国际会议上，了解各国的礼仪习惯十分重要。",
  "trad": "在國際會議上，了解各國的禮儀習慣十分重要。"
 },
 {
  "id": "l01_v01_e2",
  "type": "single",
  "role": "male",
  "simp": "学术礼仪不仅体现个人修养，也影响合作的质量。",
  "trad": "學術禮儀不僅體現個人修養，也影響合作的質量。"
 },
 {
  "id": "l01_v01_syn",
  "type": "single",
  "role": "female",
  "simp": "礼貌",
  "trad": "禮貌"
 },
 {
  "id": "l01_v02",
  "type": "single",
  "role": "male",
  "simp": "得体",
  "trad": "得體"
 },
 {
  "id": "l01_v02_e1",
  "type": "single",
  "role": "male",
  "simp": "面试时穿着得体，能给考官留下好印象。",
  "trad": "面試時穿著得體，能給考官留下好印象。"
 },
 {
  "id": "l01_v02_e2",
  "type": "single",
  "role": "female",
  "simp": "面对尖锐的提问，发言人作出了得体的回应。",
  "trad": "面對尖銳的提問，發言人作出了得體的回應。"
 },
 {
  "id": "l01_v02_syn",
  "type": "single",
  "role": "female",
  "simp": "合适",
  "trad": "合適"
 },
 {
  "id": "l01_v03",
  "type": "single",
  "role": "female",
  "simp": "谦逊",
  "trad": "謙遜"
 },
 {
  "id": "l01_v03_e1",
  "type": "single",
  "role": "female",
  "simp": "这位著名学者待人十分谦逊。",
  "trad": "這位著名學者待人十分謙遜。"
 },
 {
  "id": "l01_v03_e2",
  "type": "single",
  "role": "male",
  "simp": "即使取得了成绩，也应保持谦逊的态度。",
  "trad": "即使取得了成績，也應保持謙遜的態度。"
 },
 {
  "id": "l01_v03_syn",
  "type": "single",
  "role": "female",
  "simp": "谦虚",
  "trad": "謙虛"
 },
 {
  "id": "l01_v04",
  "type": "single",
  "role": "male",
  "simp": "赐教",
  "trad": "賜教"
 },
 {
  "id": "l01_v04_e1",
  "type": "single",
  "role": "male",
  "simp": "拙作错漏难免，敬请各位专家不吝赐教。",
  "trad": "拙作錯漏難免，敬請各位專家不吝賜教。"
 },
 {
  "id": "l01_v04_e2",
  "type": "single",
  "role": "female",
  "simp": "如蒙赐教，学生不胜感激。",
  "trad": "如蒙賜教，學生不勝感激。"
 },
 {
  "id": "l01_v04_syn",
  "type": "single",
  "role": "female",
  "simp": "请教",
  "trad": "請教"
 },
 {
  "id": "l01_v05",
  "type": "single",
  "role": "female",
  "simp": "敬意",
  "trad": "敬意"
 },
 {
  "id": "l01_v05_e1",
  "type": "single",
  "role": "female",
  "simp": "我们向长期坚守岗位的医护人员致以崇高的敬意。",
  "trad": "我們向長期堅守崗位的醫護人員致以崇高的敬意。"
 },
 {
  "id": "l01_v05_e2",
  "type": "single",
  "role": "male",
  "simp": "在邮件开头表达敬意，是基本的学术礼仪。",
  "trad": "在郵件開頭表達敬意，是基本的學術禮儀。"
 },
 {
  "id": "l01_v05_syn",
  "type": "single",
  "role": "female",
  "simp": "尊重",
  "trad": "尊重"
 },
 {
  "id": "l01_v06",
  "type": "single",
  "role": "male",
  "simp": "周到",
  "trad": "周到"
 },
 {
  "id": "l01_v06_e1",
  "type": "single",
  "role": "male",
  "simp": "这家酒店服务周到，客人们都很满意。",
  "trad": "這家酒店服務周到，客人們都很滿意。"
 },
 {
  "id": "l01_v06_e2",
  "type": "single",
  "role": "female",
  "simp": "主办方考虑得很周到，连饮食禁忌都提前做了调查。",
  "trad": "主辦方考慮得很周到，連飲食禁忌都提前做了調查。"
 },
 {
  "id": "l01_v06_syn",
  "type": "single",
  "role": "female",
  "simp": "周密",
  "trad": "周密"
 },
 {
  "id": "l01_v07",
  "type": "single",
  "role": "female",
  "simp": "致辞",
  "trad": "致辭"
 },
 {
  "id": "l01_v07_e1",
  "type": "single",
  "role": "female",
  "simp": "校长在开学典礼上致辞，欢迎新同学的到来。",
  "trad": "校長在開學典禮上致辭，歡迎新同學的到來。"
 },
 {
  "id": "l01_v07_e2",
  "type": "single",
  "role": "male",
  "simp": "会议开幕时，主办方邀请了三位嘉宾致辞。",
  "trad": "會議開幕時，主辦方邀請了三位嘉賓致辭。"
 },
 {
  "id": "l01_v07_syn",
  "type": "single",
  "role": "female",
  "simp": "演讲",
  "trad": "演講"
 },
 {
  "id": "l01_v08",
  "type": "single",
  "role": "male",
  "simp": "体谅",
  "trad": "體諒"
 },
 {
  "id": "l01_v08_e1",
  "type": "single",
  "role": "male",
  "simp": "对方工作繁忙，回复慢一点也是可以体谅的。",
  "trad": "對方工作繁忙，回覆慢一點也是可以體諒的。"
 },
 {
  "id": "l01_v08_e2",
  "type": "single",
  "role": "female",
  "simp": "夫妻之间需要互相体谅，才能长久相处。",
  "trad": "夫妻之間需要互相體諒，才能長久相處。"
 },
 {
  "id": "l01_v08_syn",
  "type": "single",
  "role": "female",
  "simp": "原谅",
  "trad": "原諒"
 },
 {
  "id": "l01_g1_e1",
  "type": "single",
  "role": "female",
  "simp": "如果一时想不出思路，不妨先把问题写下来。",
  "trad": "如果一時想不出思路，不妨先把問題寫下來。"
 },
 {
  "id": "l01_g1_e2",
  "type": "single",
  "role": "male",
  "simp": "这家餐厅口碑不错，你们不妨去尝尝。",
  "trad": "這家餐廳口碑不錯，你們不妨去嚐嚐。"
 },
 {
  "id": "l01_g1_e3",
  "type": "single",
  "role": "female",
  "simp": "论文题目还没定的话，你不妨跟导师约个时间聊聊。",
  "trad": "論文題目還沒定的話，你不妨跟導師約個時間聊聊。"
 },
 {
  "id": "l01_g2_e1",
  "type": "single",
  "role": "female",
  "simp": "只凭一次考试就否定一个学生，未免太武断了。",
  "trad": "只憑一次考試就否定一個學生，未免太武斷了。"
 },
 {
  "id": "l01_g2_e2",
  "type": "single",
  "role": "male",
  "simp": "这份计划的预算未免过于保守。",
  "trad": "這份計劃的預算未免過於保守。"
 },
 {
  "id": "l01_g2_e3",
  "type": "single",
  "role": "female",
  "simp": "把所有责任都推给实习生，这未免说不过去吧？",
  "trad": "把所有責任都推給實習生，這未免說不過去吧？"
 },
 {
  "id": "l01_g3_e1",
  "type": "single",
  "role": "female",
  "simp": "事情已经过去了，何必再耿耿于怀呢？",
  "trad": "事情已經過去了，何必再耿耿於懷呢？"
 },
 {
  "id": "l01_g3_e2",
  "type": "single",
  "role": "male",
  "simp": "大家都是为了工作，何必为一点小事伤了和气呢？",
  "trad": "大家都是為了工作，何必為一點小事傷了和氣呢？"
 },
 {
  "id": "l01_g3_e3",
  "type": "single",
  "role": "female",
  "simp": "明知道不可能，你又何苦为难自己呢？",
  "trad": "明知道不可能，你又何苦為難自己呢？"
 },
 {
  "id": "l01_listen_lec",
  "type": "single",
  "role": "news",
  "simp": "本台消息，中国高等教育学会近日发布了《国际学术会议礼仪指南》。指南建议，参会者应提前熟悉会议议程，发言时严格控制时间，提问时先简要介绍自己的姓名和单位。指南还特别提醒，交换名片时应双手递接，与外国学者交流时要尊重对方的文化习惯。专家表示，得体的礼仪不仅关乎个人形象，也影响着一个国家学术界的整体声誉。",
  "trad": "本台消息，中國高等教育學會近日發布了《國際學術會議禮儀指南》。指南建議，參會者應提前熟悉會議議程，發言時嚴格控制時間，提問時先簡要介紹自己的姓名和單位。指南還特別提醒，交換名片時應雙手遞接，與外國學者交流時要尊重對方的文化習慣。專家表示，得體的禮儀不僅關乎個人形象，也影響著一個國家學術界的整體聲譽。"
 },
 {
  "id": "l01_listen_dlg",
  "type": "dialogue",
  "lines": [
   {
    "role": "female",
    "simp": "王老师，下周我第一次参加国际会议，提问的时候需要注意什么？",
    "trad": "王老師，下週我第一次參加國際會議，提問的時候需要注意什麼？"
   },
   {
    "role": "male",
    "simp": "首先要简单介绍自己，比如学校和专业，然后再提出问题。",
    "trad": "首先要簡單介紹自己，比如學校和專業，然後再提出問題。"
   },
   {
    "role": "female",
    "simp": "如果我不同意报告人的观点，可以直接说出来吗？",
    "trad": "如果我不同意報告人的觀點，可以直接說出來嗎？"
   },
   {
    "role": "male",
    "simp": "可以，但语气要谦逊。你不妨先肯定对方的研究，再提出自己的疑问。",
    "trad": "可以，但語氣要謙遜。你不妨先肯定對方的研究，再提出自己的疑問。"
   },
   {
    "role": "female",
    "simp": "提问的时间有限制吗？",
    "trad": "提問的時間有限制嗎？"
   },
   {
    "role": "male",
    "simp": "一般控制在一分钟以内，问题要具体，千万别长篇大论。",
    "trad": "一般控制在一分鐘以內，問題要具體，千萬別長篇大論。"
   },
   {
    "role": "female",
    "simp": "会后想跟报告人继续交流，会不会太冒昧？",
    "trad": "會後想跟報告人繼續交流，會不會太冒昧？"
   },
   {
    "role": "male",
    "simp": "不会。会后主动请教很正常，记得交换联系方式，回去以后再发邮件表示感谢。",
    "trad": "不會。會後主動請教很正常，記得交換聯繫方式，回去以後再發郵件表示感謝。"
   }
  ]
 },
 {
  "id": "l01_speak_read",
  "type": "single",
  "role": "news",
  "simp": "说到底，礼仪并不是繁琐的形式，而是对他人时间与劳动的尊重。一个懂得分寸、愿意体谅他人的人，往往更容易赢得信任。在日益频繁的国际学术交流中，掌握这些看似细微的规范，正是走向更广阔舞台的第一步。",
  "trad": "說到底，禮儀並不是繁瑣的形式，而是對他人時間與勞動的尊重。一個懂得分寸、願意體諒他人的人，往往更容易贏得信任。在日益頻繁的國際學術交流中，掌握這些看似細微的規範，正是走向更廣闊舞台的第一步。"
 },
 {
  "id": "l01_speak_model",
  "type": "single",
  "role": "female",
  "simp": "我认为，跨文化交流中最重要的礼仪是尊重对方的习惯。去年我参加了一个国际交流项目，第一次和日本同学合作时，我说话太直接，对方显得有些拘束。后来我才明白，在不熟悉的文化中，不妨先观察，再调整自己的表达方式。说话得体、态度谦逊，并且懂得体谅别人的难处，比任何华丽的语言都更能赢得信任。",
  "trad": "我認為，跨文化交流中最重要的禮儀是尊重對方的習慣。去年我參加了一個國際交流項目，第一次和日本同學合作時，我說話太直接，對方顯得有些拘束。後來我才明白，在不熟悉的文化中，不妨先觀察，再調整自己的表達方式。說話得體、態度謙遜，並且懂得體諒別人的難處，比任何華麗的語言都更能贏得信任。"
 },
 {
  "id": "l01_write_model",
  "type": "single",
  "role": "male",
  "simp": "我认为“礼多人不怪”有一定道理，但礼节必须把握分寸。在正式场合，得体的问候和周到的安排能够表达对他人的敬意，也能让交往更加顺利。然而，如果每句话都充满客套，未免会让人觉得虚伪、疏远。比如朋友之间，过多的感谢反而显得见外。真正的礼仪不在于形式有多复杂，而在于是否真诚、是否懂得体谅他人。因此，与其追求繁琐的礼节，我们不妨多站在对方的角度思考。只要态度谦逊、心怀尊重，何必担心礼数不够周全呢？",
  "trad": "我認為「禮多人不怪」有一定道理，但禮節必須把握分寸。在正式場合，得體的問候和周到的安排能夠表達對他人的敬意，也能讓交往更加順利。然而，如果每句話都充滿客套，未免會讓人覺得虛偽、疏遠。比如朋友之間，過多的感謝反而顯得見外。真正的禮儀不在於形式有多複雜，而在於是否真誠、是否懂得體諒他人。因此，與其追求繁瑣的禮節，我們不妨多站在對方的角度思考。只要態度謙遜、心懷尊重，何必擔心禮數不夠周全呢？"
 },
 {
  "id": "l01_trans_model",
  "type": "single",
  "role": "male",
  "simp": "表达敬意并不需要华丽的辞藻。一句得体的问候、一次周到的安排，就足以让对方感受到你的善意。",
  "trad": "表達敬意並不需要華麗的辭藻。一句得體的問候、一次周到的安排，就足以讓對方感受到你的善意。"
 },
 {
  "id": "l02_text",
  "type": "single",
  "role": "news",
  "simp": "近十年来，人工智能以前所未有的速度走进日常生活。从手机里的语音助手到医院里的辅助诊断系统，这些由数据驱动的技术，正在悄悄颠覆人们工作和学习的方式。很多过去只存在于科幻小说中的场景，如今已成为现实。人工智能之所以发展得如此迅速，是因为算力、算法和数据三者同时取得了突破。各国纷纷投入巨资研发尖端芯片，希望在新一轮科技竞争中占据先机。与此同时，人工智能也被赋予了越来越多的决策权，从推荐新闻到审核贷款，几乎无处不在。然而，技术的进步也带来了新的隐患。有人担心，自动化会取代大量重复性的工作岗位；也有人警告，倘若算法被少数人操控，公众接收到的信息就可能被悄然筛选，甚至被刻意误导。面对机遇与风险并存的局面，我们既不能盲目乐观，也不必过度恐慌。比较理性的做法是加快制定相关法律，提高算法的透明度，并加强公众的数字素养教育，以免技术在缺乏约束的情况下失控。归根到底，技术本身没有善恶，关键在于人类如何使用它。",
  "trad": "近十年來，人工智能以前所未有的速度走進日常生活。從手機裡的語音助手到醫院裡的輔助診斷系統，這些由數據驅動的技術，正在悄悄顛覆人們工作和學習的方式。很多過去只存在於科幻小說中的場景，如今已成為現實。人工智能之所以發展得如此迅速，是因為算力、算法和數據三者同時取得了突破。各國紛紛投入巨資研發尖端芯片，希望在新一輪科技競爭中佔據先機。與此同時，人工智能也被賦予了越來越多的決策權，從推薦新聞到審核貸款，幾乎無處不在。然而，技術的進步也帶來了新的隱患。有人擔心，自動化會取代大量重複性的工作崗位；也有人警告，倘若算法被少數人操控，公眾接收到的信息就可能被悄然篩選，甚至被刻意誤導。面對機遇與風險並存的局面，我們既不能盲目樂觀，也不必過度恐慌。比較理性的做法是加快制定相關法律，提高算法的透明度，並加強公眾的數字素養教育，以免技術在缺乏約束的情況下失控。歸根到底，技術本身沒有善惡，關鍵在於人類如何使用它。"
 },
 {
  "id": "l02_text_p1",
  "type": "single",
  "role": "news",
  "simp": "近十年来，人工智能以前所未有的速度走进日常生活。从手机里的语音助手到医院里的辅助诊断系统，这些由数据驱动的技术，正在悄悄颠覆人们工作和学习的方式。很多过去只存在于科幻小说中的场景，如今已成为现实。",
  "trad": "近十年來，人工智能以前所未有的速度走進日常生活。從手機裡的語音助手到醫院裡的輔助診斷系統，這些由數據驅動的技術，正在悄悄顛覆人們工作和學習的方式。很多過去只存在於科幻小說中的場景，如今已成為現實。"
 },
 {
  "id": "l02_text_p2",
  "type": "single",
  "role": "news",
  "simp": "人工智能之所以发展得如此迅速，是因为算力、算法和数据三者同时取得了突破。各国纷纷投入巨资研发尖端芯片，希望在新一轮科技竞争中占据先机。与此同时，人工智能也被赋予了越来越多的决策权，从推荐新闻到审核贷款，几乎无处不在。",
  "trad": "人工智能之所以發展得如此迅速，是因為算力、算法和數據三者同時取得了突破。各國紛紛投入巨資研發尖端芯片，希望在新一輪科技競爭中佔據先機。與此同時，人工智能也被賦予了越來越多的決策權，從推薦新聞到審核貸款，幾乎無處不在。"
 },
 {
  "id": "l02_text_p3",
  "type": "single",
  "role": "news",
  "simp": "然而，技术的进步也带来了新的隐患。有人担心，自动化会取代大量重复性的工作岗位；也有人警告，倘若算法被少数人操控，公众接收到的信息就可能被悄然筛选，甚至被刻意误导。",
  "trad": "然而，技術的進步也帶來了新的隱患。有人擔心，自動化會取代大量重複性的工作崗位；也有人警告，倘若算法被少數人操控，公眾接收到的信息就可能被悄然篩選，甚至被刻意誤導。"
 },
 {
  "id": "l02_text_p4",
  "type": "single",
  "role": "news",
  "simp": "面对机遇与风险并存的局面，我们既不能盲目乐观，也不必过度恐慌。比较理性的做法是加快制定相关法律，提高算法的透明度，并加强公众的数字素养教育，以免技术在缺乏约束的情况下失控。归根到底，技术本身没有善恶，关键在于人类如何使用它。",
  "trad": "面對機遇與風險並存的局面，我們既不能盲目樂觀，也不必過度恐慌。比較理性的做法是加快制定相關法律，提高算法的透明度，並加強公眾的數字素養教育，以免技術在缺乏約束的情況下失控。歸根到底，技術本身沒有善惡，關鍵在於人類如何使用它。"
 },
 {
  "id": "l02_v01",
  "type": "single",
  "role": "female",
  "simp": "颠覆",
  "trad": "顛覆"
 },
 {
  "id": "l02_v01_e1",
  "type": "single",
  "role": "female",
  "simp": "智能手机彻底颠覆了人们获取信息的方式。",
  "trad": "智能手機徹底顛覆了人們獲取信息的方式。"
 },
 {
  "id": "l02_v01_e2",
  "type": "single",
  "role": "male",
  "simp": "这项研究结果颠覆了人们对睡眠的传统认识。",
  "trad": "這項研究結果顛覆了人們對睡眠的傳統認識。"
 },
 {
  "id": "l02_v01_syn",
  "type": "single",
  "role": "female",
  "simp": "改变",
  "trad": "改變"
 },
 {
  "id": "l02_v02",
  "type": "single",
  "role": "male",
  "simp": "前所未有",
  "trad": "前所未有"
 },
 {
  "id": "l02_v02_e1",
  "type": "single",
  "role": "male",
  "simp": "全球气候变化给农业带来了前所未有的挑战。",
  "trad": "全球氣候變化給農業帶來了前所未有的挑戰。"
 },
 {
  "id": "l02_v02_e2",
  "type": "single",
  "role": "female",
  "simp": "这次展览吸引的观众人数前所未有。",
  "trad": "這次展覽吸引的觀眾人數前所未有。"
 },
 {
  "id": "l02_v02_syn",
  "type": "single",
  "role": "female",
  "simp": "史无前例",
  "trad": "史無前例"
 },
 {
  "id": "l02_v03",
  "type": "single",
  "role": "female",
  "simp": "隐患",
  "trad": "隱患"
 },
 {
  "id": "l02_v03_e1",
  "type": "single",
  "role": "female",
  "simp": "数据过度集中，为信息安全埋下了隐患。",
  "trad": "數據過度集中，為信息安全埋下了隱患。"
 },
 {
  "id": "l02_v03_e2",
  "type": "single",
  "role": "male",
  "simp": "工厂每个月都要排查一次安全隐患。",
  "trad": "工廠每個月都要排查一次安全隱患。"
 },
 {
  "id": "l02_v03_syn",
  "type": "single",
  "role": "female",
  "simp": "风险",
  "trad": "風險"
 },
 {
  "id": "l02_v04",
  "type": "single",
  "role": "male",
  "simp": "取代",
  "trad": "取代"
 },
 {
  "id": "l02_v04_e1",
  "type": "single",
  "role": "male",
  "simp": "有人担心，翻译这一职业终将被人工智能取代。",
  "trad": "有人擔心，翻譯這一職業終將被人工智能取代。"
 },
 {
  "id": "l02_v04_e2",
  "type": "single",
  "role": "female",
  "simp": "电子支付已经逐步取代了现金交易。",
  "trad": "電子支付已經逐步取代了現金交易。"
 },
 {
  "id": "l02_v04_syn",
  "type": "single",
  "role": "female",
  "simp": "代替",
  "trad": "代替"
 },
 {
  "id": "l02_v05",
  "type": "single",
  "role": "female",
  "simp": "操控",
  "trad": "操控"
 },
 {
  "id": "l02_v05_e1",
  "type": "single",
  "role": "female",
  "simp": "有人利用虚假账号操控网络舆论。",
  "trad": "有人利用虛假帳號操控網絡輿論。"
 },
 {
  "id": "l02_v05_e2",
  "type": "single",
  "role": "male",
  "simp": "工程师可以在地面远程操控这台探测器。",
  "trad": "工程師可以在地面遠程操控這台探測器。"
 },
 {
  "id": "l02_v05_syn",
  "type": "single",
  "role": "female",
  "simp": "控制",
  "trad": "控制"
 },
 {
  "id": "l02_v06",
  "type": "single",
  "role": "male",
  "simp": "尖端",
  "trad": "尖端"
 },
 {
  "id": "l02_v06_e1",
  "type": "single",
  "role": "male",
  "simp": "这家企业专注于研发尖端医疗设备。",
  "trad": "這家企業專注於研發尖端醫療設備。"
 },
 {
  "id": "l02_v06_e2",
  "type": "single",
  "role": "female",
  "simp": "国家正在大力培养尖端科技人才。",
  "trad": "國家正在大力培養尖端科技人才。"
 },
 {
  "id": "l02_v06_syn",
  "type": "single",
  "role": "female",
  "simp": "先进",
  "trad": "先進"
 },
 {
  "id": "l02_v07",
  "type": "single",
  "role": "female",
  "simp": "赋予",
  "trad": "賦予"
 },
 {
  "id": "l02_v07_e1",
  "type": "single",
  "role": "female",
  "simp": "法律赋予公民言论自由的权利。",
  "trad": "法律賦予公民言論自由的權利。"
 },
 {
  "id": "l02_v07_e2",
  "type": "single",
  "role": "male",
  "simp": "设计师赋予了这座老建筑新的生命。",
  "trad": "設計師賦予了這座老建築新的生命。"
 },
 {
  "id": "l02_v07_syn",
  "type": "single",
  "role": "female",
  "simp": "给予",
  "trad": "給予"
 },
 {
  "id": "l02_v08",
  "type": "single",
  "role": "male",
  "simp": "驱动",
  "trad": "驅動"
 },
 {
  "id": "l02_v08_e1",
  "type": "single",
  "role": "male",
  "simp": "这款应用依靠数据驱动，为用户推荐个性化内容。",
  "trad": "這款應用依靠數據驅動，為用戶推薦個性化內容。"
 },
 {
  "id": "l02_v08_e2",
  "type": "single",
  "role": "female",
  "simp": "在利益驱动下，一些企业忽视了产品安全。",
  "trad": "在利益驅動下，一些企業忽視了產品安全。"
 },
 {
  "id": "l02_v08_syn",
  "type": "single",
  "role": "female",
  "simp": "推动",
  "trad": "推動"
 },
 {
  "id": "l02_g1_e1",
  "type": "single",
  "role": "female",
  "simp": "这项政策之所以受到欢迎，是因为它切实解决了民众的困难。",
  "trad": "這項政策之所以受到歡迎，是因為它切實解決了民眾的困難。"
 },
 {
  "id": "l02_g1_e2",
  "type": "single",
  "role": "male",
  "simp": "他之所以拒绝那份工作，并不是因为薪水低，而是因为不认同公司的理念。",
  "trad": "他之所以拒絕那份工作，並不是因為薪水低，而是因為不認同公司的理念。"
 },
 {
  "id": "l02_g1_e3",
  "type": "single",
  "role": "female",
  "simp": "你知道这个实验之所以失败，是由于哪个环节出了问题吗？",
  "trad": "你知道這個實驗之所以失敗，是由於哪個環節出了問題嗎？"
 },
 {
  "id": "l02_g2_e1",
  "type": "single",
  "role": "female",
  "simp": "倘若缺乏有效监管，市场秩序就会陷入混乱。",
  "trad": "倘若缺乏有效監管，市場秩序就會陷入混亂。"
 },
 {
  "id": "l02_g2_e2",
  "type": "single",
  "role": "male",
  "simp": "若用户不同意上述条款，则无法使用本服务。",
  "trad": "若用戶不同意上述條款，則無法使用本服務。"
 },
 {
  "id": "l02_g2_e3",
  "type": "single",
  "role": "female",
  "simp": "倘若数据真的被泄露了，企业应当承担什么责任呢？",
  "trad": "倘若數據真的被洩露了，企業應當承擔什麼責任呢？"
 },
 {
  "id": "l02_g3_e1",
  "type": "single",
  "role": "female",
  "simp": "请妥善保管个人密码，以免造成财产损失。",
  "trad": "請妥善保管個人密碼，以免造成財產損失。"
 },
 {
  "id": "l02_g3_e2",
  "type": "single",
  "role": "male",
  "simp": "你出门前再检查一遍，免得又忘带钥匙。",
  "trad": "你出門前再檢查一遍，免得又忘帶鑰匙。"
 },
 {
  "id": "l02_g3_e3",
  "type": "single",
  "role": "female",
  "simp": "监管部门应及时介入，以免问题进一步扩大。",
  "trad": "監管部門應及時介入，以免問題進一步擴大。"
 },
 {
  "id": "l02_listen_lec",
  "type": "single",
  "role": "news",
  "simp": "据新华社报道，我国首个人工智能伦理审查办法近日正式施行。办法规定，涉及人脸识别、医疗诊断等高风险领域的人工智能项目，在投入使用前必须通过伦理审查。审查重点包括算法是否存在歧视、个人数据是否得到充分保护等。专家指出，这一办法的出台，意味着人工智能发展正从“重速度”转向“重安全”。",
  "trad": "據新華社報道，我國首個人工智能倫理審查辦法近日正式施行。辦法規定，涉及人臉識別、醫療診斷等高風險領域的人工智能項目，在投入使用前必須通過倫理審查。審查重點包括算法是否存在歧視、個人數據是否得到充分保護等。專家指出，這一辦法的出台，意味著人工智能發展正從「重速度」轉向「重安全」。"
 },
 {
  "id": "l02_listen_dlg",
  "type": "dialogue",
  "lines": [
   {
    "role": "female",
    "simp": "李教授，现在很多同学用人工智能帮忙写论文，您怎么看？",
    "trad": "李教授，現在很多同學用人工智能幫忙寫論文，您怎麼看？"
   },
   {
    "role": "male",
    "simp": "把它当作查资料、改语法的工具，我并不反对。但如果整篇文章都让机器写，那就是学术不端了。",
    "trad": "把它當作查資料、改語法的工具，我並不反對。但如果整篇文章都讓機器寫，那就是學術不端了。"
   },
   {
    "role": "female",
    "simp": "可是人工智能写得又快又好，以后会不会取代我们自己的思考？",
    "trad": "可是人工智能寫得又快又好，以後會不會取代我們自己的思考？"
   },
   {
    "role": "male",
    "simp": "它能模仿语言，却无法替你提出真正有价值的问题。思考能力恰恰是机器最难取代的。",
    "trad": "它能模仿語言，卻無法替你提出真正有價值的問題。思考能力恰恰是機器最難取代的。"
   },
   {
    "role": "female",
    "simp": "那我们应该怎样合理使用它呢？",
    "trad": "那我們應該怎樣合理使用它呢？"
   },
   {
    "role": "male",
    "simp": "首先要说明哪些部分用了人工智能，其次要亲自核对它提供的信息，以免出现事实错误。",
    "trad": "首先要說明哪些部分用了人工智能，其次要親自核對它提供的信息，以免出現事實錯誤。"
   },
   {
    "role": "female",
    "simp": "听说它有时候还会编造参考文献？",
    "trad": "聽說它有時候還會編造參考文獻？"
   },
   {
    "role": "male",
    "simp": "对，这正是最大的隐患之一。所以无论技术多么先进，最终为论文负责的都是作者本人。",
    "trad": "對，這正是最大的隱患之一。所以無論技術多麼先進，最終為論文負責的都是作者本人。"
   }
  ]
 },
 {
  "id": "l02_speak_read",
  "type": "single",
  "role": "news",
  "simp": "面对机遇与风险并存的局面，我们既不能盲目乐观，也不必过度恐慌。比较理性的做法是加快制定相关法律，提高算法的透明度，并加强公众的数字素养教育，以免技术在缺乏约束的情况下失控。归根到底，技术本身没有善恶，关键在于人类如何使用它。",
  "trad": "面對機遇與風險並存的局面，我們既不能盲目樂觀，也不必過度恐慌。比較理性的做法是加快制定相關法律，提高算法的透明度，並加強公眾的數字素養教育，以免技術在缺乏約束的情況下失控。歸根到底，技術本身沒有善惡，關鍵在於人類如何使用它。"
 },
 {
  "id": "l02_speak_model",
  "type": "single",
  "role": "female",
  "simp": "我不完全同意这种看法。人工智能确实会取代一些重复性的工作，比如流水线上的装配和简单的数据录入。但是，人工智能之所以强大，是因为它能高效处理数据，而不是因为它真正理解世界。那些需要创造力、同理心和复杂判断的工作，机器在短时间内很难胜任。倘若我们能不断学习新技能，就不必害怕被淘汰。在我看来，未来更可能的情况是人与机器分工合作，而不是机器完全取代人类。",
  "trad": "我不完全同意這種看法。人工智能確實會取代一些重複性的工作，比如流水線上的裝配和簡單的數據錄入。但是，人工智能之所以強大，是因為它能高效處理數據，而不是因為它真正理解世界。那些需要創造力、同理心和複雜判斷的工作，機器在短時間內很難勝任。倘若我們能不斷學習新技能，就不必害怕被淘汰。在我看來，未來更可能的情況是人與機器分工合作，而不是機器完全取代人類。"
 },
 {
  "id": "l02_write_model",
  "type": "single",
  "role": "male",
  "simp": "我认为人工智能既让学习变得更容易，也带来了新的隐患。一方面，它能以前所未有的速度回答问题、整理资料，帮助学生节省大量时间。另一方面，倘若学生把所有作业都交给机器完成，就会逐渐失去独立思考的能力。有些同学之所以成绩下降，正是因为过度依赖人工智能。因此，我们应当把它当作学习的助手，而不是让它取代自己的思考。使用时还要主动核对信息，以免被错误内容误导。只有合理使用，技术才能真正驱动我们进步。",
  "trad": "我認為人工智能既讓學習變得更容易，也帶來了新的隱患。一方面，它能以前所未有的速度回答問題、整理資料，幫助學生節省大量時間。另一方面，倘若學生把所有作業都交給機器完成，就會逐漸失去獨立思考的能力。有些同學之所以成績下降，正是因為過度依賴人工智能。因此，我們應當把它當作學習的助手，而不是讓它取代自己的思考。使用時還要主動核對信息，以免被錯誤內容誤導。只有合理使用，技術才能真正驅動我們進步。"
 },
 {
  "id": "l02_trans_model",
  "type": "single",
  "role": "male",
  "simp": "人工智能技术正以前所未有的速度改变世界。然而，倘若缺乏有效的监管，它就可能成为社会的隐患。",
  "trad": "人工智能技術正以前所未有的速度改變世界。然而，倘若缺乏有效的監管，它就可能成為社會的隱患。"
 },
 {
  "id": "l03_text",
  "type": "single",
  "role": "news",
  "simp": "近年来，一部描写普通家庭三代人命运的长篇小说意外走红，被改编成电视剧后更是引发了广泛共鸣。许多读者表示，书中人物的悲欢离合，仿佛就是自己家庭的缩影。一部没有离奇情节的作品，为何具有如此强大的感染力？作者在接受采访时透露，这部小说的构思长达十年。她走访了几十个家庭，记录下大量真实的生活细节，许多创作灵感都来自这些平凡的故事。所谓好作品，就是从真实生活中生长出来的作品，而不是闭门造车的产物。评论家认为，这部小说最成功之处在于人物塑造。作者用细腻的笔触刻画了一位坚韧的母亲：她不善言辞，却用一顿顿家常饭维系着整个家庭。这样的形象之所以动人，乃是因为它朴素而真实，让每位读者都能找到情感的寄托。当然，文学鉴赏离不开读者自身的体验。同样一段文字，有人读出了温情，有人读出了无奈，这正是文学的韵味所在。与其急于寻找标准答案，不如放慢脚步，在字里行间体会作者的用心。毕竟，每一次认真的阅读，都是一场与作者的对话。",
  "trad": "近年來，一部描寫普通家庭三代人命運的長篇小說意外走紅，被改編成電視劇後更是引發了廣泛共鳴。許多讀者表示，書中人物的悲歡離合，彷彿就是自己家庭的縮影。一部沒有離奇情節的作品，為何具有如此強大的感染力？作者在接受採訪時透露，這部小說的構思長達十年。她走訪了幾十個家庭，記錄下大量真實的生活細節，許多創作靈感都來自這些平凡的故事。所謂好作品，就是從真實生活中生長出來的作品，而不是閉門造車的產物。評論家認為，這部小說最成功之處在於人物塑造。作者用細膩的筆觸刻畫了一位堅韌的母親：她不善言辭，卻用一頓頓家常飯維繫著整個家庭。這樣的形象之所以動人，乃是因為它樸素而真實，讓每位讀者都能找到情感的寄託。當然，文學鑑賞離不開讀者自身的體驗。同樣一段文字，有人讀出了溫情，有人讀出了無奈，這正是文學的韻味所在。與其急於尋找標準答案，不如放慢腳步，在字裡行間體會作者的用心。畢竟，每一次認真的閱讀，都是一場與作者的對話。"
 },
 {
  "id": "l03_text_p1",
  "type": "single",
  "role": "news",
  "simp": "近年来，一部描写普通家庭三代人命运的长篇小说意外走红，被改编成电视剧后更是引发了广泛共鸣。许多读者表示，书中人物的悲欢离合，仿佛就是自己家庭的缩影。一部没有离奇情节的作品，为何具有如此强大的感染力？",
  "trad": "近年來，一部描寫普通家庭三代人命運的長篇小說意外走紅，被改編成電視劇後更是引發了廣泛共鳴。許多讀者表示，書中人物的悲歡離合，彷彿就是自己家庭的縮影。一部沒有離奇情節的作品，為何具有如此強大的感染力？"
 },
 {
  "id": "l03_text_p2",
  "type": "single",
  "role": "news",
  "simp": "作者在接受采访时透露，这部小说的构思长达十年。她走访了几十个家庭，记录下大量真实的生活细节，许多创作灵感都来自这些平凡的故事。所谓好作品，就是从真实生活中生长出来的作品，而不是闭门造车的产物。",
  "trad": "作者在接受採訪時透露，這部小說的構思長達十年。她走訪了幾十個家庭，記錄下大量真實的生活細節，許多創作靈感都來自這些平凡的故事。所謂好作品，就是從真實生活中生長出來的作品，而不是閉門造車的產物。"
 },
 {
  "id": "l03_text_p3",
  "type": "single",
  "role": "news",
  "simp": "评论家认为，这部小说最成功之处在于人物塑造。作者用细腻的笔触刻画了一位坚韧的母亲：她不善言辞，却用一顿顿家常饭维系着整个家庭。这样的形象之所以动人，乃是因为它朴素而真实，让每位读者都能找到情感的寄托。",
  "trad": "評論家認為，這部小說最成功之處在於人物塑造。作者用細膩的筆觸刻畫了一位堅韌的母親：她不善言辭，卻用一頓頓家常飯維繫著整個家庭。這樣的形象之所以動人，乃是因為它樸素而真實，讓每位讀者都能找到情感的寄託。"
 },
 {
  "id": "l03_text_p4",
  "type": "single",
  "role": "news",
  "simp": "当然，文学鉴赏离不开读者自身的体验。同样一段文字，有人读出了温情，有人读出了无奈，这正是文学的韵味所在。与其急于寻找标准答案，不如放慢脚步，在字里行间体会作者的用心。毕竟，每一次认真的阅读，都是一场与作者的对话。",
  "trad": "當然，文學鑑賞離不開讀者自身的體驗。同樣一段文字，有人讀出了溫情，有人讀出了無奈，這正是文學的韻味所在。與其急於尋找標準答案，不如放慢腳步，在字裡行間體會作者的用心。畢竟，每一次認真的閱讀，都是一場與作者的對話。"
 },
 {
  "id": "l03_v01",
  "type": "single",
  "role": "female",
  "simp": "构思",
  "trad": "構思"
 },
 {
  "id": "l03_v01_e1",
  "type": "single",
  "role": "female",
  "simp": "这篇小说构思巧妙，结尾出人意料。",
  "trad": "這篇小說構思巧妙，結尾出人意料。"
 },
 {
  "id": "l03_v01_e2",
  "type": "single",
  "role": "male",
  "simp": "设计师花了半年时间构思这座博物馆的外观。",
  "trad": "設計師花了半年時間構思這座博物館的外觀。"
 },
 {
  "id": "l03_v01_syn",
  "type": "single",
  "role": "female",
  "simp": "思考",
  "trad": "思考"
 },
 {
  "id": "l03_v02",
  "type": "single",
  "role": "male",
  "simp": "灵感",
  "trad": "靈感"
 },
 {
  "id": "l03_v02_e1",
  "type": "single",
  "role": "male",
  "simp": "这首歌的创作灵感来自一次海边旅行。",
  "trad": "這首歌的創作靈感來自一次海邊旅行。"
 },
 {
  "id": "l03_v02_e2",
  "type": "single",
  "role": "female",
  "simp": "散步常常能激发人的灵感。",
  "trad": "散步常常能激發人的靈感。"
 },
 {
  "id": "l03_v02_syn",
  "type": "single",
  "role": "female",
  "simp": "想法",
  "trad": "想法"
 },
 {
  "id": "l03_v03",
  "type": "single",
  "role": "female",
  "simp": "鉴赏",
  "trad": "鑑賞"
 },
 {
  "id": "l03_v03_e1",
  "type": "single",
  "role": "female",
  "simp": "这门课旨在提高学生的艺术鉴赏能力。",
  "trad": "這門課旨在提高學生的藝術鑑賞能力。"
 },
 {
  "id": "l03_v03_e2",
  "type": "single",
  "role": "male",
  "simp": "鉴赏古代书画需要深厚的历史知识。",
  "trad": "鑑賞古代書畫需要深厚的歷史知識。"
 },
 {
  "id": "l03_v03_syn",
  "type": "single",
  "role": "female",
  "simp": "欣赏",
  "trad": "欣賞"
 },
 {
  "id": "l03_v04",
  "type": "single",
  "role": "male",
  "simp": "韵味",
  "trad": "韻味"
 },
 {
  "id": "l03_v04_e1",
  "type": "single",
  "role": "male",
  "simp": "这首古诗语言简练，却富有韵味。",
  "trad": "這首古詩語言簡練，卻富有韻味。"
 },
 {
  "id": "l03_v04_e2",
  "type": "single",
  "role": "female",
  "simp": "老街的石板路和木门别有一番韵味。",
  "trad": "老街的石板路和木門別有一番韻味。"
 },
 {
  "id": "l03_v04_syn",
  "type": "single",
  "role": "female",
  "simp": "味道",
  "trad": "味道"
 },
 {
  "id": "l03_v05",
  "type": "single",
  "role": "female",
  "simp": "细腻",
  "trad": "細膩"
 },
 {
  "id": "l03_v05_e1",
  "type": "single",
  "role": "female",
  "simp": "这部电影对人物内心的描写非常细腻。",
  "trad": "這部電影對人物內心的描寫非常細膩。"
 },
 {
  "id": "l03_v05_e2",
  "type": "single",
  "role": "male",
  "simp": "她是一个情感细腻的人，很容易被小事感动。",
  "trad": "她是一個情感細膩的人，很容易被小事感動。"
 },
 {
  "id": "l03_v05_syn",
  "type": "single",
  "role": "female",
  "simp": "细致",
  "trad": "細緻"
 },
 {
  "id": "l03_v06",
  "type": "single",
  "role": "male",
  "simp": "塑造",
  "trad": "塑造"
 },
 {
  "id": "l03_v06_e1",
  "type": "single",
  "role": "male",
  "simp": "演员成功塑造了一位平凡而伟大的乡村教师。",
  "trad": "演員成功塑造了一位平凡而偉大的鄉村教師。"
 },
 {
  "id": "l03_v06_e2",
  "type": "single",
  "role": "female",
  "simp": "家庭环境对孩子性格的塑造影响很大。",
  "trad": "家庭環境對孩子性格的塑造影響很大。"
 },
 {
  "id": "l03_v06_syn",
  "type": "single",
  "role": "female",
  "simp": "创造",
  "trad": "創造"
 },
 {
  "id": "l03_v07",
  "type": "single",
  "role": "female",
  "simp": "共鸣",
  "trad": "共鳴"
 },
 {
  "id": "l03_v07_e1",
  "type": "single",
  "role": "female",
  "simp": "这篇文章写出了年轻人的心声，引起了广泛共鸣。",
  "trad": "這篇文章寫出了年輕人的心聲，引起了廣泛共鳴。"
 },
 {
  "id": "l03_v07_e2",
  "type": "single",
  "role": "male",
  "simp": "好的音乐能让不同文化背景的人产生共鸣。",
  "trad": "好的音樂能讓不同文化背景的人產生共鳴。"
 },
 {
  "id": "l03_v07_syn",
  "type": "single",
  "role": "female",
  "simp": "同感",
  "trad": "同感"
 },
 {
  "id": "l03_v08",
  "type": "single",
  "role": "male",
  "simp": "感染力",
  "trad": "感染力"
 },
 {
  "id": "l03_v08_e1",
  "type": "single",
  "role": "male",
  "simp": "他的演讲富有感染力，台下观众热泪盈眶。",
  "trad": "他的演講富有感染力，台下觀眾熱淚盈眶。"
 },
 {
  "id": "l03_v08_e2",
  "type": "single",
  "role": "female",
  "simp": "真实的故事往往比虚构的情节更有感染力。",
  "trad": "真實的故事往往比虛構的情節更有感染力。"
 },
 {
  "id": "l03_v08_syn",
  "type": "single",
  "role": "female",
  "simp": "吸引力",
  "trad": "吸引力"
 },
 {
  "id": "l03_g1_e1",
  "type": "single",
  "role": "female",
  "simp": "所谓“过犹不及”，就是说做得过头和做得不够一样不好。",
  "trad": "所謂「過猶不及」，就是說做得過頭和做得不夠一樣不好。"
 },
 {
  "id": "l03_g1_e2",
  "type": "single",
  "role": "male",
  "simp": "所谓经典，就是每次重读都有新发现的作品。",
  "trad": "所謂經典，就是每次重讀都有新發現的作品。"
 },
 {
  "id": "l03_g1_e3",
  "type": "single",
  "role": "female",
  "simp": "他那些所谓的“独家秘诀”，其实谁都知道。",
  "trad": "他那些所謂的「獨家秘訣」，其實誰都知道。"
 },
 {
  "id": "l03_g2_e1",
  "type": "single",
  "role": "female",
  "simp": "与其抱怨环境，不如努力改变自己。",
  "trad": "與其抱怨環境，不如努力改變自己。"
 },
 {
  "id": "l03_g2_e2",
  "type": "single",
  "role": "male",
  "simp": "与其看电影改编，还不如直接读原著。",
  "trad": "與其看電影改編，還不如直接讀原著。"
 },
 {
  "id": "l03_g2_e3",
  "type": "single",
  "role": "female",
  "simp": "与其在网上争论不休，我们何不坐下来好好谈谈？",
  "trad": "與其在網上爭論不休，我們何不坐下來好好談談？"
 },
 {
  "id": "l03_g3_e1",
  "type": "single",
  "role": "female",
  "simp": "失败乃成功之母。",
  "trad": "失敗乃成功之母。"
 },
 {
  "id": "l03_g3_e2",
  "type": "single",
  "role": "male",
  "simp": "此乃本次改革的关键所在。",
  "trad": "此乃本次改革的關鍵所在。"
 },
 {
  "id": "l03_g3_e3",
  "type": "single",
  "role": "female",
  "simp": "这部作品之所以经久不衰，乃是因为它写出了人性的共通之处。",
  "trad": "這部作品之所以經久不衰，乃是因為它寫出了人性的共通之處。"
 },
 {
  "id": "l03_listen_lec",
  "type": "single",
  "role": "news",
  "simp": "本报讯，第十届全国青年文学奖昨晚在北京揭晓。获奖作品题材广泛，既有描写乡村变迁的长篇小说，也有关注城市青年精神世界的诗歌。评委会表示，今年的参评作品数量创历届之最，其中不少作者是在校大学生。一位评委指出，获奖作品的共同特点是真诚，它们没有刻意追求华丽的语言，而是用细腻的观察打动读者。",
  "trad": "本報訊，第十屆全國青年文學獎昨晚在北京揭曉。獲獎作品題材廣泛，既有描寫鄉村變遷的長篇小說，也有關注城市青年精神世界的詩歌。評委會表示，今年的參評作品數量創歷屆之最，其中不少作者是在校大學生。一位評委指出，獲獎作品的共同特點是真誠，它們沒有刻意追求華麗的語言，而是用細膩的觀察打動讀者。"
 },
 {
  "id": "l03_listen_dlg",
  "type": "dialogue",
  "lines": [
   {
    "role": "female",
    "simp": "张老师，您的新书很受欢迎。请问您创作时的灵感通常从哪里来？",
    "trad": "張老師，您的新書很受歡迎。請問您創作時的靈感通常從哪裡來？"
   },
   {
    "role": "male",
    "simp": "大多来自日常生活。我习惯随身带一个本子，看到有意思的人和事就记下来。",
    "trad": "大多來自日常生活。我習慣隨身帶一個本子，看到有意思的人和事就記下來。"
   },
   {
    "role": "female",
    "simp": "那您会提前构思好整个故事吗？",
    "trad": "那您會提前構思好整個故事嗎？"
   },
   {
    "role": "male",
    "simp": "会有一个大概的框架，但人物常常会“自己走路”，写着写着就和最初的设想不一样了。",
    "trad": "會有一個大概的框架，但人物常常會「自己走路」，寫著寫著就和最初的設想不一樣了。"
   },
   {
    "role": "female",
    "simp": "有读者说，书里的父亲形象让他们想起了自己的爸爸。",
    "trad": "有讀者說，書裡的父親形象讓他們想起了自己的爸爸。"
   },
   {
    "role": "male",
    "simp": "这是我最高兴听到的话。塑造人物时，我尽量不去美化，而是写出他的缺点和矛盾。",
    "trad": "這是我最高興聽到的話。塑造人物時，我盡量不去美化，而是寫出他的缺點和矛盾。"
   },
   {
    "role": "female",
    "simp": "对想学写作的年轻人，您有什么建议？",
    "trad": "對想學寫作的年輕人，您有什麼建議？"
   },
   {
    "role": "male",
    "simp": "与其一开始就追求华丽的文字，不如多读、多观察，先学会真诚地表达。",
    "trad": "與其一開始就追求華麗的文字，不如多讀、多觀察，先學會真誠地表達。"
   }
  ]
 },
 {
  "id": "l03_speak_read",
  "type": "single",
  "role": "news",
  "simp": "当然，文学鉴赏离不开读者自身的体验。同样一段文字，有人读出了温情，有人读出了无奈，这正是文学的韵味所在。与其急于寻找标准答案，不如放慢脚步，在字里行间体会作者的用心。毕竟，每一次认真的阅读，都是一场与作者的对话。",
  "trad": "當然，文學鑑賞離不開讀者自身的體驗。同樣一段文字，有人讀出了溫情，有人讀出了無奈，這正是文學的韻味所在。與其急於尋找標準答案，不如放慢腳步，在字裡行間體會作者的用心。畢竟，每一次認真的閱讀，都是一場與作者的對話。"
 },
 {
  "id": "l03_speak_model",
  "type": "single",
  "role": "female",
  "simp": "我想介绍的是电影《寻梦环游记》。这部电影构思非常巧妙，它通过一个小男孩的冒险，讲述了家人之间的爱与记忆。影片塑造的每个人物都很立体，尤其是那位一直被家人误解的曾祖父，让我非常感动。导演用细腻的画面和音乐表现亲情，最后一幕总能让观众产生强烈的共鸣。在我看来，所谓好作品，就是能让不同国家的观众都流下眼泪的作品。它的感染力恰恰来自最朴素的情感。",
  "trad": "我想介紹的是電影《尋夢環遊記》。這部電影構思非常巧妙，它通過一個小男孩的冒險，講述了家人之間的愛與記憶。影片塑造的每個人物都很立體，尤其是那位一直被家人誤解的曾祖父，讓我非常感動。導演用細膩的畫面和音樂表現親情，最後一幕總能讓觀眾產生強烈的共鳴。在我看來，所謂好作品，就是能讓不同國家的觀眾都流下眼淚的作品。它的感染力恰恰來自最樸素的情感。"
 },
 {
  "id": "l03_write_model",
  "type": "single",
  "role": "male",
  "simp": "我认为经典作品并没有过时，它和网络文学各有价值。网络文学节奏快、形式新，很容易吸引年轻读者；而经典作品经过时间的检验，语言更有韵味，人物塑造也更加深刻。所谓经典，就是每个时代的读者都能从中产生共鸣的作品。比如《红楼梦》中的人物，至今仍有强大的感染力。当然，我们也不必轻视网络文学，其中同样不乏优秀之作。与其争论谁更好，不如提高自己的鉴赏能力，在广泛阅读中发现真正打动自己的文字。阅读乃是一生的功课。",
  "trad": "我認為經典作品並沒有過時，它和網絡文學各有價值。網絡文學節奏快、形式新，很容易吸引年輕讀者；而經典作品經過時間的檢驗，語言更有韻味，人物塑造也更加深刻。所謂經典，就是每個時代的讀者都能從中產生共鳴的作品。比如《紅樓夢》中的人物，至今仍有強大的感染力。當然，我們也不必輕視網絡文學，其中同樣不乏優秀之作。與其爭論誰更好，不如提高自己的鑑賞能力，在廣泛閱讀中發現真正打動自己的文字。閱讀乃是一生的功課。"
 },
 {
  "id": "l03_trans_model",
  "type": "single",
  "role": "male",
  "simp": "好的作品并不需要华丽的语言。只有真实而细腻的细节，才能引起读者的共鸣。",
  "trad": "好的作品並不需要華麗的語言。只有真實而細膩的細節，才能引起讀者的共鳴。"
 },
 {
  "id": "l04_text",
  "type": "single",
  "role": "news",
  "simp": "在奥运赛场上，运动员们为了刷新纪录、挑战人类体能的极限，常常要付出常人难以想象的努力。一位游泳冠军曾透露，备战期间她一连三年没有回家过年，每天训练超过六个小时。正是这种顽强拼搏的精神，让无数观众热血沸腾。然而，竞技体育的成功离不开科学训练。教练们发现，一味增加训练量反而容易造成伤病，使运动员的身体被过度透支。如今，越来越多的队伍引入运动医学和数据分析，根据每个人的身体状况制订计划，让“苦练”变成“巧练”。体育精神也在深刻影响着普通人的生活。如今，许多城市居民下班后结伴跑步、打球，周末参加马拉松已成为一种时尚。别说年轻人，连六七十岁的老人也加入了健身的行列。在团队运动中，队友之间培养起来的默契，往往会延续到工作和生活中。当然，坚持运动需要毅力。即便只是每天快走半小时，也很难做到风雨无阻。专家建议，运动应当量力而行，与其盲目追求高强度，不如培养长期的兴趣。毕竟，体育的意义不只在于赢得比赛，更在于让每个人都能享受健康与快乐。",
  "trad": "在奧運賽場上，運動員們為了刷新紀錄、挑戰人類體能的極限，常常要付出常人難以想像的努力。一位游泳冠軍曾透露，備戰期間她一連三年沒有回家過年，每天訓練超過六個小時。正是這種頑強拼搏的精神，讓無數觀眾熱血沸騰。然而，競技體育的成功離不開科學訓練。教練們發現，一味增加訓練量反而容易造成傷病，使運動員的身體被過度透支。如今，越來越多的隊伍引入運動醫學和數據分析，根據每個人的身體狀況制訂計劃，讓「苦練」變成「巧練」。體育精神也在深刻影響著普通人的生活。如今，許多城市居民下班後結伴跑步、打球，週末參加馬拉松已成為一種時尚。別說年輕人，連六七十歲的老人也加入了健身的行列。在團隊運動中，隊友之間培養起來的默契，往往會延續到工作和生活中。當然，堅持運動需要毅力。即便只是每天快走半小時，也很難做到風雨無阻。專家建議，運動應當量力而行，與其盲目追求高強度，不如培養長期的興趣。畢竟，體育的意義不只在於贏得比賽，更在於讓每個人都能享受健康與快樂。"
 },
 {
  "id": "l04_text_p1",
  "type": "single",
  "role": "news",
  "simp": "在奥运赛场上，运动员们为了刷新纪录、挑战人类体能的极限，常常要付出常人难以想象的努力。一位游泳冠军曾透露，备战期间她一连三年没有回家过年，每天训练超过六个小时。正是这种顽强拼搏的精神，让无数观众热血沸腾。",
  "trad": "在奧運賽場上，運動員們為了刷新紀錄、挑戰人類體能的極限，常常要付出常人難以想像的努力。一位游泳冠軍曾透露，備戰期間她一連三年沒有回家過年，每天訓練超過六個小時。正是這種頑強拼搏的精神，讓無數觀眾熱血沸騰。"
 },
 {
  "id": "l04_text_p2",
  "type": "single",
  "role": "news",
  "simp": "然而，竞技体育的成功离不开科学训练。教练们发现，一味增加训练量反而容易造成伤病，使运动员的身体被过度透支。如今，越来越多的队伍引入运动医学和数据分析，根据每个人的身体状况制订计划，让“苦练”变成“巧练”。",
  "trad": "然而，競技體育的成功離不開科學訓練。教練們發現，一味增加訓練量反而容易造成傷病，使運動員的身體被過度透支。如今，越來越多的隊伍引入運動醫學和數據分析，根據每個人的身體狀況制訂計劃，讓「苦練」變成「巧練」。"
 },
 {
  "id": "l04_text_p3",
  "type": "single",
  "role": "news",
  "simp": "体育精神也在深刻影响着普通人的生活。如今，许多城市居民下班后结伴跑步、打球，周末参加马拉松已成为一种时尚。别说年轻人，连六七十岁的老人也加入了健身的行列。在团队运动中，队友之间培养起来的默契，往往会延续到工作和生活中。",
  "trad": "體育精神也在深刻影響著普通人的生活。如今，許多城市居民下班後結伴跑步、打球，週末參加馬拉松已成為一種時尚。別說年輕人，連六七十歲的老人也加入了健身的行列。在團隊運動中，隊友之間培養起來的默契，往往會延續到工作和生活中。"
 },
 {
  "id": "l04_text_p4",
  "type": "single",
  "role": "news",
  "simp": "当然，坚持运动需要毅力。即便只是每天快走半小时，也很难做到风雨无阻。专家建议，运动应当量力而行，与其盲目追求高强度，不如培养长期的兴趣。毕竟，体育的意义不只在于赢得比赛，更在于让每个人都能享受健康与快乐。",
  "trad": "當然，堅持運動需要毅力。即便只是每天快走半小時，也很難做到風雨無阻。專家建議，運動應當量力而行，與其盲目追求高強度，不如培養長期的興趣。畢竟，體育的意義不只在於贏得比賽，更在於讓每個人都能享受健康與快樂。"
 },
 {
  "id": "l04_v01",
  "type": "single",
  "role": "female",
  "simp": "拼搏",
  "trad": "拼搏"
 },
 {
  "id": "l04_v01_e1",
  "type": "single",
  "role": "female",
  "simp": "中国女排顽强拼搏，最终赢得了冠军。",
  "trad": "中國女排頑強拼搏，最終贏得了冠軍。"
 },
 {
  "id": "l04_v01_e2",
  "type": "single",
  "role": "male",
  "simp": "年轻人应该趁着年轻多拼搏几年。",
  "trad": "年輕人應該趁著年輕多拼搏幾年。"
 },
 {
  "id": "l04_v01_syn",
  "type": "single",
  "role": "female",
  "simp": "奋斗",
  "trad": "奮鬥"
 },
 {
  "id": "l04_v02",
  "type": "single",
  "role": "male",
  "simp": "体能",
  "trad": "體能"
 },
 {
  "id": "l04_v02_e1",
  "type": "single",
  "role": "male",
  "simp": "这支球队下半场明显体能下降。",
  "trad": "這支球隊下半場明顯體能下降。"
 },
 {
  "id": "l04_v02_e2",
  "type": "single",
  "role": "female",
  "simp": "新兵入伍后首先要进行三个月的体能训练。",
  "trad": "新兵入伍後首先要進行三個月的體能訓練。"
 },
 {
  "id": "l04_v02_syn",
  "type": "single",
  "role": "female",
  "simp": "体力",
  "trad": "體力"
 },
 {
  "id": "l04_v03",
  "type": "single",
  "role": "female",
  "simp": "竞技",
  "trad": "競技"
 },
 {
  "id": "l04_v03_e1",
  "type": "single",
  "role": "female",
  "simp": "竞技体育追求更高、更快、更强。",
  "trad": "競技體育追求更高、更快、更強。"
 },
 {
  "id": "l04_v03_e2",
  "type": "single",
  "role": "male",
  "simp": "赛前一周，运动员调整到了最佳竞技状态。",
  "trad": "賽前一週，運動員調整到了最佳競技狀態。"
 },
 {
  "id": "l04_v03_syn",
  "type": "single",
  "role": "female",
  "simp": "比赛",
  "trad": "比賽"
 },
 {
  "id": "l04_v04",
  "type": "single",
  "role": "male",
  "simp": "毅力",
  "trad": "毅力"
 },
 {
  "id": "l04_v04_e1",
  "type": "single",
  "role": "male",
  "simp": "他凭着惊人的毅力坚持康复训练，重新站了起来。",
  "trad": "他憑著驚人的毅力堅持康復訓練，重新站了起來。"
 },
 {
  "id": "l04_v04_e2",
  "type": "single",
  "role": "female",
  "simp": "学习外语不仅需要方法，更需要毅力。",
  "trad": "學習外語不僅需要方法，更需要毅力。"
 },
 {
  "id": "l04_v04_syn",
  "type": "single",
  "role": "female",
  "simp": "耐心",
  "trad": "耐心"
 },
 {
  "id": "l04_v05",
  "type": "single",
  "role": "female",
  "simp": "透支",
  "trad": "透支"
 },
 {
  "id": "l04_v05_e1",
  "type": "single",
  "role": "female",
  "simp": "长期熬夜加班，是在透支自己的健康。",
  "trad": "長期熬夜加班，是在透支自己的健康。"
 },
 {
  "id": "l04_v05_e2",
  "type": "single",
  "role": "male",
  "simp": "他的信用卡已经透支了好几个月。",
  "trad": "他的信用卡已經透支了好幾個月。"
 },
 {
  "id": "l04_v05_syn",
  "type": "single",
  "role": "female",
  "simp": "消耗",
  "trad": "消耗"
 },
 {
  "id": "l04_v06",
  "type": "single",
  "role": "male",
  "simp": "极限",
  "trad": "極限"
 },
 {
  "id": "l04_v06_e1",
  "type": "single",
  "role": "male",
  "simp": "马拉松最后五公里，是对身体极限的考验。",
  "trad": "馬拉松最後五公里，是對身體極限的考驗。"
 },
 {
  "id": "l04_v06_e2",
  "type": "single",
  "role": "female",
  "simp": "攀岩、跳伞等极限运动越来越受年轻人欢迎。",
  "trad": "攀岩、跳傘等極限運動越來越受年輕人歡迎。"
 },
 {
  "id": "l04_v06_syn",
  "type": "single",
  "role": "female",
  "simp": "界限",
  "trad": "界限"
 },
 {
  "id": "l04_v07",
  "type": "single",
  "role": "female",
  "simp": "默契",
  "trad": "默契"
 },
 {
  "id": "l04_v07_e1",
  "type": "single",
  "role": "female",
  "simp": "两名球员配合默契，打出了一次漂亮的进攻。",
  "trad": "兩名球員配合默契，打出了一次漂亮的進攻。"
 },
 {
  "id": "l04_v07_e2",
  "type": "single",
  "role": "male",
  "simp": "多年的合作让他们之间形成了一种默契。",
  "trad": "多年的合作讓他們之間形成了一種默契。"
 },
 {
  "id": "l04_v07_syn",
  "type": "single",
  "role": "female",
  "simp": "配合",
  "trad": "配合"
 },
 {
  "id": "l04_v08",
  "type": "single",
  "role": "male",
  "simp": "刷新",
  "trad": "刷新"
 },
 {
  "id": "l04_v08_e1",
  "type": "single",
  "role": "male",
  "simp": "她以三分零二秒的成绩刷新了世界纪录。",
  "trad": "她以三分零二秒的成績刷新了世界紀錄。"
 },
 {
  "id": "l04_v08_e2",
  "type": "single",
  "role": "female",
  "simp": "这次旅行彻底刷新了我对沙漠的认识。",
  "trad": "這次旅行徹底刷新了我對沙漠的認識。"
 },
 {
  "id": "l04_v08_syn",
  "type": "single",
  "role": "female",
  "simp": "打破",
  "trad": "打破"
 },
 {
  "id": "l04_g1_e1",
  "type": "single",
  "role": "female",
  "simp": "这道题别说小学生，连大学老师都要想半天。",
  "trad": "這道題別說小學生，連大學老師都要想半天。"
 },
 {
  "id": "l04_g1_e2",
  "type": "single",
  "role": "male",
  "simp": "他忙得别说看电影，连吃饭的时间都没有。",
  "trad": "他忙得別說看電影，連吃飯的時間都沒有。"
 },
 {
  "id": "l04_g1_e3",
  "type": "single",
  "role": "female",
  "simp": "这种专业术语，连本专业的学生都不一定懂，别说普通读者了。",
  "trad": "這種專業術語，連本專業的學生都不一定懂，別說普通讀者了。"
 },
 {
  "id": "l04_g2_e1",
  "type": "single",
  "role": "female",
  "simp": "即便下雨，比赛也照常进行。",
  "trad": "即便下雨，比賽也照常進行。"
 },
 {
  "id": "l04_g2_e2",
  "type": "single",
  "role": "male",
  "simp": "即便是世界冠军，也有状态不好的时候。",
  "trad": "即便是世界冠軍，也有狀態不好的時候。"
 },
 {
  "id": "l04_g2_e3",
  "type": "single",
  "role": "female",
  "simp": "即便这次没能获胜，你也不必太灰心，对吗？",
  "trad": "即便這次沒能獲勝，你也不必太灰心，對嗎？"
 },
 {
  "id": "l04_g3_e1",
  "type": "single",
  "role": "female",
  "simp": "他一连三天都在实验室工作到深夜。",
  "trad": "他一連三天都在實驗室工作到深夜。"
 },
 {
  "id": "l04_g3_e2",
  "type": "single",
  "role": "male",
  "simp": "这支球队一连赢了五场比赛。",
  "trad": "這支球隊一連贏了五場比賽。"
 },
 {
  "id": "l04_g3_e3",
  "type": "single",
  "role": "female",
  "simp": "外面一连下了一个星期的雨，衣服都晒不干。",
  "trad": "外面一連下了一個星期的雨，衣服都曬不乾。"
 },
 {
  "id": "l04_listen_lec",
  "type": "single",
  "role": "news",
  "simp": "本台消息，国家体育总局近日发布报告显示，我国经常参加体育锻炼的人数已超过五亿，比十年前增长了近一倍。报告指出，跑步、健步走和羽毛球是最受欢迎的三项运动，而六十岁以上的老年人群体增长速度最快。专家提醒，大众健身应量力而行，运动前要充分热身，以免造成运动损伤。",
  "trad": "本台消息，國家體育總局近日發布報告顯示，我國經常參加體育鍛鍊的人數已超過五億，比十年前增長了近一倍。報告指出，跑步、健步走和羽毛球是最受歡迎的三項運動，而六十歲以上的老年人群體增長速度最快。專家提醒，大眾健身應量力而行，運動前要充分熱身，以免造成運動損傷。"
 },
 {
  "id": "l04_listen_dlg",
  "type": "dialogue",
  "lines": [
   {
    "role": "female",
    "simp": "刘教练，您的队员这次一连赢了四场比赛，有什么秘诀吗？",
    "trad": "劉教練，您的隊員這次一連贏了四場比賽，有什麼秘訣嗎？"
   },
   {
    "role": "male",
    "simp": "秘诀谈不上。我们这个赛季特别重视体能储备，所以下半场队员们才不会体力不支。",
    "trad": "秘訣談不上。我們這個賽季特別重視體能儲備，所以下半場隊員們才不會體力不支。"
   },
   {
    "role": "female",
    "simp": "听说您很少让队员加练，这和很多人的想象不一样。",
    "trad": "聽說您很少讓隊員加練，這和很多人的想像不一樣。"
   },
   {
    "role": "male",
    "simp": "训练不是越多越好。过度训练只会透支身体，真正需要的是科学安排和充分休息。",
    "trad": "訓練不是越多越好。過度訓練只會透支身體，真正需要的是科學安排和充分休息。"
   },
   {
    "role": "female",
    "simp": "队员之间的配合看起来非常默契。",
    "trad": "隊員之間的配合看起來非常默契。"
   },
   {
    "role": "male",
    "simp": "这是长期磨合的结果。平时我们会一起吃饭、一起看比赛录像，彼此非常了解。",
    "trad": "這是長期磨合的結果。平時我們會一起吃飯、一起看比賽錄像，彼此非常了解。"
   },
   {
    "role": "female",
    "simp": "下个月就是总决赛了，您对队员有什么期待？",
    "trad": "下個月就是總決賽了，您對隊員有什麼期待？"
   },
   {
    "role": "male",
    "simp": "即便输了比赛，也要拼到最后一分钟。只要尽了全力，就没有遗憾。",
    "trad": "即便輸了比賽，也要拼到最後一分鐘。只要盡了全力，就沒有遺憾。"
   }
  ]
 },
 {
  "id": "l04_speak_read",
  "type": "single",
  "role": "news",
  "simp": "当然，坚持运动需要毅力。即便只是每天快走半小时，也很难做到风雨无阻。专家建议，运动应当量力而行，与其盲目追求高强度，不如培养长期的兴趣。毕竟，体育的意义不只在于赢得比赛，更在于让每个人都能享受健康与快乐。",
  "trad": "當然，堅持運動需要毅力。即便只是每天快走半小時，也很難做到風雨無阻。專家建議，運動應當量力而行，與其盲目追求高強度，不如培養長期的興趣。畢竟，體育的意義不只在於贏得比賽，更在於讓每個人都能享受健康與快樂。"
 },
 {
  "id": "l04_speak_model",
  "type": "single",
  "role": "female",
  "simp": "我认为体育运动对年轻人最大的意义，是培养坚持的毅力。上大学以后，我加入了学校的篮球队。刚开始训练时，我的体能很差，别说完整地打一场比赛，连跑十圈都很困难。但是教练告诉我们，即便进步很慢，也不能轻易放弃。一个学期下来，我不仅身体变好了，还和队友培养出了很好的默契。更重要的是，在不断挑战自己极限的过程中，我学会了拼搏。这种精神对我的学习和生活都有很大的帮助。",
  "trad": "我認為體育運動對年輕人最大的意義，是培養堅持的毅力。上大學以後，我加入了學校的籃球隊。剛開始訓練時，我的體能很差，別說完整地打一場比賽，連跑十圈都很困難。但是教練告訴我們，即便進步很慢，也不能輕易放棄。一個學期下來，我不僅身體變好了，還和隊友培養出了很好的默契。更重要的是，在不斷挑戰自己極限的過程中，我學會了拼搏。這種精神對我的學習和生活都有很大的幫助。"
 },
 {
  "id": "l04_write_model",
  "type": "single",
  "role": "male",
  "simp": "在我看来，体育的魅力不仅在于成绩，更在于参与的过程。竞技体育当然重视结果，运动员们为了刷新纪录，常常一连几年刻苦训练，不断挑战身体的极限。然而，真正打动人心的，往往是赛场上那份永不放弃的拼搏精神。即便最终没有拿到奖牌，那些拼到最后一刻的运动员同样值得尊敬。对于普通人来说，运动更是一种生活方式。别说参加比赛，连每天坚持锻炼都需要很强的毅力。在团队运动中，队友之间建立起来的默契与信任，也是比成绩更宝贵的收获。",
  "trad": "在我看來，體育的魅力不僅在於成績，更在於參與的過程。競技體育當然重視結果，運動員們為了刷新紀錄，常常一連幾年刻苦訓練，不斷挑戰身體的極限。然而，真正打動人心的，往往是賽場上那份永不放棄的拼搏精神。即便最終沒有拿到獎牌，那些拼到最後一刻的運動員同樣值得尊敬。對於普通人來說，運動更是一種生活方式。別說參加比賽，連每天堅持鍛鍊都需要很強的毅力。在團隊運動中，隊友之間建立起來的默契與信任，也是比成績更寶貴的收穫。"
 },
 {
  "id": "l04_trans_model",
  "type": "single",
  "role": "male",
  "simp": "即便没有获得奖牌，运动员们拼搏到最后一刻的精神仍然令人敬佩。",
  "trad": "即便沒有獲得獎牌，運動員們拼搏到最後一刻的精神仍然令人敬佩。"
 },
 {
  "id": "l05_text",
  "type": "single",
  "role": "news",
  "simp": "在快节奏的现代社会，焦虑似乎成了许多年轻人的“标配”。工作压力、人际关系和对未来的不确定，让不少人长期处于紧绷状态。有调查显示，近四成大学生表示自己经常失眠，白天也越发难以集中注意力。心理学家指出，负面情绪本身并不可怕，可怕的是长期压抑而不加处理。有些人习惯把烦恼藏在心里，表面上若无其事，内心却越来越疲惫，严重时甚至可能发展为抑郁。还有一些人总拿自己和别人比较，久而久之便产生了自卑心理。那么，该如何调节情绪呢？首先，要找到合适的方式宣泄情绪，比如运动、写日记或听音乐。其次，不妨向信任的朋友或家人倾诉。很多人在把心事说出来的那一刻，不由得松了一口气。必要时，寻求专业的心理咨询也是明智的选择。当然，情绪管理并不意味着永远保持快乐。话又说回来，适度的焦虑反而能促使我们提前做好准备。真正健康的心态，是能够接纳自己的各种情绪，以平和的态度面对生活中的起伏。时间和自我理解，往往是治愈心灵最好的良药。",
  "trad": "在快節奏的現代社會，焦慮似乎成了許多年輕人的「標配」。工作壓力、人際關係和對未來的不確定，讓不少人長期處於緊繃狀態。有調查顯示，近四成大學生表示自己經常失眠，白天也越發難以集中注意力。心理學家指出，負面情緒本身並不可怕，可怕的是長期壓抑而不加處理。有些人習慣把煩惱藏在心裡，表面上若無其事，內心卻越來越疲憊，嚴重時甚至可能發展為抑鬱。還有一些人總拿自己和別人比較，久而久之便產生了自卑心理。那麼，該如何調節情緒呢？首先，要找到合適的方式宣洩情緒，比如運動、寫日記或聽音樂。其次，不妨向信任的朋友或家人傾訴。很多人在把心事說出來的那一刻，不由得鬆了一口氣。必要時，尋求專業的心理諮詢也是明智的選擇。當然，情緒管理並不意味著永遠保持快樂。話又說回來，適度的焦慮反而能促使我們提前做好準備。真正健康的心態，是能夠接納自己的各種情緒，以平和的態度面對生活中的起伏。時間和自我理解，往往是治癒心靈最好的良藥。"
 },
 {
  "id": "l05_text_p1",
  "type": "single",
  "role": "news",
  "simp": "在快节奏的现代社会，焦虑似乎成了许多年轻人的“标配”。工作压力、人际关系和对未来的不确定，让不少人长期处于紧绷状态。有调查显示，近四成大学生表示自己经常失眠，白天也越发难以集中注意力。",
  "trad": "在快節奏的現代社會，焦慮似乎成了許多年輕人的「標配」。工作壓力、人際關係和對未來的不確定，讓不少人長期處於緊繃狀態。有調查顯示，近四成大學生表示自己經常失眠，白天也越發難以集中注意力。"
 },
 {
  "id": "l05_text_p2",
  "type": "single",
  "role": "news",
  "simp": "心理学家指出，负面情绪本身并不可怕，可怕的是长期压抑而不加处理。有些人习惯把烦恼藏在心里，表面上若无其事，内心却越来越疲惫，严重时甚至可能发展为抑郁。还有一些人总拿自己和别人比较，久而久之便产生了自卑心理。",
  "trad": "心理學家指出，負面情緒本身並不可怕，可怕的是長期壓抑而不加處理。有些人習慣把煩惱藏在心裡，表面上若無其事，內心卻越來越疲憊，嚴重時甚至可能發展為抑鬱。還有一些人總拿自己和別人比較，久而久之便產生了自卑心理。"
 },
 {
  "id": "l05_text_p3",
  "type": "single",
  "role": "news",
  "simp": "那么，该如何调节情绪呢？首先，要找到合适的方式宣泄情绪，比如运动、写日记或听音乐。其次，不妨向信任的朋友或家人倾诉。很多人在把心事说出来的那一刻，不由得松了一口气。必要时，寻求专业的心理咨询也是明智的选择。",
  "trad": "那麼，該如何調節情緒呢？首先，要找到合適的方式宣洩情緒，比如運動、寫日記或聽音樂。其次，不妨向信任的朋友或家人傾訴。很多人在把心事說出來的那一刻，不由得鬆了一口氣。必要時，尋求專業的心理諮詢也是明智的選擇。"
 },
 {
  "id": "l05_text_p4",
  "type": "single",
  "role": "news",
  "simp": "当然，情绪管理并不意味着永远保持快乐。话又说回来，适度的焦虑反而能促使我们提前做好准备。真正健康的心态，是能够接纳自己的各种情绪，以平和的态度面对生活中的起伏。时间和自我理解，往往是治愈心灵最好的良药。",
  "trad": "當然，情緒管理並不意味著永遠保持快樂。話又說回來，適度的焦慮反而能促使我們提前做好準備。真正健康的心態，是能夠接納自己的各種情緒，以平和的態度面對生活中的起伏。時間和自我理解，往往是治癒心靈最好的良藥。"
 },
 {
  "id": "l05_v01",
  "type": "single",
  "role": "female",
  "simp": "焦虑",
  "trad": "焦慮"
 },
 {
  "id": "l05_v01_e1",
  "type": "single",
  "role": "female",
  "simp": "毕业季临近，不少学生陷入了求职焦虑。",
  "trad": "畢業季臨近，不少學生陷入了求職焦慮。"
 },
 {
  "id": "l05_v01_e2",
  "type": "single",
  "role": "male",
  "simp": "适当运动有助于缓解焦虑情绪。",
  "trad": "適當運動有助於緩解焦慮情緒。"
 },
 {
  "id": "l05_v01_syn",
  "type": "single",
  "role": "female",
  "simp": "紧张",
  "trad": "緊張"
 },
 {
  "id": "l05_v02",
  "type": "single",
  "role": "male",
  "simp": "压抑",
  "trad": "壓抑"
 },
 {
  "id": "l05_v02_e1",
  "type": "single",
  "role": "male",
  "simp": "长期压抑自己的真实感受，对身心健康都不利。",
  "trad": "長期壓抑自己的真實感受，對身心健康都不利。"
 },
 {
  "id": "l05_v02_e2",
  "type": "single",
  "role": "female",
  "simp": "会议室里的气氛十分压抑，没有人愿意先开口。",
  "trad": "會議室裡的氣氛十分壓抑，沒有人願意先開口。"
 },
 {
  "id": "l05_v02_syn",
  "type": "single",
  "role": "female",
  "simp": "克制",
  "trad": "克制"
 },
 {
  "id": "l05_v03",
  "type": "single",
  "role": "female",
  "simp": "宣泄",
  "trad": "宣洩"
 },
 {
  "id": "l05_v03_e1",
  "type": "single",
  "role": "female",
  "simp": "写日记是一种健康的宣泄方式。",
  "trad": "寫日記是一種健康的宣洩方式。"
 },
 {
  "id": "l05_v03_e2",
  "type": "single",
  "role": "male",
  "simp": "心理咨询师鼓励来访者把情绪合理地宣泄出来。",
  "trad": "心理諮詢師鼓勵來訪者把情緒合理地宣洩出來。"
 },
 {
  "id": "l05_v03_syn",
  "type": "single",
  "role": "female",
  "simp": "发泄",
  "trad": "發洩"
 },
 {
  "id": "l05_v04",
  "type": "single",
  "role": "male",
  "simp": "倾诉",
  "trad": "傾訴"
 },
 {
  "id": "l05_v04_e1",
  "type": "single",
  "role": "male",
  "simp": "遇到烦恼时，找个人倾诉一下会好受很多。",
  "trad": "遇到煩惱時，找個人傾訴一下會好受很多。"
 },
 {
  "id": "l05_v04_e2",
  "type": "single",
  "role": "female",
  "simp": "她把多年的委屈都向母亲倾诉了出来。",
  "trad": "她把多年的委屈都向母親傾訴了出來。"
 },
 {
  "id": "l05_v04_syn",
  "type": "single",
  "role": "female",
  "simp": "诉说",
  "trad": "訴說"
 },
 {
  "id": "l05_v05",
  "type": "single",
  "role": "female",
  "simp": "抑郁",
  "trad": "抑鬱"
 },
 {
  "id": "l05_v05_e1",
  "type": "single",
  "role": "female",
  "simp": "抑郁症是一种需要专业治疗的疾病，而不是简单的心情不好。",
  "trad": "抑鬱症是一種需要專業治療的疾病，而不是簡單的心情不好。"
 },
 {
  "id": "l05_v05_e2",
  "type": "single",
  "role": "male",
  "simp": "失业以后，他一度心情抑郁，很少出门。",
  "trad": "失業以後，他一度心情抑鬱，很少出門。"
 },
 {
  "id": "l05_v05_syn",
  "type": "single",
  "role": "female",
  "simp": "忧郁",
  "trad": "憂鬱"
 },
 {
  "id": "l05_v06",
  "type": "single",
  "role": "male",
  "simp": "平和",
  "trad": "平和"
 },
 {
  "id": "l05_v06_e1",
  "type": "single",
  "role": "male",
  "simp": "面对批评，他始终保持着平和的心态。",
  "trad": "面對批評，他始終保持著平和的心態。"
 },
 {
  "id": "l05_v06_e2",
  "type": "single",
  "role": "female",
  "simp": "老人说话语气平和，让人感到很亲切。",
  "trad": "老人說話語氣平和，讓人感到很親切。"
 },
 {
  "id": "l05_v06_syn",
  "type": "single",
  "role": "female",
  "simp": "平静",
  "trad": "平靜"
 },
 {
  "id": "l05_v07",
  "type": "single",
  "role": "female",
  "simp": "治愈",
  "trad": "治癒"
 },
 {
  "id": "l05_v07_e1",
  "type": "single",
  "role": "female",
  "simp": "经过半年的治疗，他的病终于治愈了。",
  "trad": "經過半年的治療，他的病終於治癒了。"
 },
 {
  "id": "l05_v07_e2",
  "type": "single",
  "role": "male",
  "simp": "这部温暖的电影治愈了许多观众的心。",
  "trad": "這部溫暖的電影治癒了許多觀眾的心。"
 },
 {
  "id": "l05_v07_syn",
  "type": "single",
  "role": "female",
  "simp": "治疗",
  "trad": "治療"
 },
 {
  "id": "l05_v08",
  "type": "single",
  "role": "male",
  "simp": "自卑",
  "trad": "自卑"
 },
 {
  "id": "l05_v08_e1",
  "type": "single",
  "role": "male",
  "simp": "他小时候因为口吃而感到自卑。",
  "trad": "他小時候因為口吃而感到自卑。"
 },
 {
  "id": "l05_v08_e2",
  "type": "single",
  "role": "female",
  "simp": "老师的鼓励帮助她逐渐克服了自卑心理。",
  "trad": "老師的鼓勵幫助她逐漸克服了自卑心理。"
 },
 {
  "id": "l05_v08_syn",
  "type": "single",
  "role": "female",
  "simp": "自责",
  "trad": "自責"
 },
 {
  "id": "l05_g1_e1",
  "type": "single",
  "role": "female",
  "simp": "这份工作工资不高，不过话又说回来，能学到很多东西。",
  "trad": "這份工作工資不高，不過話又說回來，能學到很多東西。"
 },
 {
  "id": "l05_g1_e2",
  "type": "single",
  "role": "male",
  "simp": "规则确实很繁琐，可话又说回来，没有规则就没有秩序。",
  "trad": "規則確實很繁瑣，可話又說回來，沒有規則就沒有秩序。"
 },
 {
  "id": "l05_g1_e3",
  "type": "single",
  "role": "female",
  "simp": "——他迟到了半个小时！——话又说回来，雨下得那么大，也不能全怪他。",
  "trad": "——他遲到了半個小時！——話又說回來，雨下得那麼大，也不能全怪他。"
 },
 {
  "id": "l05_g2_e1",
  "type": "single",
  "role": "female",
  "simp": "听到这个消息，同学们越发有热情了。",
  "trad": "聽到這個消息，同學們越發有熱情了。"
 },
 {
  "id": "l05_g2_e2",
  "type": "single",
  "role": "male",
  "simp": "随着年龄的增长，他越发不喜欢出远门了。",
  "trad": "隨著年齡的增長，他越發不喜歡出遠門了。"
 },
 {
  "id": "l05_g2_e3",
  "type": "single",
  "role": "female",
  "simp": "雨停以后，山里的空气越发清新。",
  "trad": "雨停以後，山裡的空氣越發清新。"
 },
 {
  "id": "l05_g3_e1",
  "type": "single",
  "role": "female",
  "simp": "看到孩子们灿烂的笑脸，她不由得笑了起来。",
  "trad": "看到孩子們燦爛的笑臉，她不由得笑了起來。"
 },
 {
  "id": "l05_g3_e2",
  "type": "single",
  "role": "male",
  "simp": "想起去世的外婆，他不由得流下了眼泪。",
  "trad": "想起去世的外婆，他不由得流下了眼淚。"
 },
 {
  "id": "l05_g3_e3",
  "type": "single",
  "role": "female",
  "simp": "听完他的经历，在场的人都不由得对他肃然起敬。",
  "trad": "聽完他的經歷，在場的人都不由得對他肅然起敬。"
 },
 {
  "id": "l05_listen_lec",
  "type": "single",
  "role": "news",
  "simp": "据报道，一项针对全国一万名大学生的心理健康调查结果近日公布。调查显示，约三成的受访者存在不同程度的焦虑情绪，主要原因包括学业压力、就业竞争和人际关系。值得注意的是，超过一半的学生表示，遇到心理问题时不知道该向谁倾诉。专家建议，高校应加强心理健康教育，为学生提供更加便捷的心理咨询服务。",
  "trad": "據報道，一項針對全國一萬名大學生的心理健康調查結果近日公布。調查顯示，約三成的受訪者存在不同程度的焦慮情緒，主要原因包括學業壓力、就業競爭和人際關係。值得注意的是，超過一半的學生表示，遇到心理問題時不知道該向誰傾訴。專家建議，高校應加強心理健康教育，為學生提供更加便捷的心理諮詢服務。"
 },
 {
  "id": "l05_listen_dlg",
  "type": "dialogue",
  "lines": [
   {
    "role": "female",
    "simp": "陈老师，最近我总是睡不好，一想到论文就心慌，这是不是焦虑症？",
    "trad": "陳老師，最近我總是睡不好，一想到論文就心慌，這是不是焦慮症？"
   },
   {
    "role": "male",
    "simp": "先别急着给自己下结论。压力大的时候出现这些反应很正常。这种情况持续多久了？",
    "trad": "先別急著給自己下結論。壓力大的時候出現這些反應很正常。這種情況持續多久了？"
   },
   {
    "role": "female",
    "simp": "大概一个月了，而且越来越严重，有时候上课都没办法集中注意力。",
    "trad": "大概一個月了，而且越來越嚴重，有時候上課都沒辦法集中注意力。"
   },
   {
    "role": "male",
    "simp": "那确实需要重视。你平时会把烦恼说给别人听吗？",
    "trad": "那確實需要重視。你平時會把煩惱說給別人聽嗎？"
   },
   {
    "role": "female",
    "simp": "很少。我怕别人觉得我太脆弱，所以一直压抑着。",
    "trad": "很少。我怕別人覺得我太脆弱，所以一直壓抑著。"
   },
   {
    "role": "male",
    "simp": "长期压抑反而会让情绪越积越多。找信任的人倾诉，并不代表你软弱。",
    "trad": "長期壓抑反而會讓情緒越積越多。找信任的人傾訴，並不代表你軟弱。"
   },
   {
    "role": "female",
    "simp": "除了倾诉，还有别的办法吗？",
    "trad": "除了傾訴，還有別的辦法嗎？"
   },
   {
    "role": "male",
    "simp": "可以把论文任务分成小目标，每完成一个就奖励自己。另外，每天运动半小时，也能有效缓解焦虑。如果两周后还没有好转，记得再来找我。",
    "trad": "可以把論文任務分成小目標，每完成一個就獎勵自己。另外，每天運動半小時，也能有效緩解焦慮。如果兩週後還沒有好轉，記得再來找我。"
   }
  ]
 },
 {
  "id": "l05_speak_read",
  "type": "single",
  "role": "news",
  "simp": "当然，情绪管理并不意味着永远保持快乐。话又说回来，适度的焦虑反而能促使我们提前做好准备。真正健康的心态，是能够接纳自己的各种情绪，以平和的态度面对生活中的起伏。时间和自我理解，往往是治愈心灵最好的良药。",
  "trad": "當然，情緒管理並不意味著永遠保持快樂。話又說回來，適度的焦慮反而能促使我們提前做好準備。真正健康的心態，是能夠接納自己的各種情緒，以平和的態度面對生活中的起伏。時間和自我理解，往往是治癒心靈最好的良藥。"
 },
 {
  "id": "l05_speak_model",
  "type": "single",
  "role": "female",
  "simp": "当我感到压力很大时，我一般会先找到合适的方式宣泄情绪。比如去年准备考研的时候，我越发焦虑，常常整夜睡不着。后来我开始每天傍晚去跑步，跑完以后，心里不由得轻松了很多。除了运动，我还会给最好的朋友打电话，向她倾诉自己的烦恼。我发现，把情绪长期压抑在心里，只会让问题越来越严重。话又说回来，适度的压力也能让我们更加努力。关键是要学会用平和的心态面对它。",
  "trad": "當我感到壓力很大時，我一般會先找到合適的方式宣洩情緒。比如去年準備考研的時候，我越發焦慮，常常整夜睡不著。後來我開始每天傍晚去跑步，跑完以後，心裡不由得輕鬆了很多。除了運動，我還會給最好的朋友打電話，向她傾訴自己的煩惱。我發現，把情緒長期壓抑在心裡，只會讓問題越來越嚴重。話又說回來，適度的壓力也能讓我們更加努力。關鍵是要學會用平和的心態面對它。"
 },
 {
  "id": "l05_write_model",
  "type": "single",
  "role": "male",
  "simp": "我认为负面情绪不应该一味隐藏，而是需要以合适的方式表达出来。很多人担心表达情绪会被看作软弱，于是把焦虑和委屈长期压抑在心里。可是，情绪越积越多，人往往会越发疲惫，严重时甚至会影响身体健康。相反，向信任的朋友倾诉，或者通过运动、写作来宣泄情绪，常常能让人不由得松一口气。话又说回来，表达情绪也要注意场合和分寸，不能把怒气发泄在无辜的人身上。只有学会接纳情绪，以平和的心态面对生活，我们才能慢慢治愈自己。",
  "trad": "我認為負面情緒不應該一味隱藏，而是需要以合適的方式表達出來。很多人擔心表達情緒會被看作軟弱，於是把焦慮和委屈長期壓抑在心裡。可是，情緒越積越多，人往往會越發疲憊，嚴重時甚至會影響身體健康。相反，向信任的朋友傾訴，或者通過運動、寫作來宣洩情緒，常常能讓人不由得鬆一口氣。話又說回來，表達情緒也要注意場合和分寸，不能把怒氣發洩在無辜的人身上。只有學會接納情緒，以平和的心態面對生活，我們才能慢慢治癒自己。"
 },
 {
  "id": "l05_trans_model",
  "type": "single",
  "role": "male",
  "simp": "长期压抑情绪会让人越发疲惫。向信任的人倾诉，是一种健康的宣泄方式。",
  "trad": "長期壓抑情緒會讓人越發疲憊。向信任的人傾訴，是一種健康的宣洩方式。"
 },
 {
  "id": "l06_text",
  "type": "single",
  "role": "news",
  "simp": "从本科进入研究生阶段，许多同学会发现，学习方式发生了根本的变化。过去“老师讲、学生记”的模式不再适用，取而代之的是大量的自主阅读和独立研究。能否尽快适应这种转变，在很大程度上决定了一个人能否在专业领域深入钻研。首先，要学会阅读学术文献。面对一个新课题，不妨先读几篇高质量的综述文章，了解该领域的研究现状，进而选择有代表性的原始论文精读。读完后，应及时归纳文章的核心观点和研究方法，并写下自己的疑问。其次，学习要循序渐进，切忌急于求成。专业知识往往环环相扣，基础不牢，后面的内容就很难理解。况且，真正的学习不是死记硬背，而是要能举一反三，把学到的方法运用到新的问题上。只有这样日积月累，知识才能真正变成自己的。此外，与导师保持良好的沟通也十分重要。定期汇报进展、主动请教问题，既能及时纠正研究方向，也能培养严谨的学术态度。综上所述，专注的阅读、扎实的积累和有效的交流，是研究生学好专业课程的三把钥匙，缺一不可。",
  "trad": "從本科進入研究生階段，許多同學會發現，學習方式發生了根本的變化。過去「老師講、學生記」的模式不再適用，取而代之的是大量的自主閱讀和獨立研究。能否盡快適應這種轉變，在很大程度上決定了一個人能否在專業領域深入鑽研。首先，要學會閱讀學術文獻。面對一個新課題，不妨先讀幾篇高質量的綜述文章，了解該領域的研究現狀，進而選擇有代表性的原始論文精讀。讀完後，應及時歸納文章的核心觀點和研究方法，並寫下自己的疑問。其次，學習要循序漸進，切忌急於求成。專業知識往往環環相扣，基礎不牢，後面的內容就很難理解。況且，真正的學習不是死記硬背，而是要能舉一反三，把學到的方法運用到新的問題上。只有這樣日積月累，知識才能真正變成自己的。此外，與導師保持良好的溝通也十分重要。定期匯報進展、主動請教問題，既能及時糾正研究方向，也能培養嚴謹的學術態度。綜上所述，專注的閱讀、紮實的積累和有效的交流，是研究生學好專業課程的三把鑰匙，缺一不可。"
 },
 {
  "id": "l06_text_p1",
  "type": "single",
  "role": "news",
  "simp": "从本科进入研究生阶段，许多同学会发现，学习方式发生了根本的变化。过去“老师讲、学生记”的模式不再适用，取而代之的是大量的自主阅读和独立研究。能否尽快适应这种转变，在很大程度上决定了一个人能否在专业领域深入钻研。",
  "trad": "從本科進入研究生階段，許多同學會發現，學習方式發生了根本的變化。過去「老師講、學生記」的模式不再適用，取而代之的是大量的自主閱讀和獨立研究。能否盡快適應這種轉變，在很大程度上決定了一個人能否在專業領域深入鑽研。"
 },
 {
  "id": "l06_text_p2",
  "type": "single",
  "role": "news",
  "simp": "首先，要学会阅读学术文献。面对一个新课题，不妨先读几篇高质量的综述文章，了解该领域的研究现状，进而选择有代表性的原始论文精读。读完后，应及时归纳文章的核心观点和研究方法，并写下自己的疑问。",
  "trad": "首先，要學會閱讀學術文獻。面對一個新課題，不妨先讀幾篇高質量的綜述文章，了解該領域的研究現狀，進而選擇有代表性的原始論文精讀。讀完後，應及時歸納文章的核心觀點和研究方法，並寫下自己的疑問。"
 },
 {
  "id": "l06_text_p3",
  "type": "single",
  "role": "news",
  "simp": "其次，学习要循序渐进，切忌急于求成。专业知识往往环环相扣，基础不牢，后面的内容就很难理解。况且，真正的学习不是死记硬背，而是要能举一反三，把学到的方法运用到新的问题上。只有这样日积月累，知识才能真正变成自己的。",
  "trad": "其次，學習要循序漸進，切忌急於求成。專業知識往往環環相扣，基礎不牢，後面的內容就很難理解。況且，真正的學習不是死記硬背，而是要能舉一反三，把學到的方法運用到新的問題上。只有這樣日積月累，知識才能真正變成自己的。"
 },
 {
  "id": "l06_text_p4",
  "type": "single",
  "role": "news",
  "simp": "此外，与导师保持良好的沟通也十分重要。定期汇报进展、主动请教问题，既能及时纠正研究方向，也能培养严谨的学术态度。综上所述，专注的阅读、扎实的积累和有效的交流，是研究生学好专业课程的三把钥匙，缺一不可。",
  "trad": "此外，與導師保持良好的溝通也十分重要。定期匯報進展、主動請教問題，既能及時糾正研究方向，也能培養嚴謹的學術態度。綜上所述，專注的閱讀、紮實的積累和有效的交流，是研究生學好專業課程的三把鑰匙，缺一不可。"
 },
 {
  "id": "l06_v01",
  "type": "single",
  "role": "female",
  "simp": "钻研",
  "trad": "鑽研"
 },
 {
  "id": "l06_v01_e1",
  "type": "single",
  "role": "female",
  "simp": "他多年来潜心钻研古代汉语语法。",
  "trad": "他多年來潛心鑽研古代漢語語法。"
 },
 {
  "id": "l06_v01_e2",
  "type": "single",
  "role": "male",
  "simp": "年轻医生应当刻苦钻研业务，不断提高医术。",
  "trad": "年輕醫生應當刻苦鑽研業務，不斷提高醫術。"
 },
 {
  "id": "l06_v01_syn",
  "type": "single",
  "role": "female",
  "simp": "研究",
  "trad": "研究"
 },
 {
  "id": "l06_v02",
  "type": "single",
  "role": "male",
  "simp": "文献",
  "trad": "文獻"
 },
 {
  "id": "l06_v02_e1",
  "type": "single",
  "role": "male",
  "simp": "论文最后必须列出所有参考文献。",
  "trad": "論文最後必須列出所有參考文獻。"
 },
 {
  "id": "l06_v02_e2",
  "type": "single",
  "role": "female",
  "simp": "为了写好这篇综述，她查阅了两百多篇文献。",
  "trad": "為了寫好這篇綜述，她查閱了兩百多篇文獻。"
 },
 {
  "id": "l06_v02_syn",
  "type": "single",
  "role": "female",
  "simp": "资料",
  "trad": "資料"
 },
 {
  "id": "l06_v03",
  "type": "single",
  "role": "female",
  "simp": "严谨",
  "trad": "嚴謹"
 },
 {
  "id": "l06_v03_e1",
  "type": "single",
  "role": "female",
  "simp": "他以治学严谨著称，每个数据都要反复核对。",
  "trad": "他以治學嚴謹著稱，每個數據都要反覆核對。"
 },
 {
  "id": "l06_v03_e2",
  "type": "single",
  "role": "male",
  "simp": "这篇文章逻辑严谨，论证充分。",
  "trad": "這篇文章邏輯嚴謹，論證充分。"
 },
 {
  "id": "l06_v03_syn",
  "type": "single",
  "role": "female",
  "simp": "严格",
  "trad": "嚴格"
 },
 {
  "id": "l06_v04",
  "type": "single",
  "role": "male",
  "simp": "归纳",
  "trad": "歸納"
 },
 {
  "id": "l06_v04_e1",
  "type": "single",
  "role": "male",
  "simp": "请把这篇文章的主要观点归纳成三条。",
  "trad": "請把這篇文章的主要觀點歸納成三條。"
 },
 {
  "id": "l06_v04_e2",
  "type": "single",
  "role": "female",
  "simp": "研究者从大量案例中归纳出了一些共同规律。",
  "trad": "研究者從大量案例中歸納出了一些共同規律。"
 },
 {
  "id": "l06_v04_syn",
  "type": "single",
  "role": "female",
  "simp": "总结",
  "trad": "總結"
 },
 {
  "id": "l06_v05",
  "type": "single",
  "role": "female",
  "simp": "循序渐进",
  "trad": "循序漸進"
 },
 {
  "id": "l06_v05_e1",
  "type": "single",
  "role": "female",
  "simp": "学习外语要循序渐进，不能急于求成。",
  "trad": "學習外語要循序漸進，不能急於求成。"
 },
 {
  "id": "l06_v05_e2",
  "type": "single",
  "role": "male",
  "simp": "康复训练应当遵循循序渐进的原则。",
  "trad": "康復訓練應當遵循循序漸進的原則。"
 },
 {
  "id": "l06_v05_syn",
  "type": "single",
  "role": "female",
  "simp": "按部就班",
  "trad": "按部就班"
 },
 {
  "id": "l06_v06",
  "type": "single",
  "role": "male",
  "simp": "举一反三",
  "trad": "舉一反三"
 },
 {
  "id": "l06_v06_e1",
  "type": "single",
  "role": "male",
  "simp": "好老师不仅教知识，更教学生举一反三。",
  "trad": "好老師不僅教知識，更教學生舉一反三。"
 },
 {
  "id": "l06_v06_e2",
  "type": "single",
  "role": "female",
  "simp": "做完这道例题，你应该能举一反三，解决同类问题。",
  "trad": "做完這道例題，你應該能舉一反三，解決同類問題。"
 },
 {
  "id": "l06_v06_syn",
  "type": "single",
  "role": "female",
  "simp": "触类旁通",
  "trad": "觸類旁通"
 },
 {
  "id": "l06_v07",
  "type": "single",
  "role": "female",
  "simp": "导师",
  "trad": "導師"
 },
 {
  "id": "l06_v07_e1",
  "type": "single",
  "role": "female",
  "simp": "我的导师每周都会和我们讨论研究进展。",
  "trad": "我的導師每週都會和我們討論研究進展。"
 },
 {
  "id": "l06_v07_e2",
  "type": "single",
  "role": "male",
  "simp": "父亲是我人生中最重要的导师。",
  "trad": "父親是我人生中最重要的導師。"
 },
 {
  "id": "l06_v07_syn",
  "type": "single",
  "role": "female",
  "simp": "老师",
  "trad": "老師"
 },
 {
  "id": "l06_v08",
  "type": "single",
  "role": "male",
  "simp": "专注",
  "trad": "專注"
 },
 {
  "id": "l06_v08_e1",
  "type": "single",
  "role": "male",
  "simp": "这家公司二十年来一直专注于医疗器械的研发。",
  "trad": "這家公司二十年來一直專注於醫療器械的研發。"
 },
 {
  "id": "l06_v08_e2",
  "type": "single",
  "role": "female",
  "simp": "手机通知太多，人们越来越难以保持专注。",
  "trad": "手機通知太多，人們越來越難以保持專注。"
 },
 {
  "id": "l06_v08_syn",
  "type": "single",
  "role": "female",
  "simp": "专心",
  "trad": "專心"
 },
 {
  "id": "l06_g1_e1",
  "type": "single",
  "role": "female",
  "simp": "综上所述，本研究的假设得到了数据的支持。",
  "trad": "綜上所述，本研究的假設得到了數據的支持。"
 },
 {
  "id": "l06_g1_e2",
  "type": "single",
  "role": "male",
  "simp": "综上所述，我方认为大学不应取消期末考试。",
  "trad": "綜上所述，我方認為大學不應取消期末考試。"
 },
 {
  "id": "l06_g1_e3",
  "type": "single",
  "role": "female",
  "simp": "综上所述，该方案在技术上可行，但成本问题仍需进一步论证。",
  "trad": "綜上所述，該方案在技術上可行，但成本問題仍需進一步論證。"
 },
 {
  "id": "l06_g2_e1",
  "type": "single",
  "role": "female",
  "simp": "我们要先了解学生的需求，进而设计合适的课程。",
  "trad": "我們要先了解學生的需求，進而設計合適的課程。"
 },
 {
  "id": "l06_g2_e2",
  "type": "single",
  "role": "male",
  "simp": "工人失业后收入下降，进而对社会产生不满。",
  "trad": "工人失業後收入下降，進而對社會產生不滿。"
 },
 {
  "id": "l06_g2_e3",
  "type": "single",
  "role": "female",
  "simp": "我们能否从个案出发，进而总结出普遍的规律？",
  "trad": "我們能否從個案出發，進而總結出普遍的規律？"
 },
 {
  "id": "l06_g3_e1",
  "type": "single",
  "role": "female",
  "simp": "时间已经很晚了，况且外面还下着雨，你就别回去了。",
  "trad": "時間已經很晚了，況且外面還下著雨，你就別回去了。"
 },
 {
  "id": "l06_g3_e2",
  "type": "single",
  "role": "male",
  "simp": "这个结论样本量太小，况且没有设置对照组，可信度很低。",
  "trad": "這個結論樣本量太小，況且沒有設置對照組，可信度很低。"
 },
 {
  "id": "l06_g3_e3",
  "type": "single",
  "role": "female",
  "simp": "我们何必急于下结论呢？况且现有的证据也并不充分。",
  "trad": "我們何必急於下結論呢？況且現有的證據也並不充分。"
 },
 {
  "id": "l06_listen_lec",
  "type": "single",
  "role": "news",
  "simp": "本报讯，教育部近日发布通知，要求各高校进一步加强研究生学术规范教育。通知指出，研究生入学后第一学期必须修读学术写作与文献检索课程，学习如何正确引用他人成果、规范列出参考文献。对于抄袭、伪造数据等学术不端行为，学校将一律从严处理。专家认为，这一举措有助于从源头上培养研究生严谨的治学态度。",
  "trad": "本報訊，教育部近日發布通知，要求各高校進一步加強研究生學術規範教育。通知指出，研究生入學後第一學期必須修讀學術寫作與文獻檢索課程，學習如何正確引用他人成果、規範列出參考文獻。對於抄襲、偽造數據等學術不端行為，學校將一律從嚴處理。專家認為，這一舉措有助於從源頭上培養研究生嚴謹的治學態度。"
 },
 {
  "id": "l06_listen_dlg",
  "type": "dialogue",
  "lines": [
   {
    "role": "female",
    "simp": "周老师，我读文献的速度太慢了，一篇英文论文要看一整天，怎么办？",
    "trad": "周老師，我讀文獻的速度太慢了，一篇英文論文要看一整天，怎麼辦？"
   },
   {
    "role": "male",
    "simp": "刚开始都是这样。你不必每个字都读，可以先看摘要和结论，判断这篇文章对你有没有用。",
    "trad": "剛開始都是這樣。你不必每個字都讀，可以先看摘要和結論，判斷這篇文章對你有沒有用。"
   },
   {
    "role": "female",
    "simp": "那如果确定有用，再精读吗？",
    "trad": "那如果確定有用，再精讀嗎？"
   },
   {
    "role": "male",
    "simp": "对。精读的时候重点看研究方法和数据，读完后用几句话归纳它的核心观点。",
    "trad": "對。精讀的時候重點看研究方法和數據，讀完後用幾句話歸納它的核心觀點。"
   },
   {
    "role": "female",
    "simp": "可是我读了很多，写论文的时候还是不知道从哪里下笔。",
    "trad": "可是我讀了很多，寫論文的時候還是不知道從哪裡下筆。"
   },
   {
    "role": "male",
    "simp": "那是因为你还没有形成自己的问题。读文献不是为了读而读，而是要找到别人还没有解决的问题。",
    "trad": "那是因為你還沒有形成自己的問題。讀文獻不是為了讀而讀，而是要找到別人還沒有解決的問題。"
   },
   {
    "role": "female",
    "simp": "明白了。那我下周可以把整理好的读书笔记发给您看看吗？",
    "trad": "明白了。那我下週可以把整理好的讀書筆記發給您看看嗎？"
   },
   {
    "role": "male",
    "simp": "当然可以。学术研究要循序渐进，先把基础打牢，后面的路就会越走越宽。",
    "trad": "當然可以。學術研究要循序漸進，先把基礎打牢，後面的路就會越走越寬。"
   }
  ]
 },
 {
  "id": "l06_speak_read",
  "type": "single",
  "role": "news",
  "simp": "首先，要学会阅读学术文献。面对一个新课题，不妨先读几篇高质量的综述文章，了解该领域的研究现状，进而选择有代表性的原始论文精读。读完后，应及时归纳文章的核心观点和研究方法，并写下自己的疑问。",
  "trad": "首先，要學會閱讀學術文獻。面對一個新課題，不妨先讀幾篇高質量的綜述文章，了解該領域的研究現狀，進而選擇有代表性的原始論文精讀。讀完後，應及時歸納文章的核心觀點和研究方法，並寫下自己的疑問。"
 },
 {
  "id": "l06_speak_model",
  "type": "single",
  "role": "female",
  "simp": "我认为最有效的学习方法是“先归纳，再运用”。以学习汉语语法为例，我每学完一个语法点，都会把课本上的例句归纳成几条规则，进而自己造句练习。这样不仅记得牢，还能举一反三。当然，学习一定要循序渐进，基础没打好就急着学难的内容，只会事倍功半。况且，每天专注学习一个小时，效果往往比心不在焉地学三个小时更好。综上所述，方法、耐心和专注，是学好一门课程的关键。",
  "trad": "我認為最有效的學習方法是「先歸納，再運用」。以學習漢語語法為例，我每學完一個語法點，都會把課本上的例句歸納成幾條規則，進而自己造句練習。這樣不僅記得牢，還能舉一反三。當然，學習一定要循序漸進，基礎沒打好就急著學難的內容，只會事倍功半。況且，每天專注學習一個小時，效果往往比心不在焉地學三個小時更好。綜上所述，方法、耐心和專注，是學好一門課程的關鍵。"
 },
 {
  "id": "l06_write_model",
  "type": "single",
  "role": "male",
  "simp": "我认为研究生阶段应当以专注于一个领域深入钻研为主，同时适度涉猎相关学科。首先，研究生的主要任务是在专业领域做出原创性的研究，这需要长期积累和严谨的思考，不可能一蹴而就。况且，学术研究必须循序渐进，只有打牢专业基础，才能发现真正有价值的问题，进而提出新的观点。其次，适当了解其他学科的方法，能够帮助我们举一反三，找到解决问题的新思路。在这个过程中，导师的指导也十分重要。综上所述，以专为主、专博结合，才是研究生学习的合理路径。",
  "trad": "我認為研究生階段應當以專注於一個領域深入鑽研為主，同時適度涉獵相關學科。首先，研究生的主要任務是在專業領域做出原創性的研究，這需要長期積累和嚴謹的思考，不可能一蹴而就。況且，學術研究必須循序漸進，只有打牢專業基礎，才能發現真正有價值的問題，進而提出新的觀點。其次，適當了解其他學科的方法，能夠幫助我們舉一反三，找到解決問題的新思路。在這個過程中，導師的指導也十分重要。綜上所述，以專為主、專博結合，才是研究生學習的合理路徑。"
 },
 {
  "id": "l06_trans_model",
  "type": "single",
  "role": "male",
  "simp": "学习要循序渐进，不能急于求成。况且，只有专注，才能真正做到举一反三。",
  "trad": "學習要循序漸進，不能急於求成。況且，只有專注，才能真正做到舉一反三。"
 }
]
AUDIO_MANIFEST_END */
