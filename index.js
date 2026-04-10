const BACKGROUND = "#101010"
const FOREGROUND = "#50ff50"

console.log(game)
game.width = 800
game.height = 800
const ctx = game.getContext("2d")
console.log(ctx)

// Clear the screen
function clear() {
    ctx.fillStyle = BACKGROUND
    ctx.fillRect(0, 0, game.width, game.height)
}

// Render a point
function point({ x, y }) {
    const s = 20
    ctx.fillStyle = FOREGROUND
    ctx.fillRect(x - s/2, y - s/2, s, s)
}

// Render a line
function line(p1, p2) {
    ctx.lineWidth = 3
    ctx.strokeStyle = FOREGROUND
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
}

// Project a point to the screen
function screen({ x, y }) {
    // -1..1 => 0..2 => 0..1 => 0..w/h
    return {
        x: (x + 1) / 2 * game.width,
        y: (1 - (y + 1) / 2) * game.height,
    }
}

// Project a point to the display
function display({ x, y, z }) {
    return {
        x: x / z,
        y: y / z,
    }
}

const FPS = 60

function rotateXZ({x, y, z}, angle) {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    return {
        x: x * c - z * s,
        y,
        z: x * s + z * c,
    }
}

function rotateXY({x,y,z}, angle){
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    return {
        x: x * c - y * s,
        y: x * s + y * c,
        z,
    }
}

function translateZ({ x, y, z }, dz) {
    return { x, y, z: z + dz }
}

// Vertices
const vs = [
    { x:  0.25, y:  0.25, z: 0.25 },
    { x: -0.25, y:  0.25, z: 0.25 },
    { x: -0.25, y: -0.25, z: 0.25 },
    { x:  0.25, y: -0.25, z: 0.25 },

    { x:  0.25, y:  0.25, z: -0.25 },
    { x: -0.25, y:  0.25, z: -0.25 },
    { x: -0.25, y: -0.25, z: -0.25 },
    { x:  0.25, y: -0.25, z: -0.25 },
]

// Faces, array of indices
const fs = [
    [0, 1, 2, 3],
    [4, 5, 6, 7],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7]
]

let dz = 2 // z offset
let angle = 0

// Render a frame
function frame() {
    const dt = 1 / FPS; // Delta time
    // dz += dt;
    angle +=  Math.PI * dt

    clear()
    
    for (const f of fs) {
        for (let i = 0; i < f.length; i++) {
            const v1 = vs[f[i]]
            const v2 = vs[f[(i + 1) % f.length]]
            line(
                // screen(display(translateZ(rotateXY(v1, -angle), dz))),
                // screen(display(translateZ(rotateXY(v2, -angle), dz))),
                // screen(display(translateZ(rotateXZ(v1, angle), dz))),
                // screen(display(translateZ(rotateXZ(v2, angle), dz))),

                screen(display(translateZ(rotateXY(rotateXZ(v1, angle), Math.PI), dz))),
                screen(display(translateZ(rotateXY(rotateXZ(v2, angle), Math.PI), dz))),
            )
        }
    }
    setTimeout(frame, 1000 / FPS)
}

setTimeout(frame, 1000 / FPS)
