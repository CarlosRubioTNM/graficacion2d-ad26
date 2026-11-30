import * as THREE from 'three';
import FlipBook from '/src/runningSprite.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
document.body.appendChild( renderer.domElement );
camera.position.z = 5;

//Código para dibujar elementos
//Crear arreglo de vértices
const vertices = [
  new THREE.Vector2(0,0),
  new THREE.Vector2(2,0),
  new THREE.Vector2(2,2),
  new THREE.Vector2(1,3),
  new THREE.Vector2(0,2),
];

//Crear la figura
const polygon = new THREE.Shape();
polygon.moveTo(vertices[0].x, vertices[0].y);
for (let i = 1; i < vertices.length; i++) {
  polygon.lineTo(vertices[i].x, vertices[i].y);
}

//Generar la geometría
const geometryPolygon = new THREE.ShapeGeometry(polygon);

//Cargar la textura
const textureLoader = new THREE.TextureLoader();
const texturePolygon = textureLoader.load(
  "src/assets/wood.jpg",
  () => console.log('La textura cargó correctamente.'),
  undefined,
  err => console.log('Ocurrió un error:', err)
);
texturePolygon.colorSpace = THREE.SRGBColorSpace;
texturePolygon.wrapS = THREE.RepeatWrapping;
texturePolygon.wrapT = THREE.RepeatWrapping;

//Crear el material
const materialPolygon = new THREE.MeshBasicMaterial(
  {
    //color: 0xcf086a,
    map: texturePolygon,
    side: THREE.DoubleSide
  }
);  

//Crear malla del polígono
const mesh = new THREE.Mesh(geometryPolygon, materialPolygon);

//Añadir malla a la escena
scene.add(mesh);

//Crear pivote para rotación
const pivot = new THREE.Group();
scene.add(pivot);
pivot.position.set(2,2,0);
mesh.position.set(-1,-1,0);
pivot.add(mesh);

//Insertar sprite
const running = new FlipBook('src/assets/sprite.png',13,8,scene);
const arrayRunning = [13,14,15,16,17,18,19,20];
const arrayAttacking = [26,27,28,29,30,31,32,33,34,35];
running.loop(arrayAttacking,1);
const timer = new THREE.Timer();

let elapsedTime = 0;

//Declarar listeners para eventos de teclado
const keys = {};
let speed = 5;
window.addEventListener("keydown", event => {
  keys[event.code] = true;
});

window.addEventListener("keyup", event => {
  keys[event.code] = false;
});

//Objeto para colisionar
const geometryPlane = new THREE.PlaneGeometry(0.5,0.5,1,1);
const materialPlane = new THREE.MeshBasicMaterial({
  color: 0x00ff00,
  side: THREE.DoubleSide
});
let rectPlane = new THREE.Mesh(geometryPlane, materialPlane);
scene.add(rectPlane);
rectPlane.position.x = -2;
rectPlane.position.y = -2;

const boxSprite = new THREE.Box3();
const boxPlane = new THREE.Box3();
const spritePrev = new THREE.Vector3();

function animate( time ) {
  //mesh.rotateZ(0.01);
  pivot.rotation.z += 0.01;
  timer.update(time);
  const delta = timer.getDelta();
  elapsedTime = elapsedTime + delta;
  if (elapsedTime + delta >= 10) {
    elapsedTime = 0;
    running.loop(arrayRunning,1.5);
  }

  spritePrev.copy(running.sprite.position);
  
  if (keys['KeyW'] || keys['ArrowUp']) {
    running.sprite.position.y += speed*delta;
    camera.position.y += speed*delta;
  }
  if (keys['KeyS'] || keys['ArrowDown']) {
    running.sprite.position.y -= speed*delta;
    camera.position.y -= speed*delta;
  }
  if (keys['KeyD'] || keys['ArrowRight']) {
    running.sprite.position.x += speed*delta;
    camera.position.x += speed*delta;
  }
  if (keys['KeyA'] || keys['ArrowLeft']) {
    running.sprite.position.x -= speed*delta;
    camera.position.x -= speed*delta;
  }
  

  boxSprite.setFromObject(running.sprite);
  boxPlane.setFromObject(rectPlane);
  if (boxSprite.intersectsBox(boxPlane)) {
    rectPlane.removeFromParent();
    rectPlane.dispose();
    rectPlane = new THREE.Mesh(geometryPlane, materialPlane);
    scene.add(rectPlane);
    rectPlane.position.x = Math.floor(Math.random() *5);
    rectPlane.position.y = Math.floor(Math.random() * 5);

  }
  
  //mesh.scale.set(mesh.scale.x+0.001,mesh.scale.y+0.001,1);
  renderer.render( scene, camera );
  running.update(delta);
}

renderer.setAnimationLoop( animate );