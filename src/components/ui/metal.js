import { marks } from "./stackMarks";

// Coordinates are relative to a 640 x 530 product view.
export function drawPlatform(g, phase) {
  g.save();
  g.translate(0, 395);
  const metal = g.createLinearGradient(-252, 0, 252, 0);
  ["#aaa","#171717","#444","#111","#080808","#333","#111","#090909","#888"]
    .forEach((color, i) => metal.addColorStop(i / 8, color));
  function ellipse(y, w, h, fill) {
    g.beginPath();
    g.ellipse(0,y,w,h,0,0,Math.PI*2);
    g.fillStyle = fill;
    g.fill();
  }
  g.filter = "blur(9px)";
  ellipse(63, 281, 18, "#0006");
  ellipse(73, 193, 14, "#0004");
  g.filter = "none";
  for (const [y, color] of [[48, metal],[41,"white"],[37,metal]]) {
    g.shadowColor = "white";
    g.shadowBlur = color === "white" ? 10 : 0;
    ellipse(y,252,25,color);
    g.fillRect(-252,0,504,y);
  }
  const top = g.createLinearGradient(-252,0,252,0);
  ["#ddd","#666","#252525","#777","#ddd"].forEach((c,i)=>top.addColorStop(i/4,c));
  ellipse(0,252,26,top);
  g.strokeStyle = "#ffffff99";
  g.lineWidth = 1;
  g.stroke();
  // Rotate in the plane of the disc, keeping the floor shadow and light fixed.
  const angle = phase * Math.PI * 2;
  g.save();
  g.scale(1, 26 / 252);
  g.rotate(angle);
  g.lineCap = "round";
  for (const start of [0, Math.PI]) {
    g.beginPath();
    g.arc(0, 0, 232, start, start + .84);
    g.strokeStyle = "#ffffffad";
    g.lineWidth = 6;
    g.stroke();
  }
  g.restore();
  // The polished rim reflects the rotating accents only on its visible half.
  g.save();
  g.beginPath();
  g.ellipse(0, 0, 252, 26, 0, 0, Math.PI);
  g.ellipse(0, 37, 252, 25, 0, Math.PI, 0, true);
  g.clip();
  const x = 252 * Math.cos(angle);
  const glint = g.createLinearGradient(x - 32, 0, x + 32, 0);
  glint.addColorStop(0, "#fff0");
  glint.addColorStop(.5, "#fff7");
  glint.addColorStop(1, "#fff0");
  g.globalAlpha = Math.abs(Math.sin(angle));
  g.fillStyle = glint;
  g.fillRect(x - 32, 0, 64, 62);
  g.restore();
  g.scale(1,.13);
  const reflection = g.createRadialGradient(0,0,1,0,0,175);
  reflection.addColorStop(0,"white");
  reflection.addColorStop(.28,"#ddd9");
  reflection.addColorStop(1,"#1110");
  ellipse(0,175,175,reflection);
  g.restore();
}

function drawIcon(g, index) {
  g.strokeStyle = g.fillStyle = "white";
  g.lineWidth = 2.4;
  if (index === 3) {
    g.font = "bold 27px monospace";
    g.fillText("</>",0,0);
  } else if (index === 2) {
    for (const y of [-10, 2]) {
      g.beginPath();
      g.roundRect(-17, y, 34, 10, 3);
      g.stroke();
      g.fillRect(-12, y + 4, 4, 2);
    }
  } else if (index === 0) {
    g.stroke(new Path2D("M-11 11 C-24 11 -24 -6 -13 -6 C-11 -21 11 -20 12 -5 C24 -5 24 11 12 11 Z"));
  } else {
    const metal = g.createLinearGradient(-16,0,16,0);
    ["#ddd","#222","#888","#fff"].forEach((c,i)=>metal.addColorStop(i/3,c));
    g.fillStyle = metal;
    for (const y of [10,0,-10]) {
      g.fillRect(-16,y-5,32,10);
      g.beginPath();
      g.ellipse(0,y+5,16,5,0,0,Math.PI);
      g.fill();
      g.stroke();
    }
    g.beginPath();
    g.ellipse(0,-15,16,5,0,0,Math.PI*2);
    g.fill();
    g.stroke();
  }
}

