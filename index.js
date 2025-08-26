let homeEl = document.getElementById("home")
let guestEl = document.getElementById("guest")
let homeCount = 0
let guestCount = 0

function home1Point() {
    homeCount++
    homeEl.innerText = homeCount
}

function home2Points() {
    homeCount = homeCount + 2
    homeEl.innerText = homeCount
}

function home3Points() {
    homeCount = homeCount + 3
    homeEl.innerText = homeCount
}




function guest1Point() {
    guestCount = guestCount + 1
    guestEl.innerText = guestCount
}

function guest2Points() {
    guestCount = guestCount + 2
    guestEl.innerText = guestCount
}

function guest3Points() {
    guestCount = guestCount + 3
    guestEl.innerText = guestCount
}

function newGame() {
    homeCount = 0
    guestCount = 0
    homeEl.innerText = homeCount
    guestEl.innerText = guestCount
}