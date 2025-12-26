
import { NewsItem, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'association', name: 'HIỆP HỘI CHUYỂN ĐỘNG', subItems: ['HỢP TÁC QUỐC TẾ', 'AN SINH XÃ HỘI', 'HỘI NGHỊ - HỘI THẢO'] },
  { id: 'feed-movement', name: 'CHUYỂN ĐỘNG SỐ NGÀNH FEED (Feedtech 4.0)', subItems: ['NGUYÊN LIỆU THỨC ĂN', 'DINH DƯỠNG GIA SÚC', 'DINH DƯỠNG GIA CẦM', 'DINH DƯỠNG THUỶ SẢN', 'PHÂN TÍCH CHUYÊN SÂU'] },
  { id: 'market', name: 'THỊ TRƯỜNG 24/7', subItems: ['XU HƯỚNG THỊ TRƯỜNG', 'DỰ BÁO TĂNG TRƯỞNG', 'DANH MỤC CÁC CÔNG TY', 'TỶ SẢN XUẤT THỨC ĂN'] },
  { id: 'science', name: 'KHOA HỌC & NGHIÊN CỨU', subItems: ['KIẾN THỨC CHUNG', 'DINH DƯỠNG GIA SÚC', 'DINH DƯỠNG GIA CẦM', 'DINH DƯỠNG CHÓ MÈO', 'DINH DƯỠNG THUỶ SẢN'] },
  { id: 'business', name: 'DOANH NGHIỆP XANH', subItems: ['SẢN PHẨM MỚI', 'CHUYỂN ĐỘNG', 'DOANH NGHIỆP XANH', 'CHUYỂN ĐỔI SỐ'] },
  { id: 'media', name: 'FEED MEDIA', subItems: ['VIDEO CLIP', 'PHÓNG SỰ', 'TVC', 'ẢNH', 'EMAGAZINE'] }
];

