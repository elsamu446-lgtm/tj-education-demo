const screens = [...document.querySelectorAll(".screen")];
const tabs = [...document.querySelectorAll(".tab")];
const jumpButtons = [...document.querySelectorAll(".jump-admission")];
const courseTabs = [...document.querySelectorAll(".course-tab")];
const coursePanels = [...document.querySelectorAll(".course-panel")];
const bookingForm = document.querySelector(".booking-form");
const formError = document.querySelector(".form-error");
const toast = document.querySelector(".toast");

function showPage(targetId) {
  screens.forEach((screen) => {
    const isActive = screen.id === targetId;
    screen.classList.toggle("active", isActive);
    if (isActive) {
      screen.scrollTop = 0;
    }
  });

  tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.target === targetId);
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => showPage(tab.dataset.target));
});

jumpButtons.forEach((button) => {
  button.addEventListener("click", () => showPage("admission"));
});

courseTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const courseType = tab.dataset.course;

    courseTabs.forEach((item) => {
      const isActive = item.dataset.course === courseType;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });

    coursePanels.forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.coursePanel === courseType);
    });
  });
});

function showToast() {
  toast.classList.add("show");
  window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(bookingForm);
  const requiredFields = ["student", "grade", "school", "course", "phone", "time"];
  const emptyField = requiredFields.find((field) => !String(data.get(field)).trim());
  const phone = String(data.get("phone")).trim();

  if (emptyField) {
    formError.textContent = "请完整填写学生姓名、年级、学校、意向课程、联系方式和预约时间。";
    bookingForm.querySelector(`[name="${emptyField}"]`).focus();
    return;
  }

  if (!/^\d{7,15}$/.test(phone)) {
    formError.textContent = "请填写有效的家长联系方式，支持 7-15 位数字。";
    bookingForm.querySelector('[name="phone"]').focus();
    return;
  }

  formError.textContent = "";
  bookingForm.reset();
  showToast();
});
