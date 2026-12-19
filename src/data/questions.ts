export type QuestionTopic =
  | 'Vị trí & diện tích'
  | 'Địa hình & khoáng sản'
  | 'Khí hậu'
  | 'Sông ngòi & môi trường';

export interface QuizQuestion {
  id: number;
  topic: QuestionTopic;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

/**
 * Ngân hàng 20 câu hỏi ôn tập nhanh bám sát SGK Lịch sử và Địa lí 7
 * (Bộ Kết nối tri thức với cuộc sống) - Bài 9: Vị trí địa lí, đặc điểm tự nhiên châu Phi.
 */
export const AFRICA_QUIZ_BANK: readonly QuizQuestion[] = [
  {
    id: 1,
    topic: 'Vị trí & diện tích',
    question: 'Châu Phi có diện tích khoảng bao nhiêu triệu km² và đứng thứ mấy trên thế giới?',
    options: [
      'Khoảng 30,3 triệu km², đứng thứ ba thế giới',
      'Khoảng 44,4 triệu km², đứng thứ nhất thế giới',
      'Khoảng 24,2 triệu km², đứng thứ tư thế giới',
      'Khoảng 10,5 triệu km², đứng thứ năm thế giới',
    ],
    correctIndex: 0,
    explanation:
      'Châu Phi rộng khoảng 30,3 triệu km² (bao gồm cả các đảo), là châu lục lớn thứ ba thế giới sau châu Á và châu Mỹ.',
  },
  {
    id: 2,
    topic: 'Vị trí & diện tích',
    question: 'Đường vĩ tuyến đặc biệt nào đi qua gần chính giữa lãnh thổ châu Phi?',
    options: [
      'Chí tuyến Bắc',
      'Đường Xích đạo',
      'Chí tuyến Nam',
      'Vòng cực Bắc',
    ],
    correctIndex: 1,
    explanation:
      'Đường Xích đạo đi qua gần giữa châu Phi, làm cho phần lớn lãnh thổ nằm giữa hai chí tuyến và thiên nhiên mang tính đối xứng qua Xích đạo.',
  },
  {
    id: 3,
    topic: 'Vị trí & diện tích',
    question: 'Châu Phi ngăn cách với châu Á bởi biển và eo đất nào sau đây?',
    options: [
      'Biển Đen và eo biển Bô-xpho',
      'Biển Đỏ và eo đất Xuy-ê',
      'Địa Trung Hải và eo biển Gi-bran-ta',
      'Ấn Độ Dương và eo biển Ma-lắc-ca',
    ],
    correctIndex: 1,
    explanation:
      'Phía đông bắc, châu Phi ngăn cách với châu Á bởi Biển Đỏ và eo đất Xuy-ê (nơi đào kênh đào Xuy-ê nối liền hai biển).',
  },
  {
    id: 4,
    topic: 'Vị trí & diện tích',
    question: 'Đại dương và biển nào tiếp giáp với phía bắc và phía tây châu Phi?',
    options: [
      'Thái Bình Dương và Biển Đỏ',
      'Bắc Băng Dương và Ấn Độ Dương',
      'Địa Trung Hải (phía bắc) và Đại Tây Dương (phía tây)',
      'Ấn Độ Dương (phía bắc) và Đại Tây Dương (phía tây)',
    ],
    correctIndex: 2,
    explanation:
      'Châu Phi tiếp giáp Địa Trung Hải ở phía bắc, Biển Đỏ và Ấn Độ Dương ở phía đông, Đại Tây Dương ở phía tây.',
  },
  {
    id: 5,
    topic: 'Vị trí & diện tích',
    question: 'Đường bờ biển của châu Phi có đặc điểm nổi bật nào?',
    options: [
      'Bị cắt xẻ rất mạnh, có nhiều bán đảo lớn',
      'Khá thẳng, ít bị chia cắt, ít vịnh biển và đảo',
      'Có rất nhiều đảo lớn nhỏ xếp thành quần đảo dày đặc',
      'Toàn bộ là bờ biển đóng băng quanh năm',
    ],
    correctIndex: 1,
    explanation:
      'Đường bờ biển châu Phi ít bị chia cắt, rất ít vũng vịnh và bán đảo; đảo lớn nhất gần châu Phi là đảo Ma-đa-ga-xca.',
  },
  {
    id: 6,
    topic: 'Địa hình & khoáng sản',
    question: 'Toàn bộ lục địa châu Phi có thể ví như điều gì về mặt địa hình?',
    options: [
      'Một đồng bằng thấp phẳng kéo dài',
      'Một cao nguyên khổng lồ với độ cao trung bình khoảng 750 m',
      'Một dãy núi trẻ đồ sộ chạy dọc từ bắc xuống nam',
      'Một vùng trũng sâu dưới mực nước biển',
    ],
    correctIndex: 1,
    explanation:
      'Địa hình châu Phi khá đơn giản, có thể coi toàn lục địa là một cao nguyên (khối) khổng lồ, độ cao trung bình khoảng 750 m.',
  },
  {
    id: 7,
    topic: 'Địa hình & khoáng sản',
    question: 'Hai dạng địa hình chiếm phần lớn diện tích lục địa châu Phi là gì?',
    options: [
      'Đồng bằng châu thổ và núi trẻ',
      'Cao nguyên (sơn nguyên) và bồn địa',
      'Quần đảo san hô và đồi thấp',
      'Bán đảo và đồng bằng ven biển rộng lớn',
    ],
    correctIndex: 1,
    explanation:
      'Phần lớn bề mặt châu Phi là các sơn nguyên (cao nguyên) xen kẽ với các bồn địa lớn như bồn địa Sát, bồn địa Công-gô, bồn địa Ca-la-ha-ri.',
  },
  {
    id: 8,
    topic: 'Địa hình & khoáng sản',
    question: 'Khu vực nào của châu Phi có địa hình cao hơn hẳn, tập trung nhiều sơn nguyên đồ sộ?',
    options: [
      'Phía bắc và phía tây',
      'Phía đông và phía nam',
      'Vùng trung tâm bồn địa Công-gô',
      'Ven bờ Địa Trung Hải',
    ],
    correctIndex: 1,
    explanation:
      'Địa hình châu Phi nghiêng dần từ đông nam xuống tây bắc; các sơn nguyên cao tập trung chủ yếu ở phía đông và phía nam (như sơn nguyên Ê-ti-ô-pi, Đông Phi).',
  },
  {
    id: 9,
    topic: 'Địa hình & khoáng sản',
    question: 'Dãy núi trẻ duy nhất ở phía tây bắc châu Phi có tên là gì?',
    options: [
      'Dãy Át-lát',
      'Dãy Đrê-ken-béc',
      'Dãy An-đét',
      'Dãy Hi-ma-lay-a',
    ],
    correctIndex: 0,
    explanation:
      'Dãy Át-lát nằm ở phía tây bắc châu Phi, là dãy núi trẻ nổi bật ven Địa Trung Hải.',
  },
  {
    id: 10,
    topic: 'Địa hình & khoáng sản',
    question: 'Đỉnh núi cao nhất châu Phi là đỉnh núi nào?',
    options: [
      'Đỉnh Ê-vơ-rét',
      'Đỉnh Ki-li-man-gia-rô',
      'Đỉnh A-côn-ca-gua',
      'Đỉnh Phăng-xi-păng',
    ],
    correctIndex: 1,
    explanation:
      'Núi Ki-li-man-gia-rô (cao khoảng 5.895 m) nằm ở phía đông châu Phi là đỉnh núi cao nhất châu lục, quanh năm có băng tuyết trên đỉnh.',
  },
  {
    id: 11,
    topic: 'Địa hình & khoáng sản',
    question: 'Những khoáng sản nổi tiếng có trữ lượng hàng đầu thế giới ở châu Phi là gì?',
    options: [
      'Vàng, kim cương, dầu mỏ, khí tự nhiên, phốt phát, đồng...',
      'Chỉ có duy nhất than đá và cát thủy tinh',
      'Hầu như không có khoáng sản kim loại quý',
      'Chỉ tập trung ở một đảo duy nhất là Ma-đa-ga-xca',
    ],
    correctIndex: 0,
    explanation:
      'Châu Phi rất giàu tài nguyên khoáng sản như vàng, kim cương (Nam Phi), dầu mỏ và khí tự nhiên (Bắc Phi, vịnh Ghi-nê), phốt phát, đồng, sắt, bô-xít...',
  },
  {
    id: 12,
    topic: 'Khí hậu',
    question: 'Khí hậu châu Phi có đặc điểm nổi bật nhất là gì?',
    options: [
      'Lạnh giá và nhiều tuyết rơi quanh năm',
      'Nóng và khô bậc nhất thế giới',
      'Ôn hòa và ẩm ướt trên toàn lục địa',
      'Mưa nhiều suốt 12 tháng ở mọi khu vực',
    ],
    correctIndex: 1,
    explanation:
      'Do đại bộ phận diện tích nằm giữa hai chí tuyến và ít chịu ảnh hưởng của biển vào sâu trong lục địa nên châu Phi có khí hậu nóng và khô bậc nhất thế giới.',
  },
  {
    id: 13,
    topic: 'Khí hậu',
    question: 'Vì sao khí hậu châu Phi lại khô hạn, hình thành hoang mạc rộng lớn?',
    options: [
      'Vì có quá nhiều hồ lớn ở trung tâm',
      'Vì nằm quanh vòng cực Bắc và vòng cực Nam',
      'Vì lãnh thổ rộng hình khối, đường bờ biển ít cắt xẻ và chí tuyến đi qua phần rộng lớn',
      'Vì toàn bộ châu Phi nằm ở đới lạnh',
    ],
    correctIndex: 2,
    explanation:
      'Kích thước lục địa lớn, bờ biển ít bị cắt xẻ làm ảnh hưởng của biển khó vào sâu, cộng với hai chí tuyến đi qua vùng áp cao khiến châu Phi rất khô hạn.',
  },
  {
    id: 14,
    topic: 'Khí hậu',
    question: 'Vì sao các đới khí hậu và môi trường tự nhiên châu Phi phân bố gần như đối xứng qua Xích đạo?',
    options: [
      'Vì Xích đạo đi qua gần chính giữa châu lục',
      'Vì toàn bộ lãnh thổ nằm ở bán cầu Bắc',
      'Vì châu Phi là châu lục nhỏ nhất thế giới',
      'Vì dòng biển lạnh chảy xung quanh toàn bộ bờ biển',
    ],
    correctIndex: 0,
    explanation:
      'Đường Xích đạo chạy qua gần chính giữa châu Phi, nên từ Xích đạo về hai phía Bắc và Nam lần lượt xuất hiện các đới khí hậu tương tự nhau.',
  },
  {
    id: 15,
    topic: 'Sông ngòi & môi trường',
    question: 'Con sông dài nhất châu Phi đồng thời là một trong những sông dài nhất thế giới là sông nào?',
    options: [
      'Sông A-ma-dôn',
      'Sông Nin',
      'Sông Mê Công',
      'Sông Đa-nuýp',
    ],
    correctIndex: 1,
    explanation:
      'Sông Nin dài khoảng 6.650 km, chảy từ nam lên bắc băng qua hoang mạc Xa-ha-ra rồi đổ ra Địa Trung Hải.',
  },
  {
    id: 16,
    topic: 'Sông ngòi & môi trường',
    question: 'Sông Nin đổ ra biển nào sau đây?',
    options: [
      'Biển Đỏ',
      'Ấn Độ Dương',
      'Địa Trung Hải',
      'Đại Tây Dương',
    ],
    correctIndex: 2,
    explanation:
      'Sông Nin chảy theo hướng từ nam lên bắc và tạo nên vùng đồng bằng châu thổ trù phú trước khi đổ ra Địa Trung Hải.',
  },
  {
    id: 17,
    topic: 'Sông ngòi & môi trường',
    question: 'Hoang mạc nhiệt đới lớn nhất thế giới nằm ở Bắc Phi có tên là gì?',
    options: [
      'Hoang mạc Gô-bi',
      'Hoang mạc Xa-ha-ra',
      'Hoang mạc A-ta-ca-ma',
      'Hoang mạc Na-míp',
    ],
    correctIndex: 1,
    explanation:
      'Xa-ha-ra nằm ở phía bắc châu Phi, là hoang mạc cát nóng lớn nhất trên Trái Đất với diện tích hơn 9 triệu km².',
  },
  {
    id: 18,
    topic: 'Sông ngòi & môi trường',
    question: 'Môi trường xích đạo với rừng rậm xanh quanh năm ở châu Phi tập trung chủ yếu ở đâu?',
    options: [
      'Vùng ven Biển Đỏ',
      'Bồn địa Công-gô và ven vịnh Ghi-nê',
      'Khu vực cực Nam châu Phi',
      'Phía bắc hoang mạc Xa-ha-ra',
    ],
    correctIndex: 1,
    explanation:
      'Nhờ mưa nhiều và nóng quanh năm, rừng rậm nhiệt đới xanh quanh năm phát triển mạnh nhất ở bồn địa Công-gô và vùng ven vịnh Ghi-nê.',
  },
  {
    id: 19,
    topic: 'Sông ngòi & môi trường',
    question: 'Động vật tiêu biểu của môi trường nhiệt đới (xa van) ở châu Phi là nhóm nào?',
    options: [
      'Gấu trắng Bắc Cực, chim cánh cụt, hải cẩu',
      'Sư tử, hươu cao cổ, ngựa vằn, voi châu Phi',
      'Chuột túi, gấu túi cô-a-la',
      'Gấu trúc, tuần lộc, hải ly',
    ],
    correctIndex: 1,
    explanation:
      'Đồng cỏ xa van châu Phi nổi tiếng với hệ động vật ăn cỏ (hươu cao cổ, ngựa vằn, voi, linh dương) và động vật ăn thịt (sư tử, báo săn).',
  },
  {
    id: 20,
    topic: 'Sông ngòi & môi trường',
    question: 'Hồ nước ngọt lớn nhất châu Phi nằm ở khu vực Đông Phi là hồ nào?',
    options: [
      'Hồ Bai-can',
      'Hồ Vích-to-ri-a',
      'Hồ Ca-xpi',
      'Hồ Tang-ga-ni-ca',
    ],
    correctIndex: 1,
    explanation:
      'Hồ Vích-to-ri-a là hồ lớn nhất châu Phi và là một trong những nguồn cung cấp nước quan trọng cho sông Nin.',
  },
];
