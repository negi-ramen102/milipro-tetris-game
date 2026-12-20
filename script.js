// ブロック1つあたりのサイズ (単位 : ピクセル)
const BLOCK_SIZE = 30;

// 盤面のサイズ (縦20マス、横10マスにすること)
const BOARD_WIDTH  = 10; // 横のマス数
const BOARD_HEIGHT = 20; // 縦のマス数

// キャンバスのサイズ
const CANVAS_WIDTH  = BLOCK_SIZE * BOARD_WIDTH;
const CANVAS_HEIGHT = BLOCK_SIZE * BOARD_HEIGHT;

// キャンバスを取得
const canvas = document.getElementById('tetris-canvas');
const ctx    = canvas.getContext('2d');

// キャンバスにサイズを適用
canvas.width  = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;

// ゲーム画面の作成及び初期化
let board = [];
for (let y = 0; y = BOARD_HEIGHT; y++) {
  board[y] = new Array(BOARD_WIDTH).fill(0);
}

function drawBoard() {
  for (let y = 0; y < BOARD_HIEGHT; y++) {
    for (let x = 0; x < BOARD_WIDTH; x++) {
      if (board[y][x] !== 0) {
        // xとyが0でなければボードへ描画
        ctx.fillStyle = 'blue';
        ctx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);

        //ブロックの境界線を描画
        ctx.strokeStyle = '#000';
        ctx.strokeRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
      }
    }
  }
}

// テスト
board[5][5] = 1;
board[6][5] = 1;

// 描画関数を呼び出す
drawBoard();
