const BOARD_SIZE = 3;
const NO_WINNER_SYMBOL = ' ';

type PlayerSymbol = 'X' | 'O';
type TileSymbol = PlayerSymbol | null;

export class Game {
    private lastPlayer: PlayerSymbol | null = null;
    private readonly board = new Board();

    public Play(symbol: PlayerSymbol, row: number, column: number): void {
        this.validateFirstMove(symbol);
        this.ensureNextPlayer(symbol);
        this.board.place(symbol, row, column);
        this.lastPlayer = symbol;
    }

    public Winner(): string {
        const winner = this.board.winner();
        return winner ? winner : NO_WINNER_SYMBOL;
    }

    private validateFirstMove(symbol: PlayerSymbol): void {
        if (this.lastPlayer === null && symbol === 'O') {
            throw new Error("Invalid first player");
        }
    }

    private ensureNextPlayer(symbol: PlayerSymbol): void {
        if (this.lastPlayer === symbol) {
            throw new Error("Invalid next player");
        }
    }
}

class Board {
    private readonly tiles: TileSymbol[][];

    constructor() {
        this.tiles = Array.from(
            { length: BOARD_SIZE },
            () => Array<TileSymbol>(BOARD_SIZE).fill(null)
        );
    }

    public place(symbol: PlayerSymbol, row: number, column: number): void {
        this.ensureWithinBounds(row, column);

        if (this.tiles[row][column]) {
            throw new Error("Invalid position");
        }

        this.tiles[row][column] = symbol;
    }

    public winner(): PlayerSymbol | null {
        for (const line of this.winningLines()) {
            const [first, ...rest] = line;
            if (first && rest.every((cell) => cell === first)) {
                return first;
            }
        }

        return null;
    }

    private winningLines(): TileSymbol[][] {
        const lines: TileSymbol[][] = [];

        for (let row = 0; row < BOARD_SIZE; row++) {
            lines.push(this.tiles[row]);
        }

        for (let column = 0; column < BOARD_SIZE; column++) {
            lines.push(this.tiles.map((row) => row[column]));
        }

        lines.push(this.tiles.map((row, index) => row[index]));
        lines.push(this.tiles.map((row, index) => row[BOARD_SIZE - index - 1]));

        return lines;
    }

    private ensureWithinBounds(row: number, column: number): void {
        if (row < 0 || row >= BOARD_SIZE || column < 0 || column >= BOARD_SIZE) {
            throw new Error("Position out of bounds");
        }
    }
}
