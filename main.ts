function right () {
    ContinuousServo.spin_one_way_with_speed(AnalogPin.P0, 100)
    ContinuousServo.spin_one_way_with_speed(AnalogPin.P1, 100)
}
function left () {
    ContinuousServo.spin_other_way_with_speed(AnalogPin.P0, 100)
    ContinuousServo.spin_other_way_with_speed(AnalogPin.P1, 100)
}
bluetooth.onBluetoothConnected(function () {
    basic.showString("VDDS")
})
function stop () {
    ContinuousServo.turn_off_motor(DigitalPin.P0)
    ContinuousServo.turn_off_motor(DigitalPin.P1)
}
bluetooth.onUartDataReceived(serial.delimiters(Delimiters.Fullstop), function () {
    robo = bluetooth.uartReadUntil(serial.delimiters(Delimiters.Fullstop))
    basic.showString("robo")
})
function backward () {
    ContinuousServo.spin_other_way_with_speed(AnalogPin.P0, 100)
    ContinuousServo.spin_one_way_with_speed(AnalogPin.P1, 100)
}
function forward () {
    ContinuousServo.spin_one_way_with_speed(AnalogPin.P0, 100)
    ContinuousServo.spin_other_way_with_speed(AnalogPin.P1, 100)
}
let robo = ""
bluetooth.startUartService()
basic.forever(function () {
    if (robo == "b") {
        forward()
    } else if (robo == "f") {
        backward()
    } else if (robo == "r") {
        right()
    } else if (robo == "l") {
        left()
    } else {
        stop()
    }
})
