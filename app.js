let btn = document.querySelector("button");
let para = document.querySelector("p");

const quotes = [
  "Dream big, work hard",
  "Stay humble, stay strong",
  "Focus on the positive",
  "Believe in your dreams",
  "Success demands hard work",
  "Never stop learning",
  "Discipline beats motivation",
  "Push limits, break barriers",
  "Consistency creates miracles",
  "Small steps, big impact",
  "Think less, do more",
  "Progress, not perfection",
  "Failure teaches true strength",
  "Work smart, not hard",
  "Be your own hero",
  "Create your own luck",
  "Patience is real power",
  "Courage changes everything",
  "Grind now, shine later",
  "Turn pain into power"
];


btn.addEventListener("click", function() {
    let val = Math.floor(Math.random() * quotes.length);
    para.innerText = quotes[val];

});