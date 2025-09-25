// console.log(sana.getDate()); bugungi kun
// console.log(sana.getDay()); hafta kuni
// console.log(sana.getFullYear()); yillar
// console.log(sana.getHours()); soat
// console.log(sana.getMilliseconds()) milisikunt
// console.log(sana.getMinutes()); minut
// console.log(sana.getMonth() + 1);
// console.log(sana.getSeconds()); sekunt chqarib beradi

let sana = new Date();

let secund = document.querySelector(".secund");
let minut = document.querySelector(".minut");
let hour = document.querySelector(".hour");
let day = document.querySelector(".day");
let month = document.querySelector(".month");
let year = document.querySelector(".year");

  
  
  
setInterval(() => {
  let sana = new Date();

secund.innerHTML = sana.getSeconds();
  minut.innerHTML = sana.getMinutes();
  hour.innerHTML = sana.getHours();
  day.innerHTML = sana.getDate();
  month.innerHTML = sana.getMonth() + 1;
  year.innerHTML = sana.getFullYear();
}, 1000);
