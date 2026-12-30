let deck = []
let playerHand = []
let dealerHand = []

const message = document.getElementById("message")

function makeDeck() {
  // TODO
}

function shuffle() {
  // TODO
}

function handTotal(hand) {
  // TODO
}

function deal() {
  message.textContent = "deal works"
}

function hit() {
  message.textContent = "hit works"
}

function stand() {
  message.textContent = "stand works"
}

document.getElementById("deal").onclick = deal
document.getElementById("hit").onclick = hit
document.getElementById("stand").onclick = stand
