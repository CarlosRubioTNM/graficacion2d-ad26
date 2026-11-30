import * as THREE from 'three';

export default class FlipBook {
  tilesHorizontal = 0;
  tilesVertical = 0;
  map;
  sprite;
  currentTile = 0;

  constructor(spriteTexture, tilesHorizontal, tilesVertical, scene) {
    this.tilesHorizontal = tilesHorizontal;
    this.tilesVertical = tilesVertical;
    this.currentTile = 0;
    this.playSpriteIndices = [];
    this.runningTileArrayIndex = 0;
    this.MaxDisplayTime = 0;
    this.elapsedTime = 0;

    const offsetX = (this.currentTile % this.tilesHorizontal) / this.tilesHorizontal;
    const offsetY = (this.tilesVertical - Math.floor(this.currentTile / this.tilesHorizontal) - 1) / this.tilesVertical;
    this.map = new THREE.TextureLoader().load(spriteTexture);
    this.map.offset.x = offsetX;
    this.map.offset.y = offsetY;
    this.map.colorSpace = THREE.SRGBColorSpace;
    this.map.magFilter = THREE.NearestFilter;
    this.map.repeat.set(1/this.tilesHorizontal,1/this.tilesVertical);
    const sprMat = new THREE.SpriteMaterial({map: this.map});
    this.sprite = new THREE.Sprite(sprMat);
    this.sprite.position.y = 0.5;
    scene.add(this.sprite);
    this.update(0);
  }

  loop(playSpriteIndices, totalDuration) {
    this.playSpriteIndices = playSpriteIndices;
    this.runningTileArrayIndex = 0;
    this.currentTile = playSpriteIndices[this.runningTileArrayIndex];
    this.MaxDisplayTime = totalDuration / this.playSpriteIndices.length;
  }

  update(delta) {
    this.elapsedTime += delta;
    if (this.MaxDisplayTime > 0 && this.elapsedTime >= this.MaxDisplayTime) {
      this.elapsedTime = 0;
      this.runningTileArrayIndex = (this.runningTileArrayIndex + 1) % this.playSpriteIndices.length;
      this.currentTile = this.playSpriteIndices[this.runningTileArrayIndex];
    
      const offsetX = (this.currentTile % this.tilesHorizontal) / this.tilesHorizontal;
      const offsetY = (this.tilesVertical - Math.floor(this.currentTile / this.tilesHorizontal) - 1) / this.tilesVertical;
      this.map.offset.x = offsetX;
      this.map.offset.y = offsetY;
    }
  }
}