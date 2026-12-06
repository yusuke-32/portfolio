// ======================================================
// スライダーの処理
// ======================================================

const target = ".splide";
const options = {
  type: "loop",
  perMove: 1, //1度に何枚動かすか
  autoWidth: true,
  speed: 1000,
  rewind: true,
  drag: true,
  updateOnMove: true,
};
const mySplide = new Splide(target, options);

mySplide.mount();

// ======================================================
// デバイスの切り替え
// ======================================================

const desktop = document.querySelector(".device-btn.desktop");
const mobile = document.querySelector(".device-btn.mobile");
const desktopViews = document.querySelectorAll(".desktop-view");
const mobileViews = document.querySelectorAll(".mobile-view");
const siteButtons = document.querySelectorAll(".site-btn");
const webSiteImgs = document.querySelectorAll(".web-site-img");

desktop.addEventListener("click", () => {
  desktop.classList.add("active");
  desktopViews.forEach((view) => view.classList.add("active"));
  mobile.classList.remove("active");
  mobileViews.forEach((view) => view.classList.remove("active"));
});
mobile.addEventListener("click", () => {
  mobile.classList.add("active");
  mobileViews.forEach((view) => view.classList.add("active"));
  desktop.classList.remove("active");
  desktopViews.forEach((view) => view.classList.remove("active"));
});

// ======================================================
// ウェブサイトの切り替え
// ======================================================

siteButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    siteButtons.forEach((item, itemIndex) => {
      item.classList.toggle("active", itemIndex === index);
    });
    webSiteImgs.forEach((img, imageIndex) => {
      img.classList.toggle("active", imageIndex === index);
    });
  });
});
