/*
For this exercise, I tried to change the positions, rotation, colours and rotation of the elements 

I changed the colour and orientation of the black wave to create a spring, for the yellow wave, I changed the colour to blue such that it looks like a water wave 

As for the circle, I changed the colour and the orientation from the middle to top left to the top left such that it looks like a sun

For the square, I rotated it 45 drgress and placed the square shadow beside the pink square such that it looks like a pattern
Finally, for the blue rectangles. I swop the positions such that it looks like a long pole, supporting the squares. 

Overall, I was very surprised at the effectiveness of stochastic techiniques to create visual texture and interest and I would definitely use this method for graphic design projects and many other things in the future. 
*/

function setup() {
    createCanvas(512, 512);
    frameRate(20);
    noFill();
}

function draw() {
    background(227, 226, 247);

    // background
    stroke(100);
    var standardDeviation = 400;
    for (var i = 0; i < 5000; i++) {
        var backDist = randomGaussian(0, standardDeviation);
        var b = createVector(backDist, random(-height, height));
        point(b.x, b.y);
    }

    // circle
    stroke(255, 203, 0);
    translate(width / 15, height / 12);
    for (var i = 0; i < 5000; i++) {
        var cirDist = (max(random(0, 1), random(0, 1)) * width) / 5;
        var angle = random(0, PI * 25);
        var c = createVector(cos(angle), sin(angle));
        c.mult(cirDist);
        point(c.x, c.y);
    }

    // top line
    stroke(0, 157, 244);
    for (var i = 0; i < 500; i++) {
        var lineX = random(80, 350);
        var lineY = random(20 - 10, 20 + 10);
        point(lineX, lineY);
    }

    // bottom line
    for (var i = 0; i < 2000; i++) {
        var lineX = random (400, 0);
        var lineY = random(320 - 10, 320 + 10);
        point(lineX, lineY);
    }

    // left & right lines
    for (var i = 0; i < 1000; i++) {
        var leftLineX = random(200 - 10, 200 + 10);
        var leftLineY = max(random(10, 330), random(10, 330));
        point(leftLineX, leftLineY);

        var rightLineX = random(340 - 10, 340 + 10);
        var rightLineY = max(random(10, 330), random(10, 330));
        point(rightLineX, rightLineY);
    }

    // square
    stroke(230, 24, 163);
    for (var i = 0; i < 10000; i++) {
        var sqX = random(100, 300);
        var sqY = random(100, 300);
        push();
        rotate(-PI / 4);
        point(sqX, sqY);
        pop();
    }

    // square shadow
    stroke(112, 33, 87);
    for (var i = 0; i < 5000; i++) {
        var sqBX = min(random(20, 200), random(20, 200));
        var sqBY = max(random(20, 200), random(20, 200));
        push();
        rotate(-PI / 4);
        point(sqBX, sqBY);
        pop();
    }

    // wave black
    push();
    stroke(48, 26, 148);
    translate(0, height / 1.5 + 10);
    var amp = 100;
    for (var i = 0; i < 2000; i++) {
        var waveX = random(3, width);
        var waveY = cos((waveX / width) * PI * 20) * amp;
        waveY += random(-10, 10);
        point(waveX, waveY);
    }
    pop();

    // wave yellow
    push();
    stroke(14, 118, 209);
    translate(0, height / 1.45);
    var amp = 20;
    for (var i = 0; i < 5000; i++) {
        var waveX = random(0, width);
        var waveY = cos((waveX / width) * PI * 6) * amp;
        waveY += random(-15, 15);
        point(waveX, waveY);
    }
    pop();
}
