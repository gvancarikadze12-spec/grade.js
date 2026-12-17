// hw04: ქულის მიხედვით შეფასების გამოთვლა
// გაშვება: node grade.js 91

const score = Number(process.argv[2]);
let grade;

if (process.argv[2] === undefined || Number.isNaN(score) || score < 0 || score > 100) {
  console.log("შეიყვანე ქულა 0-დან 100-მდე, მაგალითად: node grade.js 75");
} else {
  // ვიწყებთ უმაღლესი შეფასებიდან
  if (score >= 91) {
    grade = "A";
  } else if (score >= 81) {
    grade = "B";
  } else if (score >= 71) {
    grade = "C";
  } else if (score >= 61) {
    grade = "D";
  } else if (score >= 51) {
    grade = "E";
  } else if (score >= 41) {
    grade = "FX";
  } else {
    grade = "F";
  }

  const result = score >= 51 ? "passed" : "not passed";

  console.log(`ქულა: ${score}, შეფასება: ${grade}, ${result}`);

  switch (grade) {
    case "A":
      console.log("ფრიადი! შესანიშნავი შედეგია.");
      break;
    case "B":
      console.log("ძალიან კარგი!");
      break;
    case "C":
      console.log("კარგი ნამუშევარია.");
      break;
    case "D":
      console.log("დამაკმაყოფილებელია.");
      break;
    case "E":
      console.log("საკმარისია, მაგრამ მეტი ივარჯიშე.");
      break;
    case "FX":
      console.log("ცოტა დაგაკლდა, სცადე ხელახლა.");
      break;
    default:
      console.log("საგანი თავიდან უნდა გაიარო.");
      break;
  }
}