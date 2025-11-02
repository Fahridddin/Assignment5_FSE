Assignment 5 – Refactored Code Smells (Simplified)

1. Primitive obsession with the space sentinel
• Original issue: In several parts of src/Game.ts (lines 2, 7, 18, 66, 87), the code used the string ' ' (a space) to represent an empty spot on the board.
• Fix: Created PlayerSymbol and TileSymbol types, added a NO_WINNER_SYMBOL constant, and changed the board to use null for empty tiles.
• Why it’s better: Removes the “magic” space character, makes the code safer and clearer, and explicitly shows when a tile is empty.

2. Long method with repeated winner checks
• Original issue: Between lines 27–63 in Game.ts, the code repeated almost the same logic three times to check for a winner.
• Fix: Moved the win-checking logic into a new Board.winner() method that builds all possible winning lines (rows, columns, diagonals) and checks them once.
• Why it’s better: No more duplicated code, easier to update later, and cleaner to read.

3. Complicated conditionals hidden by comments
• Original issue: In lines 6–24 of Game.ts, the logic had deep if statements with comments trying to explain what was happening.
• Fix: Replaced the nested conditionals with clear helper methods — validateFirstMove and ensureNextPlayer. Removed the comments since the method names explain the logic.
• Why it’s better: The code is now self-explanatory and easier to maintain.

4. Data class and message chain through Tile
• Original issue: In lines 70–102, the Tile interface and methods like TileAt and AddTileAt made the Game class dig through data objects to change the board.
• Fix: Removed the Tile interface and replaced it with a Board class that stores tiles in a 2D array and exposes one simple method: place.
• Why it’s better: Game doesn’t directly handle tile data anymore, which reduces coupling and keeps all board logic inside Board.

5. Dead code in AddTileAt
• Original issue: Line 99 created a tile object that was never actually used.
• Fix: Removed the unused code as part of the new Board implementation.
• Why it’s better: Avoids confusion and unnecessary work — the code path is now clean and focused.