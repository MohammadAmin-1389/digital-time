setInterval(()=>{
  let now = new Date();
  let hour = now.getHours();
  let minute = now.getMinutes();
  let second = now.getSeconds();

  if (hour < 10) hour = "0" + hour;
  if (minute < 10) minute = "0" + minute;
  if (second < 10) second = "0" + second;

  document.getElementById("clock").innerText = hour + ":" + minute + ":" + second;

  let date = now.getDate();
  let month = now.getMonth();
  let year = now.getFullYear();

  document.getElementById("day").innerText = date + " DATE";
  document.getElementById("month").innerText = month + " MON";
  document.getElementById("year").innerText = year + " YEAR";

},1000)