export const ASSOCIATION_MEMBERS = [
  { name: 'Thực phẩm An Giang', logo: 'https://hiephoithucanchannuoi.vn/upload/logo/cp-vietnam.png' },
  { name: 'CÔNG TY TNHH TM - DV AN HUY', logo: 'https://hiephoithucanchannuoi.vn/upload/logo/cargill.png' },
  { name: 'CÔNG TY CỔ PHẦN TẬP ĐOÀN DABACO VIỆT NAM', logo: 'https://hiephoithucanchannuoi.vn/upload/logo/dabaco.png' },
  { name: 'CÔNG TY TNHH NHÂN LỘC', logo: 'https://hiephoithucanchannuoi.vn/upload/logo/cj.png' },
  { name: 'CÔNG TY TNHH VƯƠNG SƠN', logo: 'https://hiephoithucanchannuoi.vn/upload/logo/emivest.png' },
  { name: 'GREENFEED VIỆT NAM', logo: 'https://hiephoithucanchannuoi.vn/upload/logo/greenfeed.png' },
  { name: 'TẬP ĐOÀN MAVIN', logo: 'https://hiephoithucanchannuoi.vn/upload/logo/mavin.png' },
  { name: 'TẬP ĐOÀN HÒA PHÁT', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Logo_Hòa_Phát.svg/1200px-Logo_Hòa_Phát.svg.png' },
];

export const RAW_MATERIAL_PRICES = [
  { name: 'Ngô hạt (Corn)', price: '6.450', unit: 'đ/kg', change: '+50', trend: 'up' },
  { name: 'Khô đậu tương (Soybean)', price: '12.800', unit: 'đ/kg', change: '-120', trend: 'down' },
  { name: 'Cám gạo trích ly', price: '5.200', unit: 'đ/kg', change: '0', trend: 'stable' },
  { name: 'Bột cá 60% đạm', price: '32.500', unit: 'đ/kg', change: '+300', trend: 'up' },
  { name: 'Lúa mì (Wheat)', price: '7.100', unit: 'đ/kg', change: '-30', trend: 'down' },
  { name: 'Lysine', price: '38.000', unit: 'đ/kg', change: '+500', trend: 'up' },
  { name: 'Methionine', price: '62.000', unit: 'đ/kg', change: '-200', trend: 'down' },
];

export const MAIN_FEATURED: NewsItem = {
  id: 'main-1',
  title: 'Hội nghị tổng kết ban chấp hành Hiệp hội thức ăn chăn nuôi - Một năm hoạt động bền bỉ và thành công',
  excerpt: 'Chiều ngày 13/12/2024, tại trụ sở văn phòng đặt tại tỉnh Bắc Ninh, BCH Hiệp hội Thức ăn Chăn nuôi Việt Nam đã tổ chức thành công Hội nghị Tổng kết hoạt động năm 2024 và triển khai phương hướng nhiệm vụ năm 2025.',
  imageUrl: 'https://images.unsplash.com/photo-1595113316349-9fa4eb24f884?q=80&w=1200&auto=format&fit=crop',
  date: '13/12/2024 09:11',
  category: 'HIỆP HỘI CHUYỂN ĐỘNG'
};

export const SIDEBAR_NEWS: NewsItem[] = [
  { id: 'side-1', title: 'Top 10 Công ty Thức ăn chăn nuôi uy tín năm 2024', imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=400&auto=format&fit=crop', date: '06/12/2024 09:11', category: 'THỊ TRƯỜNG 24/7' },
  { id: 'side-2', title: 'Bổ sung sắt uống để phòng ngừa thiếu máu ở heo con sơ sinh', imageUrl: 'https://images.unsplash.com/photo-1597526044392-7f73024647bd?q=80&w=400&auto=format&fit=crop', date: '06/12/2024 09:11', category: 'KHOA HỌC & NGHIÊN CỨU' },
  { id: 'side-3', title: 'Màu đỏ may mắn của giống gà Mía số 1', imageUrl: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=400&auto=format&fit=crop', date: '06/12/2024 09:50', category: 'DOANH NGHIỆP XANH' },
  { id: 'side-4', title: 'Nghiên cứu sự đa hình vùng D-loop của giống chó H\'Mông cộc đuôi ứng dụng trong công tác bảo tồn', imageUrl: 'https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?q=80&w=400&auto=format&fit=crop', date: '06/12/2024 12:50', category: 'KHOA HỌC & NGHIÊN CỨU' },
  { id: 'side-5', title: 'Đánh giá tác động của biến đổi khí hậu đến nguồn cung nguyên liệu', imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=400&auto=format&fit=crop', date: '06/12/2024 09:11', category: 'THỊ TRƯỜNG 24/7' }
];

export const MARKET_NEWS: NewsItem[] = [
  { id: 'mk-1', title: 'Top 10 Công ty Thức ăn chăn nuôi uy tín năm 2024', imageUrl: 'https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?q=80&w=600&auto=format&fit=crop', date: '06/12/2024 09:11', category: 'THỊ TRƯỜNG 24/7' },
  { id: 'mk-2', title: 'Ngành thức ăn chăn nuôi nhập siêu 2,65 tỷ USD', imageUrl: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?q=80&w=600&auto=format&fit=crop', date: '06/12/2024 09:11', category: 'THỊ TRƯỜNG 24/7' },
  { id: 'mk-3', title: 'Giá nhiều loại nguyên liệu thức ăn chăn nuôi nhập khẩu đã giảm', imageUrl: 'https://images.unsplash.com/photo-1534951009808-dfd006130e4d?q=80&w=600&auto=format&fit=crop', date: '06/12/2024 09:50', category: 'THỊ TRƯỜ EN 24/7' },
  { id: 'mk-4', title: 'Việt Nam ngày càng thu hút các nhà sản xuất thức ăn chăn nuôi', imageUrl: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=600&auto=format&fit=crop', date: '06/12/2024 09:50', category: 'THỊ TRƯỜNG 24/7' },
  { id: 'mk-5', title: 'Giá đậu tương thế giới đạt đỉnh 6 tháng do lo ngại nguồn cung', imageUrl: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=600&auto=format&fit=crop', date: '05/12/2024 08:30', category: 'THỊ TRƯỜNG 24/7' },
  { id: 'mk-6', title: 'Cước vận tải biển hạ nhiệt, doanh nghiệp feed thở phào', imageUrl: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?q=80&w=600&auto=format&fit=crop', date: '04/12/2024 14:15', category: 'THỊ TRƯỜNG 24/7' }
];

export const INT_COOP_NEWS: NewsItem[] = [
  { id: 'ic-1', title: 'Bộ trưởng Bộ Nông nghiệp Cuba và đoàn công tác thăm và làm việc tại VFA', imageUrl: 'https://images.unsplash.com/photo-1573164713988-821c3053633d?q=80&w=600&auto=format&fit=crop', date: '06/12/2024 09:11', category: 'HIỆP HỘI CHUYỂN ĐỘNG' },
  { id: 'ic-2', title: 'Trao tặng hơn 190 tỷ đồng hỗ phục hồi sản xuất chăn nuôi và nuôi trồng thủy sản', imageUrl: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=600&auto=format&fit=crop', date: '10/12/2024 09:11', category: 'HIỆP HỘI CHUYỂN ĐỘNG' },
  { id: 'ic-3', title: 'Phát huy hiệu quả vacxin và thuốc thú y trong phòng, chống dịch bệnh', imageUrl: 'https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?q=80&w=600&auto=format&fit=crop', date: '07/12/2024 09:50', category: 'HIỆP HỘI CHUYỂN ĐỘNG' }
];

export const SCIENCE_NEWS: NewsItem[] = [
  { id: 'sci-1', title: 'Bổ sung sắt uống để phòng ngừa thiếu máu ở heo con sơ sinh', imageUrl: 'https://images.unsplash.com/photo-1532187863486-abf51ad990c9?q=80&w=600&auto=format&fit=crop', date: '06/12/2024 09:11', category: 'KHOA HỌC & NGHIÊN CỨU' },
  { id: 'sci-2', title: 'Giảm protein thô trong chăn nuôi: Cân bằng lợi ích và rủi ro', imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=600&auto=format&fit=crop', date: '12/12/2024 08:15', category: 'KHOA HỌC & NGHIÊN CỨU' },
  { id: 'sci-3', title: 'Hình ảnh siêu quang phổ có thể phát hiện độc tố nấm mốc trong thức ăn gia cầm', imageUrl: 'https://images.unsplash.com/photo-1530210124550-912dc1381cb8?q=80&w=600&auto=format&fit=crop', date: '03/12/2024 15:18', category: 'KHOA HỌC & NGHIÊN CỨU' },
  { id: 'sci-4', title: 'Một sức khỏe - Cách tiếp cận toàn diện giúp cải thiện an toàn thực phẩm', imageUrl: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=600&auto=format&fit=crop', date: '06/12/2024 09:50', category: 'KHOA HỌC & NGHIÊN CỨU' }
];

export const FEED_DIGITAL_NEWS: NewsItem[] = [
  { id: 'digital-1', title: 'Số hóa quản trị kho vận tại các nhà máy thức ăn chăn nuôi quy mô lớn', imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600&auto=format&fit=crop', date: '18/12/2024 07:11', category: 'CHUYỂN ĐỘNG SỐ NGÀNH FEED (Feedtech 4.0)' },
  { id: 'digital-2', title: 'Blockchain - Giải pháp truy xuất nguồn gốc nguyên liệu thức ăn chăn nuôi nhập khẩu', imageUrl: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=600&auto=format&fit=crop', date: '17/12/2024 09:11', category: 'CHUYỂN ĐỘNG SỐ NGÀNH FEED (Feedtech 4.0)' },
  { id: 'digital-3', title: 'Cảm biến IoT trong quản lý điều kiện bảo quản silo nguyên liệu', imageUrl: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?q=80&w=600&auto=format&fit=crop', date: '16/12/2024 13:45', category: 'CHUYỂN ĐỘNG SỐ NGÀNH FEED (Feedtech 4.0)' }
];

export const GREEN_BUSINESS_NEWS: NewsItem[] = [
  { id: 'gb-1', title: 'Tin chỉ gà đẻ không nhốt lồng - cánh cửa mở cho chăn nuôi bền vững tại Việt Nam', imageUrl: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=600&auto=format&fit=crop', date: '16/12/2024 07:31', category: 'DOANH NGHIỆP XANH' },
  { id: 'gb-2', title: 'Trứng hạnh phúc từ những đàn gà tự do', imageUrl: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=600&auto=format&fit=crop', date: '12/12/2024 09:30', category: 'DOANH NGHIỆP XANH' },
  { id: 'gb-3', title: 'Top công ty chăn nuôi heo lớn nhất thế giới năm 2024', imageUrl: 'https://images.unsplash.com/photo-1509391366360-fe58f9671767?q=80&w=600&auto=format&fit=crop', date: '16/12/2024 15:50', category: 'DOANH NGHIỆP XANH' }
];

export const VIDEO_NEWS: NewsItem[] = [
  { id: 'vid-1', title: 'Phóng sự: Toàn cảnh dây chuyền sản xuất thức ăn chăn nuôi 4.0 tại Long An', imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600&auto=format&fit=crop', date: '20/12/2024 09:11', category: 'FEED MEDIA' },
  { id: 'vid-2', title: 'Video clip: Quy trình kiểm tra chất lượng nguyên liệu đầu vào', imageUrl: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=600&auto=format&fit=crop', date: '16/12/2024 07:31', category: 'FEED MEDIA' },
  { id: 'vid-3', title: 'TVC: Giới thiệu giải pháp dinh dưỡng gia súc thế hệ mới', imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600&auto=format&fit=crop', date: '12/12/2024 09:30', category: 'FEED MEDIA' }
];

export const SOCIAL_SECURITY_NEWS: NewsItem[] = [];
export const CONFERENCE_NEWS: NewsItem[] = [];
