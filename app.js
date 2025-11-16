//מגישים מיטל ישראל ולירן אדלשטיין
const http = require("http");
const fs = require("fs");
const path = require("path");
function randomWord() {
  const letter = String.fromCharCode(97 + Math.floor(Math.random() * 26));
  const num = Math.floor(1 + Math.random() * 100);
  return letter + num;
}

let filesToCreate = 3;
let maxLines2 = 0;
//יצירת קבצים עם מס שורות ומילים רנדומליות
for (let i = 1; i <= filesToCreate; i++) {
  let text = "";
  const numLines = Math.random() * 10 + 1;
  if (numLines > maxLines2) maxLines2 = numLines;

  for (let j = 1; j <= numLines; j++) {
    text += randomWord() + "\n"; // מוסיף מילה רנדומלית ועוד מעבר שורה
  }
  fs.writeFileSync(`${i}.txt`, text);
}

maxLines2 = Math.floor(maxLines2);
let combinedText = ""; // משתנה לאיסוף התוכן
let used = [0, 0, 0]; //מערך ששומר את השורה האחרונה בה עצרנו בכל קובץ
for (let i = 1; i <= maxLines2; i++) {
  //מעבר על שורות

  for (let k = 1; k <= filesToCreate; k++) {
    //מעבר על קבצים

    let text = fs.readFileSync(`${k}.txt`, "utf-8");
    let lines = text.split("\n");
    for (let j = 0; j < i && used[k - 1] < lines.length - 1; j++) {
      if (lines[j]) combinedText += lines[used[k - 1]] + "\n";
      used[k - 1]++;
    }
  }
}
fs.writeFileSync("app.txt", combinedText);
