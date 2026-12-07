// ===== JAVASCRIPT DÙNG CHUNG CHO TẤ T CA ̉ CÁC TRANG =====
// 1. Kiể m tra file đã được nhúng đúng: mơ ̉ Console (F12) để xem 
console.log("Mobile Shop: common.js đã chạy");
// 2. Cập nhật năm ba ̉n quyề n ơ ̉ footer
const now = new Date();
const currentYear = now.getFullYear();
const yearElement = document.getElementById("year");
yearElement.textContent = currentYear;
// 3. Hiể n thị trạng thái mơ ̉ cử a (cử a hàng mơ ̉ từ 8:00 đế n trước 21:00)
const OPEN_HOUR = 8;
const CLOSE_HOUR = 21;
const currentHour = now.getHours();
const statusElement = document.getElementById("shop-status");
if (currentHour >= OPEN_HOUR && currentHour < CLOSE_HOUR) {
    statusElement.textContent = "Cửa hàng đang mở cửa (8:00 - 21:00)";
    statusElement.className = "status-open";
} else {
    statusElement.textContent = "Cửa hàng đã đóng cử a, mở lại lúc 8:00 sáng mai";
    statusElement.className = "status-closed";
}
console.log("Năm hiện tại: " + currentYear + ", giờ hiện tại: " + currentHour);
