class Player {
  constructor({ x = 10, y = 10, score = 0, id }) {
    this.x = x;
    this.y = y;
    this.score = score;
    this.id = id;
    this.width = 20;
    this.height = 20;
  }

  movePlayer(dir, speed) {
    if (dir === 'up') this.y -= speed;
    if (dir === 'down') this.y += speed;
    if (dir === 'left') this.x -= speed;
    if (dir === 'right') this.x += speed;
  }

  collision(item) {
    const itemWidth = item.width || 15;
    const itemHeight = item.height || 15;

    return (
      this.x < item.x + itemWidth &&
      this.x + this.width > item.x &&
      this.y < item.y + itemHeight &&
      this.y + this.height > item.y
    );
  }

  calculateRank(arr) {
    const sorted = [...arr].sort((a, b) => b.score - a.score);
    const currentRanking = sorted.findIndex((player) => player.id === this.id) + 1;
    return `Rank: ${currentRanking}/${arr.length}`;
  }
}

export default Player;