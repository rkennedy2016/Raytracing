controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (Overhead == 0) {
        Render.setViewMode(ViewMode.tilemapView)
        Overhead = 1
    } else {
        Render.setViewMode(ViewMode.raycastingView)
        Overhead = 0
    }
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.greenSwitchUp, function (sprite, location) {
    tiles.setTileAt(tiles.getTileLocation(15, 1), assets.tile`myTile0`)
    info.setScore(info.countdown())
    music.play(music.melodyPlayable(music.bigCrash), music.PlaybackMode.UntilDone)
    pause(5000)
    music.play(music.createSoundEffect(WaveShape.Noise, 5000, 1, 255, 0, 3524, SoundExpressionEffect.Tremolo, InterpolationCurve.Logarithmic), music.PlaybackMode.UntilDone)
    game.gameOver(true)
})
let Overhead = 0
Overhead = 0
let mySprite = Render.getRenderSpriteVariable()
Render.setViewMode(ViewMode.raycastingView)
Render.setViewAngleInDegree(90)
Render.moveWithController(2, 3, 0)
tiles.setCurrentTilemap(tilemap`level1`)
tiles.placeOnRandomTile(mySprite, assets.tile`stairNorth`)
info.startCountdown(999)
game.setGameOverScoringType(game.ScoringType.HighScore)
