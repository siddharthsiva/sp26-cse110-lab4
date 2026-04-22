// Original code printed the time once using setTimeout.
// Modified to print the current time every second using setInterval.

function printTime() {
  console.log(new Date().toLocaleTimeString());
}

setInterval(printTime, 1000);
