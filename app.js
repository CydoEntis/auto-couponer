 let availableCoupons = document.querySelectorAll(".available-to-clip");

  for (let coupon of Array.from(availableCoupons).reverse()) {
    coupon.click();
  }
