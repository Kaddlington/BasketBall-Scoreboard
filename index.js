let homePoints = 0;
let awayPoints = 0;
let homeScore = document.getElementById("home-score-counter");
let awayScore = document.getElementById("away-score-counter");

const homeScorePlusOne = () => {
  homePoints += 1;
  homeScore.innerText = homePoints;
};

const homeScorePlusTwo = () => {
  homePoints += 2;
  homeScore.innerText = homePoints;
};

const homeScorePlusThree = () => {
  homePoints += 3;
  homeScore.innerText = homePoints;
};

const awayScorePlusOne = () => {
  awayPoints += 1;
  awayScore.innerText = awayPoints;
};

const awayScorePlusTwo = () => {
  awayPoints += 2;
  awayScore.innerText = awayPoints;
};

const awayScorePlusThree = () => {
  awayPoints += 3;
  awayScore.innerText = awayPoints;
};
