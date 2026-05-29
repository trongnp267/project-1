// AOS init
AOS.init();
// End AOS init

// Menu Mobile
const buttonMenu = document.querySelector(".header .inner-icon-menu");
if(buttonMenu) {
  const menu = document.querySelector(".header .inner-menu");
  const boxOverlay = document.querySelector(".header .box-overlay");
  const listButtonMore = menu.querySelectorAll("ul > li > i");

  buttonMenu.addEventListener("click", () => {
    menu.classList.add("show");
    boxOverlay.classList.add("show");
  })

  boxOverlay.addEventListener("click", () => {
    menu.classList.remove("show");
    boxOverlay.classList.remove("show");
  })

  listButtonMore.forEach(button => {
    button.addEventListener("click", () => {
      const li = button.closest("li");
      li.classList.toggle("show");
    })
  })
}
// End Menu Mobile

// Box Location Section 1
const boxLocationSection1 = document.querySelector(".section-1 .inner-location");
if(boxLocationSection1) {
  const inputGroup = boxLocationSection1.querySelector(".inner-input-group");
  const input = inputGroup.querySelector("input");
  const itemList = boxLocationSection1.querySelectorAll(".inner-item-tour");

  inputGroup.addEventListener("click", () => {
    boxLocationSection1.classList.add("show");
  })

  itemList.forEach(item => {
    item.addEventListener("click", () => {
      const name = item.querySelector(".inner-name").innerHTML.trim();
      input.value = name;
      boxLocationSection1.classList.remove("show");
    })
  })

  document.addEventListener("click", (event) => {
    if(!event.target.closest(".inner-location")) {
      boxLocationSection1.classList.remove("show");
    }
  })
}
// End Box Location Section 1


// Box Quantity Section 1
const boxQuantitySection1 = document.querySelector(".section-1 .inner-quantity");
if(boxQuantitySection1) {
  const inputGroup = boxQuantitySection1.querySelector(".inner-input-group");
  const itemList = boxQuantitySection1.querySelectorAll(".inner-item");

  inputGroup.addEventListener("click", () => {
    boxQuantitySection1.classList.add("show");
  })

  document.addEventListener("click", (event) => {
    if(!event.target.closest(".inner-quantity")) {
      boxQuantitySection1.classList.remove("show");
    }
  })

  const updateBoxInput = () => {
    const boxInput = inputGroup.querySelector("input");
    const inputList = boxQuantitySection1.querySelectorAll(".inner-quantity-list input");
    const valueList = [];
    inputList.forEach(input => valueList.push(input.value));
    const string = `NL: ${valueList[0]}, TE: ${valueList[1]}, EB: ${valueList[2]}`;
    boxInput.value = string;
  }

  itemList.forEach(item => {
    const buttonDown = item.querySelector(".inner-down");
    const buttonUp = item.querySelector(".inner-up");
    const input = item.querySelector("input");

    buttonUp.addEventListener("click", () => {
      input.value = parseInt(input.value) + 1;
      updateBoxInput()
    })

    buttonDown.addEventListener("click", () => {
      const value = parseInt(input.value);

      if(value >= 1) {
        input.value = parseInt(input.value) - 1;
        updateBoxInput();
      }
    })
  })
}
// End Box Quantity Section 1

// Clock Expire
const clockExpire = document.querySelector("[clock-expire]");
if(clockExpire) {
  const boxTimeList = clockExpire.querySelectorAll(".inner-number");
  const expireTimeString = clockExpire.getAttribute("clock-expire");
  const expireTime = new Date(expireTimeString);
  const clockInterval = setInterval(() => {
    const currentTime = new Date()
    const remainingTime = expireTime - currentTime;
    if(remainingTime >= 0) {
      const days = Math.floor(remainingTime / (24 * 60 * 60 * 1000));
      const hours = Math.floor(remainingTime / (60 * 60 * 1000)) % 24;
      const minutes = Math.floor(remainingTime / (60 * 1000)) % 60;
      const seconds = Math.floor(remainingTime / 1000) % 60;
      boxTimeList[0].innerHTML = days >= 10 ? days : `0${days}`;
      boxTimeList[1].innerHTML = hours >= 10 ? hours : `0${hours}`;
      boxTimeList[2].innerHTML = minutes >= 10 ? minutes : `0${minutes}`;
      boxTimeList[3].innerHTML = seconds >= 10 ? seconds : `0${seconds}`;
    } else {
      clearInterval(clockInterval);
    }
  }, 1000)
}
// End Clock Expire

// Box Filter
const buttonFilter = document.querySelector(".section-9 .inner-filter");
if(buttonFilter) {
  const boxFilter = document.querySelector(".section-9 .inner-left");
  const boxOverlay = document.querySelector(".section-9 .box-overlay");
  
  buttonFilter.addEventListener("click", () => {
    boxFilter.classList.add("show");
    boxOverlay.classList.add("show");
  })

  boxOverlay.addEventListener("click", () => {
    boxFilter.classList.remove("show");
    boxOverlay.classList.remove("show");
  })
}
// End Box Filter

