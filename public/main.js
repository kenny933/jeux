const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'game',
  backgroundColor: '#222',
  physics: {
    default: 'arcade',
    arcade: { debug: false }
  },
  scene: { create, update }
};

let player, cursors;

const game = new Phaser.Game(config);

function create() {
  // Création du carré bleu (x, y, largeur, hauteur)
  const graphics = this.add.graphics();
  const rect = new Phaser.Geom.Rectangle(0, 0, 50, 50);
  graphics.fillStyle(0x0000ff, 1);
  graphics.fillRectShape(rect);

  // Convertir le carré graphique en texture
  graphics.generateTexture('blueSquare', 50, 50);
  graphics.destroy();

  // Ajout du carré dans la scène
  player = this.physics.add.image(400, 300, 'blueSquare');
  player.setCollideWorldBounds(true);

  // Activation des flèches du clavier
  cursors = this.input.keyboard.createCursorKeys();
}

function update() {
  const speed = 200;
  player.setVelocity(0);

  if (cursors.left.isDown) player.setVelocityX(-speed);
  else if (cursors.right.isDown) player.setVelocityX(speed);

  if (cursors.up.isDown) player.setVelocityY(-speed);
  else if (cursors.down.isDown) player.setVelocityY(speed);
}
