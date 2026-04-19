export interface Question {
  id: number;
  content: string;
  options: string[];
  correctAnswer: number;
  isCritical: boolean;
  explanation?: string;
  image?: string;
  category: string;
}

export interface LicenseType {
  id: string;
  name: string;
  description: string;
  totalQuestions: number;
  requiredCorrect: number;
  timeLimit: number; // in minutes
}

export const licenseTypes: LicenseType[] = [
  // --- MÔ TÔ ---
  {
    id: "A1",
    name: "Hạng A1",
    description: "Xe mô tô từ trên 50cm3 đến 125cm3 hoặc công suất điện đến 11kW",
    totalQuestions: 25,
    requiredCorrect: 21,
    timeLimit: 19,
  },
  {
    id: "A",
    name: "Hạng A",
    description: "Xe mô tô trên 125cm3 hoặc công suất điện trên 11kW",
    totalQuestions: 25,
    requiredCorrect: 23,
    timeLimit: 19,
  },
  {
    id: "B1",
    name: "Hạng B1",
    description: "Xe mô tô 3 bánh và các loại xe hạng A1",
    totalQuestions: 25,
    requiredCorrect: 21,
    timeLimit: 19,
  },

  // --- Ô TÔ ---
  {
    id: "B",
    name: "Hạng B",
    description: "Xe ô tô chở người đến 9 chỗ, tải <= 3500kg",
    totalQuestions: 35,
    requiredCorrect: 32,
    timeLimit: 22,
  },
  {
    id: "C1",
    name: "Hạng C1",
    description: "Xe tải từ 3500kg đến 7500kg",
    totalQuestions: 35,
    requiredCorrect: 32,
    timeLimit: 22,
  },
  {
    id: "C",
    name: "Hạng C",
    description: "Xe tải trên 7500kg",
    totalQuestions: 40,
    requiredCorrect: 36,
    timeLimit: 24,
  },
  {
    id: "D1",
    name: "Hạng D1",
    description: "Xe ô tô chở người từ 9 đến 16 chỗ",
    totalQuestions: 40,
    requiredCorrect: 37,
    timeLimit: 24,
  },
  {
    id: "D2",
    name: "Hạng D2",
    description: "Xe ô tô chở người từ 16 đến 29 chỗ",
    totalQuestions: 45,
    requiredCorrect: 42,
    timeLimit: 26,
  },
  {
    id: "D",
    name: "Hạng D",
    description: "Xe ô tô chở người trên 29 chỗ",
    totalQuestions: 45,
    requiredCorrect: 42,
    timeLimit: 26,
  },

  // --- RƠ MOÓC ---
  {
    id: "BE",
    name: "Hạng BE",
    description: "Xe hạng B kéo rơ moóc trên 750kg",
    totalQuestions: 40,
    requiredCorrect: 37,
    timeLimit: 24,
  },
  {
    id: "C1E",
    name: "Hạng C1E",
    description: "Xe hạng C1 kéo rơ moóc trên 750kg",
    totalQuestions: 40,
    requiredCorrect: 37,
    timeLimit: 24,
  },
  {
    id: "CE",
    name: "Hạng CE",
    description: "Xe hạng C kéo rơ moóc trên 750kg",
    totalQuestions: 45,
    requiredCorrect: 42,
    timeLimit: 26,
  },
  {
    id: "D1E",
    name: "Hạng D1E",
    description: "Xe hạng D1 kéo rơ moóc trên 750kg",
    totalQuestions: 45,
    requiredCorrect: 42,
    timeLimit: 26,
  },
  {
    id: "D2E",
    name: "Hạng D2E",
    description: "Xe hạng D2 kéo rơ moóc trên 750kg",
    totalQuestions: 45,
    requiredCorrect: 42,
    timeLimit: 26,
  },
  {
    id: "DE",
    name: "Hạng DE",
    description: "Xe hạng D kéo rơ moóc trên 750kg",
    totalQuestions: 45,
    requiredCorrect: 42,
    timeLimit: 26,
  },
];

