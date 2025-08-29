// 1. Напишіть функцію printNumbers(from, to, interval), яка послідовно виводить у консоль цілі числа, починаючи з from і закінчуючи to, з інтервалом між виведенням сусідніх чисел у interval мс.
// Реалізуйте перший або обидва варіанти рішення:
// - Використовуючи setInterval.

// function printNumbers(from, to, interval) {
//   let current = from;
//   function tick() {
//     console.log("current :>> ", current);
//     if (current === to) {
//       clearInterval(intervalId);
//     } else {
//       current++;
//     }
//   }
//   const intervalId = setInterval(tick, interval);
// }
// printNumbers(1, 10, 1000);

// - *Використовуючи рекурсивний setTimeout

// function printNumbers(from, to, interval) {
//   function tick() {
//     console.log("from :>> ", from);
//     if (from < to) {
//       from++;
//       setTimeout(tick, interval);
//     }
//   }
//   setTimeout(tick, interval);
// }
// printNumbers(1, 10, 1000);

// 2. *Виводити посилання через певний час після завантаження сторінки. Поки посилання не відображається, на його місці виводити зворотній відлік "Зачекайте хвилин:секунд".

const spanEl = document.querySelector("#timer");

let time = 10;

function timeToLink() {
  function tick() {
    if (time > 0) {
      time--;
      setTimeout(tick, 1000);
      updateTime(time);
    } else {
      clearTimeout(timeoutId);
      spanEl.innerHTML =
        '<a href="https://www.freshcode.training/ru">Click here</a>';
    }
  }
  const timeoutId = setTimeout(tick, 1000);
}
timeToLink();

function updateTime(time) {
  spanEl.textContent = `${formatMinutes(time)} : ${formatSeconds(time)}`;
}

function formatMinutes(time) {
  const minutes = Math.floor(time / 60);
  return minutes < 10 ? `0${minutes}` : minutes;
}

function formatSeconds(time) {
  const seconds = time % 60;
  return seconds < 10 ? `0${seconds}` : seconds;
}

// Зробив через setTimeout бо приклад практика була через setInterval
// Вирішив по тренувати setTimeout