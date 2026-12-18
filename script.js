const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(0, 0, 8);

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

document.getElementById("scene").appendChild(
    renderer.domElement
);

// Rose group
const rose = new THREE.Group();
scene.add(rose);

// Particle rose
const positions = [];
const colors = [];

const particleCount = 22000;

for (let i = 0; i < particleCount; i++) {

    const angle = Math.random() * Math.PI * 2;

    const radius = Math.sqrt(Math.random());

    const edge =
        1.5 + 0.65 * Math.cos(5 * angle);

    const r = radius * edge;

    const x = r * Math.cos(angle);
    const z = r * Math.sin(angle);

    const y =
        0.35 +
        0.65 * (1 - radius * radius) +
        Math.random() * 0.12;

    positions.push(x, y, z);

    colors.push(
        1,
        0.25 + Math.random() * 0.35,
        0.45 + Math.random() * 0.3
    );
}

const geometry = new THREE.BufferGeometry();

geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
);

geometry.setAttribute(
    "color",
    new THREE.Float32BufferAttribute(colors, 3)
);

const material = new THREE.PointsMaterial({
    size: 0.018,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending
});

const flower = new THREE.Points(
    geometry,
    material
);

rose.add(flower);

// Stem
const stemGeometry = new THREE.CylinderGeometry(
    0.035, 0.05, 3, 12
);

const stemMaterial = new THREE.MeshBasicMaterial({
    color: 0x16a34a
});

const stem = new THREE.Mesh(
    stemGeometry,
    stemMaterial
);

stem.position.y = -1.65;
rose.add(stem);

// Leaves
function createLeaf(x, y, rotation) {

    const leafGeometry = new THREE.SphereGeometry(
        0.5, 16, 12
    );

    const leafMaterial = new THREE.MeshBasicMaterial({
        color: 0x168b45,
        wireframe: true
    });

    const leaf = new THREE.Mesh(
        leafGeometry,
        leafMaterial
    );

    leaf.scale.set(0.75, 0.2, 0.3);
    leaf.position.set(x, y, 0);
    leaf.rotation.z = rotation;

    rose.add(leaf);
}

createLeaf(-0.5, -1.1, 0.5);
createLeaf(0.5, -1.8, -0.5);

// Floating love messages
const messages = [
    "I Love You",
    "আমি তোমাকে ভালোবাসি",
    "Te Amo",
    "Je t'aime",
    "Ich liebe dich",
    "Ti Amo",
    "愛してる",
    "사랑해",
    "Eu te amo",
    "Я тебя люблю",
    "Nakupenda",
    "Seni seviyorum",
    "Mahal Kita",
    "Aishiteru",
    "Ya tebya lyublyu",
    "Main tumse pyar karta hoon"
];

const textSprites = [];

function createText(text) {

    const canvas = document.createElement("canvas");

    canvas.width = 512;
    canvas.height = 128;

    const ctx = canvas.getContext("2d");

    ctx.font = "bold 38px Arial";
    ctx.textAlign = "center";
    ctx.fillStyle = "#ff78b7";
    ctx.shadowColor = "#ff0080";
    ctx.shadowBlur = 15;

    ctx.fillText(text, 256, 75);

    const texture = new THREE.CanvasTexture(canvas);

    const spriteMaterial = new THREE.SpriteMaterial({
        map: texture,
        transparent: true
    });

    const sprite = new THREE.Sprite(spriteMaterial);

    sprite.scale.set(1.8, 0.45, 1);

    sprite.position.set(
        (Math.random() - 0.5) * 7,
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 3
    );

    scene.add(sprite);

    textSprites.push(sprite);
}

// Create floating text
for (let i = 0; i < 60; i++) {

    const text = messages[
        Math.floor(Math.random() * messages.length)
    ];

    createText(text);
}

// Language counter
let currentCount = 0;
const totalLanguages = messages.length;

const counter = document.getElementById("count");

const counterTimer = setInterval(() => {

    currentCount++;

    counter.innerText = currentCount;

    if (currentCount >= totalLanguages) {
        clearInterval(counterTimer);
    }

}, 100);

// Animation
let scale = 0.01;

function animate() {

    requestAnimationFrame(animate);

    // Blooming effect
    if (scale < 1) {
        scale += 0.008;
    }

    rose.scale.set(scale, scale, scale);

    // Rose rotation
    rose.rotation.y += 0.003;

    // Floating messages
    textSprites.forEach((sprite, i) => {

        sprite.position.y +=
            Math.sin(Date.now() * 0.001 + i) * 0.001;

        sprite.material.opacity =
            0.5 + Math.sin(Date.now() * 0.002 + i) * 0.3;

    });

    renderer.render(scene, camera);
}

animate();

// Responsive screen
window.addEventListener("resize", () => {

    camera.aspect =
        window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

});