export const questions: Question[] = [
  // --- LUẬT MỚI 2025 ---
  {
    id: 101,
    content: "Theo Luật 2024, mỗi Giấy phép lái xe có bao nhiêu điểm?",
    options: ["10 điểm.", "12 điểm.", "15 điểm.", "20 điểm."],
    correctAnswer: 1,
    isCritical: true,
    explanation: "Theo Điều 58 Luật 2024, mỗi GPLX có 12 điểm dùng để quản lý việc chấp hành pháp luật.",
    category: "Luật Giao thông 2025"
  },
  {
    id: 102,
    content: "Người lái xe máy được phép chở tối đa hai người trong trường hợp nào (Luật 2025)?",
    options: [
      "Chở người bệnh đi cấp cứu; áp giải người vi phạm pháp luật.",
      "Trẻ em dưới 12 tuổi; người già yếu hoặc người khuyết tật.",
      "Cả hai ý trên đều đúng."
    ],
    correctAnswer: 2,
    isCritical: false,
    explanation: "Luật 2025 bổ sung thêm trường hợp trẻ em dưới 12 tuổi, người già yếu hoặc người khuyết tật được chở thêm tối đa 2 người.",
    category: "Luật Giao thông 2025"
  },
  {
    id: 103,
    content: "Trẻ em dưới bao nhiêu tuổi không được ngồi cùng hàng ghế với người lái xe ô tô (Luật 2025)?",
    options: ["Dưới 6 tuổi.", "Dưới 10 tuổi và cao dưới 1,35m.", "Dưới 12 tuổi."],
    correctAnswer: 1,
    isCritical: true,
    explanation: "Trẻ em dưới 10 tuổi và chiều cao dưới 1,35m không được ngồi ghế trước.",
    category: "Luật Giao thông 2025"
  },
  {
    id: 105,
    content: "Người lái xe ô tô đưa đón học sinh phải có tối thiểu bao nhiêu năm kinh nghiệm?",
    options: ["1 năm.", "2 năm lái xe vận tải hành khách.", "3 năm.", "5 năm."],
    correctAnswer: 1,
    isCritical: false,
    explanation: "Người lái xe ô đưa đón học sinh phải có tối thiểu 02 năm kinh nghiệm lái xe vận tải hành khách.",
    category: "Luật Giao thông 2025"
  },

  // --- KHÁI NIỆM & QUY TẮC ---
  {
    id: 1,
    content: "Khái niệm 'Phương tiện giao thông đường bộ' bao gồm những loại nào (Cập nhật 2025)?",
    options: [
      "Xe cơ giới, xe thô sơ.",
      "Xe cơ giới, xe thô sơ và xe điện, xe tự hành (có điều kiện).",
      "Chỉ bao gồm xe ô tô và xe mô tô."
    ],
    correctAnswer: 1,
    isCritical: false,
    category: "Khái niệm và quy tắc"
  },
  {
    id: 201,
    content: "Người điều khiển phương tiện tham gia giao thông mà trong cơ thể có chất ma túy có bị nghiêm cấm không?",
    options: ["Bị nghiêm cấm.", "Không bị nghiêm cấm.", "Không bị nghiêm cấm nếu nồng độ thấp."],
    correctAnswer: 0,
    isCritical: true,
    category: "Khái niệm và quy tắc"
  },
  {
    id: 202,
    content: "Sử dụng rượu bia khi lái xe, nếu bị phát hiện thì bị xử lý như thế nào?",
    options: [
      "Chỉ bị nhắc nhở.",
      "Bị xử phạt hành chính hoặc có thể bị xử lý hình sự tùy theo mức độ vi phạm.",
      "Không bị xử lý nếu không gây tai nạn."
    ],
    correctAnswer: 1,
    isCritical: true,
    category: "Khái niệm và quy tắc"
  },
  {
    id: 203,
    content: "Bạn đang lái xe phía trước có một xe cứu thương đang phát tín hiệu ưu tiên bạn có được phép vượt không?",
    options: ["Được vượt khi đang vội.", "Được vượt khi đảm bảo an toàn.", "Không được vượt."],
    correctAnswer: 2,
    isCritical: true,
    category: "Khái niệm và quy tắc"
  },

  // --- BIỂN BÁO (Cập nhật hình ảnh) ---
  {
    id: 6,
    content: "Biển nào báo hiệu 'Giao nhau có tín hiệu đèn'?",
    options: ["Biển 1", "Biển 2", "Biển 3"],
    image: "https://vanchuyenachau.com.vn/wp-content/uploads/2021/04/bien-bao-giao-nhau-co-tin-hieu-den-w209.png",
    correctAnswer: 2,
    isCritical: false,
    category: "Hệ thống biển báo"
  },
  {
    id: 301,
    content: "Biển nào báo hiệu 'Đường dành cho xe thô sơ'?",
    options: ["Biển 1", "Biển 2", "Biển 3"],
    image: "https://daotaolaixe.com/wp-content/uploads/2020/07/cau-366.jpg",
    correctAnswer: 0,
    isCritical: false,
    category: "Hệ thống biển báo"
  },
  {
    id: 302,
    content: "Biển nào báo hiệu 'Sắp đến chỗ giao nhau nguy hiểm'?",
    options: ["Biển 1", "Biển 2", "Biển 3", "Cả 3 biển"],
    image: "https://daotaolaixe.com/wp-content/uploads/2020/07/cau-334.jpg",
    correctAnswer: 3,
    isCritical: false,
    category: "Hệ thống biển báo"
  },
  {
    id: 304,
    content: "Biển nào báo hiệu 'Giao nhau với đường sắt có rào chắn'?",
    options: ["Biển 1", "Biển 2", "Biển 3"],
    image: "https://daotaolaixe.com/wp-content/uploads/2020/07/cau-331.jpg",
    correctAnswer: 0,
    isCritical: false,
    category: "Hệ thống biển báo"
  },
  {
    id: 305,
    content: "Biển nào báo hiệu 'Đường bị hẹp cả hai bên'?",
    options: ["Biển 1", "Biển 2", "Biển 3", "Biển 1 và 2"],
    image: "https://daotaolaixe.com/wp-content/uploads/2020/07/cau-348.jpg",
    correctAnswer: 0,
    isCritical: false,
    category: "Hệ thống biển báo"
  },
  {
    id: 306,
    content: "Biển nào cấm xe đạp đi vào?",
    options: ["Biển 1", "Biển 2", "Biển 3"],
    image: "https://daotaolaixe.com/wp-content/uploads/2020/07/cau-323.jpg",
    correctAnswer: 1,
    isCritical: false,
    category: "Hệ thống biển báo"
  },
  {
    id: 307,
    content: "Biển nào chỉ dẫn 'Đường dành cho xe ô tô'?",
    options: ["Biển 1", "Biển 2"],
    image: "https://daotaolaixe.com/wp-content/uploads/2020/07/cau-409.jpg",
    correctAnswer: 0,
    isCritical: false,
    category: "Hệ thống biển báo"
  },

  // --- SA HÌNH (Cập nhật hình ảnh) ---
  {
    id: 11,
    content: "Xe nào được quyền đi trước trong trường hợp này?",
    options: ["Xe con", "Xe của bạn"],
    image: "https://daotaolaixe.com/wp-content/uploads/2020/07/cau-489.jpg",
    correctAnswer: 0,
    isCritical: false,
    category: "Giải thế sa hình"
  },
  {
    id: 401,
    content: "Thứ tự các xe đi như thế nào là đúng quy tắc giao thông?",
    options: [
      "Xe công an, xe con, xe tải, xe khách.",
      "Xe công an, xe xe tải, xe con, xe khách.",
      "Xe con, xe tải, xe công an, xe khách."
    ],
    image: "https://daotaolaixe.com/wp-content/uploads/2020/07/cau-493.jpg",
    correctAnswer: 0,
    isCritical: false,
    category: "Giải thế sa hình"
  },
  {
    id: 402,
    content: "Theo hướng mũi tên, những hướng nào xe gắn máy đi được?",
    options: ["Hướng 1", "Hướng 1 và 3", "Cả 3 hướng"],
    image: "https://daotaolaixe.com/wp-content/uploads/2020/07/cau-501.jpg",
    correctAnswer: 2,
    isCritical: false,
    explanation: "Biển hướng 2 cấm xe mô tô, không cấm xe gắn máy.",
    category: "Giải thế sa hình"
  },
  {
    id: 404,
    content: "Thứ tự các xe đi như thế nào là đúng quy tắc giao thông?",
    options: [
      "Xe khách, xe tải, xe con.",
      "Xe tải, xe khách, xe con.",
      "Xe con, xe khách, xe tải."
    ],
    image: "https://daotaolaixe.com/wp-content/uploads/2020/07/cau-486.jpg",
    correctAnswer: 1,
    isCritical: false,
    category: "Giải thế sa hình"
  },
  {
    id: 405,
    content: "Xe nào vi phạm quy tắc giao thông?",
    options: ["Xe khách", "Xe tải", "Xe con", "Xe mô tô"],
    image: "https://daotaolaixe.com/wp-content/uploads/2020/07/cau-506.jpg",
    correctAnswer: 1,
    isCritical: false,
    explanation: "Xe tải đi vào làn đường dành cho xe khách và xe con.",
    category: "Giải thế sa hình"
  },
  {
    id: 406,
    content: "Các xe đi theo hướng mũi tên, xe nào vi phạm quy tắc giao thông?",
    options: [
      "Xe khách, xe tải, xe mô tô.",
      "Xe tải, xe con, xe mô tô.",
      "Xe khách, xe con, xe mô tô."
    ],
    image: "https://daotaolaixe.com/wp-content/uploads/2020/07/cau-507.jpg",
    correctAnswer: 0,
    isCritical: false,
    category: "Giải thế sa hình"
  },

  // --- KỸ THUẬT & ĐẠO ĐỨC ---
  {
    id: 501,
    content: "Khi điều khiển xe ô tô rẽ phải ở chỗ đường giao nhau, người lái xe cần thực hiện các thao tác nào?",
    options: [
      "Cách chỗ rẽ khoảng 30m có tín hiệu rẽ phải, quan sát an toàn, bám sát lề đường bên phải, giảm tốc độ.",
      "Cách chỗ rẽ khoảng 10m có tín hiệu rẽ phải, quan sát an toàn, rẽ nhanh sang làn đường khác.",
      "Có tín hiệu rẽ và rẽ ngay."
    ],
    correctAnswer: 0,
    isCritical: false,
    category: "Kỹ thuật lái xe"
  },
  {
    id: 502,
    content: "Người lái xe có văn hóa khi tham gia giao thông phải đáp ứng các điều kiện nào dưới đây?",
    options: [
      "Có trách nhiệm với bản thân và cộng đồng; tôn trọng, nhường nhịn người khác.",
      "Tận tình giúp đỡ người tham gia giao thông gặp hoạn nạn; giúp đỡ người khuyết tật, trẻ em và người già.",
      "Cả ý 1 và ý 2."
    ],
    correctAnswer: 2,
    isCritical: false,
    category: "Văn hóa và đạo đức lái xe"
  },
  {
    id: 503,
    content: "Khi xảy ra tai nạn giao thông, người lái xe và người có mặt tại hiện trường phải thực hiện các công việc gì?",
    options: [
      "Đặt biển báo hiệu hoặc phát tín hiệu cảnh báo; bảo vệ hiện trường; giúp đỡ người bị nạn.",
      "Rời khỏi hiện trường ngay lập tức.",
      "Chụp ảnh rồi đi tiếp."
    ],
    correctAnswer: 0,
    isCritical: true,
    category: "Văn hóa và đạo đức lái xe"
  }
];
