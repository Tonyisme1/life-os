// ===============================
// PHẦN 1: MENU RESPONSIVE
// Khi bấm nút ☰, menu sẽ hiện/ẩn trên mobile
// ===============================

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function () {
  navMenu.classList.toggle("active");
});

// Khi bấm vào link trong menu thì tự đóng menu
const menuLinks = document.querySelectorAll(".nav-menu a");

menuLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navMenu.classList.remove("active");
  });
});

// ===============================
// PHẦN 2: FAQ ACCORDION
// Khi bấm câu hỏi, phần trả lời sẽ mở ra
// ===============================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function (item) {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", function () {
    item.classList.toggle("active");
  });
});

// ===============================
// PHẦN 3: VALIDATE FORM ĐẶT CƠM
// Kiểm tra dữ liệu trước khi gửi đơn
// ===============================

const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function (event) {
  // Ngăn form reload trang
  event.preventDefault();

  // Lấy dữ liệu từ input
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const dish = document.getElementById("dish").value.trim();
  const quantity = document.getElementById("quantity").value.trim();
  const address = document.getElementById("address").value.trim();

  // Lấy các thẻ báo lỗi
  const nameError = document.getElementById("nameError");
  const phoneError = document.getElementById("phoneError");
  const dishError = document.getElementById("dishError");
  const quantityError = document.getElementById("quantityError");
  const addressError = document.getElementById("addressError");
  const successMessage = document.getElementById("successMessage");

  // Reset lỗi cũ
  nameError.textContent = "";
  phoneError.textContent = "";
  dishError.textContent = "";
  quantityError.textContent = "";
  addressError.textContent = "";
  successMessage.textContent = "";

  let isValid = true;

  // Kiểm tra họ tên
  if (name === "") {
    nameError.textContent = "Vui lòng nhập họ tên.";
    isValid = false;
  }

  // Kiểm tra số điện thoại
  // Regex này kiểm tra số điện thoại Việt Nam đơn giản: bắt đầu bằng 0 và có 10 số
  const phoneRegex = /^0\d{9}$/;

  if (phone === "") {
    phoneError.textContent = "Vui lòng nhập số điện thoại.";
    isValid = false;
  } else if (!phoneRegex.test(phone)) {
    phoneError.textContent = "Số điện thoại không hợp lệ. Ví dụ: 0901234567.";
    isValid = false;
  }

  // Kiểm tra món ăn
  if (dish === "") {
    dishError.textContent = "Vui lòng chọn món muốn đặt.";
    isValid = false;
  }

  // Kiểm tra số lượng
  if (quantity === "") {
    quantityError.textContent = "Vui lòng nhập số lượng.";
    isValid = false;
  } else if (Number(quantity) <= 0) {
    quantityError.textContent = "Số lượng phải lớn hơn 0.";
    isValid = false;
  }

  // Kiểm tra địa chỉ
  if (address === "") {
    addressError.textContent = "Vui lòng nhập địa chỉ giao cơm.";
    isValid = false;
  }

  // Nếu dữ liệu hợp lệ
  if (isValid) {
    successMessage.textContent =
      "Đặt cơm thành công! Phú Food sẽ liên hệ xác nhận đơn.";

    // Reset form sau khi gửi
    orderForm.reset();
  }
});