function layer(g, index, t, y, pulse) {
  g.save();
  g.translate(0, y);
  const skew = 12*Math.sin(t);
  const plate = new Path2D();
  plate.moveTo(skew-9,-54);
  plate.quadraticCurveTo(skew,-57,skew+9,-54);
  plate.lineTo(145,-4);
  plate.quadraticCurveTo(154,0,145,4);
  plate.lineTo(10-skew,54);
  plate.quadraticCurveTo(-skew,58,-10-skew,54);
  plate.lineTo(-145,4);
  plate.quadraticCurveTo(-154,0,-145,-4);
  plate.closePath();
  const rim = g.createLinearGradient(-150,0,150,0);
  ["#999","#111","#555","#111","#111","#bbb","#171717","#111","#333","#111","#888"]
    .forEach((c,i)=>rim.addColorStop(i/10,c));
  g.fillStyle = rim;
  g.shadowColor = "#0008";
  g.shadowBlur = 14;
  g.shadowOffsetY = 9;
  for (let y=14; y>0; y-=2) {
    g.save();
    g.translate(0,y);
    g.fill(plate);
    g.restore();
    g.shadowBlur = g.shadowOffsetY = 0;
    g.shadowColor = "transparent";
  }
  const surface = g.createLinearGradient(-128,-42,126,36);
  ["#777","#282828","#161616","#303030","#191919"]
    .forEach((c,i)=>surface.addColorStop(i/4,c));
  g.fillStyle = surface;
  g.fill(plate);
  g.strokeStyle = "#fffd";
  g.lineWidth = 1.2;
  g.shadowColor = "white";
  g.shadowBlur = 12 * pulse;
  g.lineWidth += pulse * 2;
  g.stroke(plate);
  g.shadowBlur = 0;
  g.save();
  g.translate(-skew,55);
  g.scale(1,.28);
  const flare = g.createRadialGradient(0,0,0,0,0,78);
  flare.addColorStop(0,"white");
  flare.addColorStop(.2,"#fffc");
  flare.addColorStop(1,"#fff0");
  g.fillStyle = flare;
  g.fillRect(-78,-78,156,156);
  g.restore();
  g.translate(0, index===3 ? 0 : 7);
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = "bold 24px Arial";
  g.fillStyle = "white";
  g.fillText(["Cloud","Database","Backend","Frontend"][index],24,0);
  g.translate(index===0?-37:-60,0);
  drawIcon(g,index);
  g.restore();
}

const badges = [
  ["AWS", "Cloudflare"],
  ["MySQL", "MongoDB"],
  ["Express.js", "Spring Boot"],
  ["Angular", "React"],
];

function badge(g, name, x, y) {
  const mark = marks[name];
  g.save();
  g.translate(x, y);
  g.shadowColor = "#1112";
  g.shadowBlur = 10;
  g.shadowOffsetY = 4;
  g.fillStyle = "white";
  g.beginPath();
  g.roundRect(-72, -22, 144, 44, 22);
  g.fill();
  g.shadowColor = "transparent";
  g.font = "600 23px Arial";
  g.textBaseline = "middle";
  const width = Math.min(98, g.measureText(name).width);
  g.translate(-(width + 32) / 2, 0);
  g.fillStyle = "#111";
  g.fillText(name, 32, 1, width);
  const unit = 26 / mark.width;
  g.translate(0, -mark.height * unit / 2);
  g.scale(unit, unit);
  g.fillStyle = mark.color;
  g.fill(mark.path);
  g.restore();
}

function connect(g, side, y, phase) {
  const point = u => [side * (145 + 30*u), y - 16*u + 7*Math.sin(Math.PI*u)];
  g.save();
  g.beginPath();
  for (let i=0; i<=24; i++) g.lineTo(...point(i/24));
  g.lineWidth = 2.5;
  g.strokeStyle = g.fillStyle = "white";
  g.shadowColor = "#0004";
  g.shadowBlur = 5;
  g.stroke();
  g.shadowColor = "white";
  g.shadowBlur = 9;
  const u = phase % 1;
  const [x, py] = point(u);
  g.globalAlpha = Math.sin(Math.PI*u);
  g.beginPath();
  g.arc(x, py, 4.5, 0, 2*Math.PI);
  g.fill();
  g.restore();
}

export function drawStack(g, phase) {
  const t = phase * 2 * Math.PI;
  for (let i=0; i<4; i++) {
    const y = 316 - i*83 + 5*Math.sin(3*t - i*.7);
    const pulse = Math.pow((1 + Math.cos(t - (3-i)*Math.PI/2))/2, 12);
    const travel = phase*6 + i*.25;
    for (const side of [-1,1]) {
      connect(g, side, y, travel);
      badge(g, badges[i][side < 0 ? 0 : 1], side*244, y-16);
    }
    layer(g, i, t, y, pulse);
  }
}
