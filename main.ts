let motorSpeed = 50
basic.forever(function () {
    basic.showLeds(`
        . . # . .
        . . # . .
        # . # . #
        . # # # .
        . . # . .
        `)
    motion.driveStraight(motorSpeed)
    basic.pause(2000)
    basic.showLeds(`
        . . # . .
        . . . # .
        # # # # #
        . . . # .
        . . # . .
        `)
    motion.turnLeft(motorSpeed)
    basic.pause(2000)
    basic.showLeds(`
        . . # . .
        . # . . .
        # # # # #
        . # . . .
        . . # . .
        `)
    motion.turnRight(motorSpeed)
    basic.pause(2000)
    basic.showLeds(`
        # . . . .
        . # . # .
        . . # . .
        . # . # .
        # . . . #
        `)
    motion.stop()
    basic.pause(2000)
})
