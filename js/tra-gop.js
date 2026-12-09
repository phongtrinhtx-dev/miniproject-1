// ===== BẢNG TÍNH TRẢ GÓP 0% (TRANG KHUYẾN MÃI) =====
const installmentProduct = document.getElementById("installment-product");
const monthsSelect = document.getElementById("months");
const prepaySelect = document.getElementById("prepay");
const installmentButton = document.getElementById("btn-installment");
const installmentSummary = document.getElementById("installment-summary");
const installmentBody = document.getElementById("installment-body");
// ---- Phần 1: Lập bảng trả góp bằng vòng lặp for ---
installmentButton.addEventListener("click", function () {
    const price = Number(installmentProduct.value);
    const months = Number(monthsSelect.value);
    const prepayPercent = Number(prepaySelect.value);
    const prepay = price * prepayPercent / 100;// số tiền trả trước  
    const loan = price - prepay; // số tiền còn lại phải trả góp  
    const monthly = Math.round(loan / months / 1000) * 1000; // Tiền mỗi tháng, làm tròn đến hàng nghìn 
    let remaining = loan;   // số tiề n còn nợ  
    let rows = "";          // chuỗi chứa các dòng <tr> của bảng
    for (let month = 1; month <= months; month++) {
        let pay = monthly; if (month === months) {
            pay = remaining;    // tháng cuối: trả hết phần còn lại
        } remaining = remaining - pay;
        rows = rows + "<tr>" + "<td>Tháng " + month + "</td>" + "<td>" + pay.toLocaleString("vi-VN") + " đ</td>" + "<td>" + remaining.toLocaleString("vi-VN") + " đ</td>" + "</tr>";
    }
    installmentBody.innerHTML = rows; installmentSummary.textContent = "Tra ̉ trước " + prepay.toLocaleString("vi-VN") + " đ, " + "góp " + months + " tháng, mỗi tháng khoảng " + monthly.toLocaleString("vi-VN") + " đ.";
});
// ---- Phần 2: Cần bao nhiêu tháng? (vòng lặp while) ---
const budgetInput = document.getElementById("budget");
const budgetButton = document.getElementById("btn-budget");
const budgetResult = document.getElementById("budget-result");
budgetButton.addEventListener("click", function () {
    const price = Number(installmentProduct.value); const budget = Number(budgetInput.value);
    if (budget < 100000) {
        budgetResult.textContent = "Số tiền mỗi tháng tối thiểu là 100.000 đ.";

    } else {
        let debt = price; let monthCount = 0;
        while (debt > 0) { debt = debt - budget; monthCount++; }
        budgetResult.textContent = "Tra ̉ " + budget.toLocaleString("vi-VN") + " đ mỗi tháng thì cần " + monthCount + " tháng để trả hết " + price.toLocaleString("vi-VN") + " đ.";
    }
});