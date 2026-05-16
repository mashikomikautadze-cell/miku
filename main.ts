radio.onReceivedNumber(function (receivedNumber) {
    radio.sendNumber(2)
})
basic.forever(function () {
    radio.setGroup(2)
    basic.showNumber(0)
})
