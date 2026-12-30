const suits = ["Spades", "Hearts", "Diamonds", "Clubs"]
const values = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"]

let deck = []
let playerHand = []
let dealerHand = []
let playing = false

const message = document.getElementById("message")

function makeDeck() {
  deck = []
  for (let i = 0; i < values.length; i++) {
    for (let x = 0; x < suits.length; x++) {
      let weight = parseInt(values[i])
      if (values[i] == "J" || values[i] == "Q" || values[i] == "K") {
        weight = 10
      }
      if (values[i] == "A") {
        weight = 11
      }
      const card = { value: values[i], suit: suits[x], weight: weight }
      deck.push(card)
    }
  }
}

function shuffle() {
  for (let i = 0; i < 1000; i++) {
    const location1 = Math.floor(Math.random() * deck.length)
    const location2 = Math.floor(Math.random() * deck.length)
    const tmp = deck[location1]

    deck[location1] = deck[location2]
    deck[location2] = tmp
  }
}

function handTotal(hand) {
  let total = 0
  let aces = 0

  for (let i = 0; i < hand.length; i++) {
    total += hand[i].weight
    if (hand[i].value == "A") {
      aces++
    }
  }

  while (total > 21 && aces > 0) {
    total -= 10
    aces--
  }

  return total
}

function showHand(id, hand) {
  let text = ""
  for (let i = 0; i < hand.length; i++) {
    text += hand[i].value + " " + hand[i].suit + ", "
  }
  document.getElementById(id).textContent = text + "total: " + handTotal(hand)
}

function deal() {
  makeDeck()
  shuffle()
  playerHand = [deck.pop(), deck.pop()]
  dealerHand = [deck.pop()]
  playing = true

  showHand("player", playerHand)
  showHand("dealer", dealerHand)
  message.textContent = "Hit or stand?"
}

function hit() {
  if (!playing) return

  playerHand.push(deck.pop())
  showHand("player", playerHand)

  if (handTotal(playerHand) > 21) {
    message.textContent = "Bust, you lose"
    playing = false
  }
}

function stand() {
  if (!playing) return

  while (handTotal(dealerHand) < 17) {
    dealerHand.push(deck.pop())
  }
  showHand("dealer", dealerHand)
  playing = false

  const player = handTotal(playerHand)
  const dealer = handTotal(dealerHand)

  if (dealer > 21 || player > dealer) {
    message.textContent = "You win"
  } else if (player < dealer) {
    message.textContent = "Dealer wins"
  } else {
    message.textContent = "Draw"
  }
}

document.getElementById("deal").onclick = deal
document.getElementById("hit").onclick = hit
document.getElementById("stand").onclick = stand