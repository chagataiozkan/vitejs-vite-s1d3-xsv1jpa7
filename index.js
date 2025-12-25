function lottery(lotteryEntranceList) {
  let winnersList = [];
  let firstFiveWinners = [];
  firstFiveWinners = lotteryEntranceList.splice(0, 5);

  let winnerNumFifty = lotteryEntranceList.splice(44, 1)[0];
  let winnerNumForty = lotteryEntranceList.splice(34, 1)[0];
  let winnerNumThirty = lotteryEntranceList.splice(24, 1)[0];
  let winnerNumTwenty = lotteryEntranceList.splice(14, 1)[0];
  let winnerNumTen = lotteryEntranceList.splice(4, 1)[0];
  let tenthsWinners = [winnerNumTen, winnerNumTwenty, winnerNumThirty, winnerNumForty, winnerNumFifty,];

  let randomWinner = lotteryEntranceList.splice(
    Math.floor(Math.random() * lotteryEntranceList.length),1 )[0];

  winnersList = firstFiveWinners.concat(tenthsWinners);
  winnersList[10] = randomWinner;
  return winnersList;
}

module.exports = lottery;