// Box Tour Info
const boxTourInfo = document.querySelector(".box-tour-info");
if(boxTourInfo) {
  const buttonOutline = boxTourInfo.querySelector(".inner-button .button-outline");
  const boxContent = boxTourInfo.querySelector(".inner-content");

  buttonOutline.addEventListener("click", () => {
    if(boxContent.classList.contains("show")) {
      boxContent.classList.remove("show");
      buttonOutline.innerHTML = "Xem tất cả";
    } else {
      boxContent.classList.add("show");
      buttonOutline.innerHTML = "Ẩn bớt";
    }
  })

  // Viewer
  new Viewer(boxContent);
  // End Viewer
}
// End Box Tour Info

// Swiper Section 2
const swiperSection2 = document.querySelector(".swiper-section-2");
if(swiperSection2) {
  new Swiper(".swiper-section-2", {
    slidesPerView: 1,
    spaceBetween: 20,
    breakpoints: {
      992: {
        slidesPerView: 2,
      },
      1200: {
        slidesPerView: 3,
      },
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    autoplay: {
      delay: 4000,
      disableOnInteraction: true,
    },
  });
}
// End Swiper Section 2

// Swiper Section 3
const swiperSection3 = document.querySelector(".swiper-section-3");
if(swiperSection3) {
  new Swiper(".swiper-section-3", {
    slidesPerView: 1,
    spaceBetween: 20,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      576: {
        slidesPerView: 2,
      },
      992: {
        slidesPerView: 3,
      },
    },
    autoplay: {
      delay: 4000,
      disableOnInteraction: true,
    },
  });
}
// End Swiper Section 3

// Box Images
const boxImages = document.querySelector(".box-images");
if(boxImages) {
  // Swiper
  const swiperImagesThumb = new Swiper('.swiper-images-thumb', {
    spaceBetween: 10,
    slidesPerView: 4,
    freeMode: true,
  });
  new Swiper('.swiper-images-main', {
    spaceBetween: 5,
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    thumbs: {
      swiper: swiperImagesThumb,
    },
    breakpoints: {
      576: {
        spaceBetween: 10,
      }
    },
    autoplay: {
      delay: 4000,
      disableOnInteraction: true,
    },
  });
  // End Swiper

  // Viewer
  new Viewer(boxImages.querySelector(".swiper-images-main"));
  // End Viewer
}
// End Box Images

// Box Tour Schedule
const boxTourSchedule = document.querySelector(".box-tour-schedule");
if(boxTourSchedule) {
  // Viewer
  new Viewer(boxTourSchedule);
  // End Viewer
}
// End Box Tour Schedule

// Email Form
const emailForm = document.querySelector("#emailForm");
if(emailForm) {
  const validator = new JustValidate(emailForm);

  validator
    .addField('#email', [
      {
        rule: 'required',
        errorMessage: 'Vui lòng nhập email'
      },
      {
        rule: 'email',
        errorMessage: 'Email không đúng định dạng'
      }
    ])
    .onSuccess((event) => {
      console.log(event.target.email.value);
    });
}
// End Email Form

// Coupon Form
const couponForm = document.querySelector("#couponForm");
if(couponForm) {
  const validator = new JustValidate(couponForm);

  validator
    .addField('#coupon', [
      {
        rule: 'required',
        errorMessage: 'Vui lòng nhập mã Coupon'
      }
    ])
    .onSuccess((event) => {
      console.log(event.target.coupon.value);
    });
}
// End Coupon Form

// Order Form
const orderForm = document.querySelector("#orderForm");
if(orderForm) {
  // Validator
  const validator = new JustValidate(orderForm);

  validator
    .addField('#fullName', [
      {
        rule: 'required',
        errorMessage: 'Vui lòng nhập mã họ và tên'
      },
      {
        rule: 'minLength',
        errorMessage: 'Họ và tên phải ít nhất 5 ký tự',
        value: 5
      },
      {
        rule: 'maxLength',
        errorMessage: 'Họ và tên không được vượt quá 50 ký tự',
        value: 50
      }
    ])
    .addField('#phone', [
      {
        rule: 'required',
        errorMessage: 'Vui lòng nhập số điện thoại'
      },
      {
        rule: 'customRegexp',
        value: /^(?:\+84|0)(3|5|7|8|9)\d{8}$/,
        errorMessage: 'Số điện thoại không đúng định dạng của Việt Nam'
      }
    ])
    .onSuccess((event) => {
      const fullName = event.target.fullName.value;
      const phone = event.target.phone.value;
      const note = event.target.note.value;
      const paymentMethod = event.target.paymentMethod.value;
      console.log(fullName);
      console.log(phone);
      console.log(note);
      console.log(paymentMethod);
    });
  // End Validator

  // Ẩn/hiện thông tin chuyển khoản
  const paymentMethodList = orderForm.querySelectorAll("[name='paymentMethod']");
  const infoBank = orderForm.querySelector(".inner-info-bank");
  paymentMethodList.forEach(input => {
    input.addEventListener("change", () => {
      const value = input.value;
      if(value === "bank") {
        infoBank.style.display = "block";
      } else {
        infoBank.style.display = "none";
      }
    })
  })
  // End Ẩn/hiện thông tin chuyển khoản
}
// End Order Form