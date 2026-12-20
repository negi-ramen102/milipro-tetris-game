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
