function OpeningCeremony(nextEvent) {
  console.log(
    "The Ceremony we've been waiting for is about to begin. Say, सियावर रामचंद्रा की जय!"
  );
  let scores = { red: 0, blue: 0, green: 0, yellow: 0 };
  setTimeout(() => {
    console.log("Opening Ceremony done. Starting Race...");
    nextEvent(scores, LongJump); // Call Race100M and pass LongJump as next callback
  }, 3000);
}
function Race100M(scores, nextEvent) {
  console.log("100M Race is on...");
  setTimeout(() => {
    let times = {
      red: Math.floor(Math.random() * 7) + 11,
      blue: Math.floor(Math.random() * 7) + 11,
      green: Math.floor(Math.random() * 7) + 11,
      yellow: Math.floor(Math.random() * 7) + 11,
    };

    let sorted = Object.entries(times).sort((a, b) => a[1] - b[1]);
    scores[sorted[0][0]] += 11;
    scores[sorted[1][0]] += 108;

    console.log("Race finished. Updated scores:", scores);
    nextEvent(scores, HighJump); // Call LongJump and pass HighJump as next callback
  }, 2000);
}

function LongJump(scores, nextEvent) {
  console.log("Long Jump begins yahoo...");
  setTimeout(() => {
    let colors = Object.keys(scores);
    let winner = colors[Math.floor(Math.random() * colors.length)];
    scores[winner] += 251;
    console.log(`${winner} wins Long Jump! Updated scores:`, scores);
    nextEvent(scores, AwardCeremony); // Call HighJump and pass AwardCeremony as next callback
  }, 1000);
}

function HighJump(scores, nextEvent) {
  console.log("High Jump begins...");
  let userInput = prompt("Which color had the highest jump?").trim();
  if (scores[userInput]) {
    scores[userInput] += 101;
    console.log(`${userInput} gets 101 points for High Jump!`);
  } else {
    console.log("Event was cancelled due to invalid input.");
  }
  nextEvent(scores); // Call AwardCeremony
}

function AwardCeremony(scores) {
  console.log("Award Ceremony begins...");
  let sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  console.log(`First Place: ${sorted[0][0]} (${sorted[0][1]} pts)`);
  console.log(`Second Place: ${sorted[1][0]} (${sorted[1][1]} pts)`);
  console.log(`Third Place: ${sorted[2][0]} (${sorted[2][1]} pts)`);
}

OpeningCeremony(Race100M);
