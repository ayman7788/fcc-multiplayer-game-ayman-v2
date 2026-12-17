class Collectible {
  constructor({ x = 10, y = 10, value = 1, id }) {
    this.x = x;
    this.y = y;
    this.value = value;
    this.id = id;
  }
}

export default Collectible;