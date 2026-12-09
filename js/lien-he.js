// ===== KIỂ M TRA FORM LIÊN HỆ =====
const MAX_LENGTH = 500; // nội dung tố i đa 500 ký tự 
const MIN_LENGTH = 10;    // nội dung tố i thiể u 10 ký tự
const contactForm = document.getElementById("contact-form");
const fullnameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const fullnameError = document.getElementById("fullname-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const messageCount = document.getElementById("message-count");
const formResult = document.getElementById("form-result");
// 1. Đếm số ký tự mỗi khi người dùng gõ vào ô Nội dung
messageInput.addEventListener("input", function () {
    const length = messageInput.value.length;
    messageCount.textContent = length + "/" + MAX_LENGTH + " ký tự";
    messageCount.className = length > MAX_LENGTH ? "count over" : "count";
});
// 2. Kiểm tra dữ liệu khi bấ m "Gửi tin nhắ n"
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    // chặn việc tải lại trang
    const fullname = fullnameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    let isValid = true;
    // 2a. Họ tên: không được để trống, ít nhất 2 ký tự
    if (fullname === "") {
        fullnameError.textContent = "Vui lòng nhập họ và tên.";
        isValid = false;
    } else if (fullname.length < 2) {
        fullnameError.textContent = "Họ và tên phải có ít nhất 2 ký tự.";
        isValid = false;
    } else { fullnameError.textContent = ""; }
    // 2b. Email: không trố ng, có @ (không đứng đầu) và có dấu chấm
    const atPosition = email.indexOf("@");
    if (email === "") {
        emailError.textContent = "Vui lòng nhập email.";
        isValid = false;
    } else if (atPosition < 1 || email.indexOf(".") === -1) { emailError.textContent = "Email không đúng định dạng, ví dụ: ten@gmail.com"; isValid = false; } else { emailError.textContent = ""; }
    // 2c. Nội dung: từ 10 đế n 500 ký tự
    if (message.length < MIN_LENGTH || message.length > MAX_LENGTH) {
        messageError.textContent = "Nội dung phải từ " + MIN_LENGTH + " đến " + MAX_LENGTH + " ký tự.";
        isValid = false;
    } else { messageError.textContent = ""; }
    // 3. Nếu tất cả hợp lệ thì hỏi xác nhận
    if (isValid) {
        const isConfirmed = confirm("Bạn có chắc muốn gửi tin nhắn này?");
        if (isConfirmed) {
            formResult.textContent = "Cảm ơn " + fullname + "! Mobile Shop sẽ phản hồi qua email " + email + " sớm nhất.";
            formResult.className = "form-result success"; contactForm.reset(); messageCount.textContent = "0/" + MAX_LENGTH + " ký tự";
        }
    } else {
        formResult.textContent = "Vui lòng sửa các lỗi được đánh dấu màu đỏ.";
        formResult.className = "form-result error";
    }
});