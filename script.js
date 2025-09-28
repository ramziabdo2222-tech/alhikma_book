document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      let user = document.getElementById("username").value;
      let pass = document.getElementById("password").value;
      if (user === "" || pass === "") {
        showToast("يجب إدخال جميع البيانات");
      } else {
        showToast("تم تسجيل الدخول بنجاح");
      }
    });
  }
  window.showToast = function (msg) {
    let toast = document.createElement("div");
    toast.className = "toastMsg";
    toast.innerText = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  };
  // Modal باستخدام jQuery
  $("#openModal").click(function () {
    $("#myModal").modal("show");
  });
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      showToast("تم إرسال رسالتك بنجاح");
    });
  }
});

