import { _decorator, Color, Component, EventMouse, EventTouch, Graphics, Label, Node, Sprite, SpriteFrame, UITransform, Vec3 } from 'cc';
import { DIFFICULTY_CONFIG, MineStyle } from './MineGameConfig';
import { DigitalCounter } from './DigitalCounter';
import { MineBoard } from './MineBoard';
import { MineHintSystem } from './MineHintSystem';
import { MineFaceState, MineSweeperVisualAssets } from './MineSweeperVisualAssets';
import {
    GameState,
    HintKind,
    HintResult,
    HintType,
    MineDifficulty,
    MineGameConfig,
    OpenResult,
} from './MineGameTypes';
const { ccclass, property } = _decorator;

interface PanelView {
    readonly node: Node;
    readonly transform: UITransform;
    readonly graphics: Graphics;
}

interface ButtonView extends PanelView {
    setText(text: string): void;
    setActive(active: boolean): void;
}

interface ButtonBinding {
    readonly node: Node;
    readonly onDown: (event: EventMouse) => void;
    readonly onUp: (event: EventMouse) => void;
    readonly onLeave: () => void;
    readonly onTouchStart: (event: EventTouch) => void;
    readonly onTouchEnd: (event: EventTouch) => void;
    readonly onTouchCancel: (event: EventTouch) => void;
}

/** Top-level controller: creates the UI, coordinates input, timer, board and hints. */
@ccclass('MineSweeperGame')
export class MineSweeperGame extends Component {
    @property({ tooltip: 'Logs mine placement and visible hint constraints. Never used by normal gameplay.' })
    public debugMode = false;

    @property({ tooltip: 'Development-only visualisation of mines before a game ends. Requires Debug Mode.' })
    public showMinesInDebug = false;

    private gameRoot: Node | null = null;
    private board: MineBoard | null = null;
    private boardFrame: PanelView | null = null;
    private mineCounter: DigitalCounter | null = null;
    private timerCounter: DigitalCounter | null = null;
    private faceButton: ButtonView | null = null;
    private faceSprite: Sprite | null = null;
    private hintTitle: Label | null = null;
    private hintDescription: Label | null = null;
    private difficultyButtons = new Map<MineDifficulty, ButtonView>();
    private buttonBindings: ButtonBinding[] = [];
    private hintSystem = new MineHintSystem();
    private currentConfig: MineGameConfig = DIFFICULTY_CONFIG[MineDifficulty.Beginner];
    private gameState = GameState.Ready;
    private elapsedSeconds = 0;
    private timerRunning = false;
    private mobileWindowHeight = MineStyle.mobileDesignHeight - MineStyle.mobileWindowInset * 2;
    private canvasNode: Node | null = null;
    private contextMenuTarget: HTMLCanvasElement | null = null;
    private readonly preventContextMenu = (event: Event): void => event.preventDefault();

    /** Called by LoadingScene before this dynamically-created component becomes active. */
    public setVisualFrames(frames: readonly SpriteFrame[]): void {
        MineSweeperVisualAssets.shared.install(frames);
    }

    protected onLoad(): void {
        this.hintSystem.setDebugMode(this.debugMode);
        this.installWebContextMenuProtection();
        this.canvasNode = this.node.parent;
        this.canvasNode?.on(Node.EventType.SIZE_CHANGED, this.onCanvasSizeChanged, this);
    }

    protected start(): void {
        if (!MineSweeperVisualAssets.shared.isReady()) {
            console.error('[MineSweeper] LoadingScene did not provide the required visual assets.');
            return;
        }
        this.createInterface();
        this.startNewGame(MineDifficulty.Beginner);
    }

    protected onDestroy(): void {
        this.stopTimer();
        if (this.contextMenuTarget !== null) {
            this.contextMenuTarget.removeEventListener('contextmenu', this.preventContextMenu);
            this.contextMenuTarget = null;
        }
        for (const binding of this.buttonBindings) {
            binding.node.off(Node.EventType.MOUSE_DOWN, binding.onDown);
            binding.node.off(Node.EventType.MOUSE_UP, binding.onUp);
            binding.node.off(Node.EventType.MOUSE_LEAVE, binding.onLeave);
            binding.node.off(Node.EventType.TOUCH_START, binding.onTouchStart);
            binding.node.off(Node.EventType.TOUCH_END, binding.onTouchEnd);
            binding.node.off(Node.EventType.TOUCH_CANCEL, binding.onTouchCancel);
        }
        this.buttonBindings = [];
        this.canvasNode?.off(Node.EventType.SIZE_CHANGED, this.onCanvasSizeChanged, this);
        this.canvasNode = null;
        if (this.board !== null) {
            this.board.onCellLeftClick = null;
            this.board.onCellRightClick = null;
            this.board.onCellDoubleClick = null;
            this.board.onCellPressChanged = null;
        }
    }

    public startNewGame(difficulty: MineDifficulty): void {
        const board = this.requireBoard();
        this.currentConfig = DIFFICULTY_CONFIG[difficulty];
        this.gameState = GameState.Ready;
        this.elapsedSeconds = 0;
        this.stopTimer();
        board.createNewBoard(this.currentConfig);
        board.setInputEnabled(true);
        board.setDebugMinesVisible(this.debugMode && this.showMinesInDebug);
        this.updateBoardFrame();
        this.updateCounters();
        this.setFace('normal');
        this.setHintText('Hint system ready', 'Open any square. Your first click and all eight neighbouring squares are guaranteed safe.');
        for (const [buttonDifficulty, button] of this.difficultyButtons) {
            button.setActive(buttonDifficulty === difficulty);
        }
        if (this.debugMode) {
            console.log(`[MineSweeper] Started ${this.currentConfig.title}.`);
        }
    }

    private createInterface(): void {
        const width = MineStyle.mobileDesignWidth;
        const height = MineStyle.mobileDesignHeight;
        const inset = MineStyle.mobileWindowInset;
        const windowWidth = width - inset * 2;
        const windowHeight = height - inset * 2;
        const windowTop = windowHeight * 0.5;
        this.mobileWindowHeight = windowHeight;

        this.gameRoot = new Node('GameRoot');
        this.gameRoot.parent = this.node;
        this.gameRoot.addComponent(UITransform).setContentSize(width, height);
        this.createPanel(this.gameRoot, 'Background', width, height, new Vec3(), MineStyle.canvasBackground, false);

        const windowPanel = this.createPanel(this.gameRoot, 'MinesweeperWindow', windowWidth, windowHeight, new Vec3(), MineStyle.windowBackground, true);
        this.createLabel(windowPanel.node, 'WINDOWS MINESWEEPER', 22, MineStyle.textDark, windowWidth - 40, 32, new Vec3(0, windowTop - 30, 0), true);

        const topPanelWidth = windowWidth - 24;
        const topPanel = this.createPanel(
            windowPanel.node,
            'TopPanel',
            topPanelWidth,
            MineStyle.mobileTopPanelHeight,
            new Vec3(0, windowTop - 91, 0),
            MineStyle.panelLight,
            true,
        );
        this.mineCounter = this.createCounter(topPanel.node, 'MineCounter', new Vec3(-topPanelWidth * 0.5 + 70, 0, 0));
        this.faceButton = this.createButton(topPanel.node, 'FaceButton', '', 74, 56, new Vec3(0, 0, 0), (): void => {
            this.startNewGame(this.currentConfig.difficulty);
        });
        this.createFaceSprite(this.faceButton.node);
        this.timerCounter = this.createCounter(topPanel.node, 'TimerCounter', new Vec3(topPanelWidth * 0.5 - 70, 0, 0));

        const difficultyBarWidth = windowWidth - 32;
        const difficultyBar = new Node('DifficultyBar');
        difficultyBar.parent = windowPanel.node;
        difficultyBar.addComponent(UITransform).setContentSize(difficultyBarWidth, MineStyle.mobileButtonHeight);
        difficultyBar.setPosition(new Vec3(0, windowTop - 159, 0));
        const difficulties: readonly MineDifficulty[] = [MineDifficulty.Beginner, MineDifficulty.Intermediate, MineDifficulty.Expert];
        const difficultyButtonWidth = (difficultyBarWidth - 24) / difficulties.length;
        for (let index = 0; index < difficulties.length; index += 1) {
            const difficulty = difficulties[index];
            const positionX = (index - 1) * (difficultyButtonWidth + 12);
            const button = this.createButton(
                difficultyBar,
                `${difficulty}Button`,
                difficulty,
                difficultyButtonWidth,
                MineStyle.mobileButtonHeight,
                new Vec3(positionX, 0, 0),
                (): void => this.startNewGame(difficulty),
            );
            this.difficultyButtons.set(difficulty, button);
        }
        this.createLabel(
            windowPanel.node,
            'Tap: open   Long press: flag   Double tap a number: chord open',
            14,
            MineStyle.textDark,
            windowWidth - 40,
            28,
            new Vec3(0, windowTop - 205, 0),
            false,
        );

        this.boardFrame = this.createPanel(windowPanel.node, 'BoardFrame', 312, 312, new Vec3(), MineStyle.windowBackground, true);
        const boardContainer = new Node('BoardContainer');
        boardContainer.parent = this.boardFrame.node;
        boardContainer.addComponent(UITransform).setContentSize(1, 1);
        this.board = boardContainer.addComponent(MineBoard);
        this.board.onCellLeftClick = this.handleLeftClick.bind(this);
        this.board.onCellRightClick = this.handleRightClick.bind(this);
        this.board.onCellDoubleClick = this.handleChordOpen.bind(this);
        this.board.onCellPressChanged = this.handleCellPressChanged.bind(this);

        const hintPanel = this.createPanel(
            windowPanel.node,
            'HintPanel',
            windowWidth - 24,
            MineStyle.mobileHintPanelHeight,
            new Vec3(0, -windowTop + MineStyle.mobileHintPanelHeight * 0.5 + 16, 0),
            MineStyle.panelLight,
            true,
        );
        this.createButton(hintPanel.node, 'HintButton', 'HINT', 112, 54, new Vec3(-hintPanel.transform.contentSize.width * 0.5 + 70, 0, 0), (): void => this.requestHint());
        const hintTextWidth = hintPanel.transform.contentSize.width - 164;
        this.hintTitle = this.createLabel(hintPanel.node, '', 16, MineStyle.textDark, hintTextWidth, 28, new Vec3(60, 25, 0), true);
        this.hintDescription = this.createLabel(hintPanel.node, '', 13, MineStyle.textDark, hintTextWidth, 56, new Vec3(60, -15, 0), false);
        this.adaptToCanvasSize();
    }

    private handleLeftClick(index: number): void {
        if (!this.isPlayable()) {
            return;
        }
        const board = this.requireBoard();
        board.clearHint();
        const result = board.openCell(index);
        this.processOpenResult(result);
    }

    private handleRightClick(index: number): void {
        if (!this.isPlayable()) {
            return;
        }
        const board = this.requireBoard();
        board.clearHint();
        const result = board.toggleFlag(index);
        if (result.changed) {
            this.updateCounters();
            this.setHintText('Hint system ready', 'Flag placed/removed. Hints only use the numbers and flags currently visible to you.');
        }
    }

    private handleChordOpen(index: number): void {
        if (!this.isPlayable() || this.gameState !== GameState.Playing) {
            return;
        }
        const board = this.requireBoard();
        board.clearHint();
        this.processOpenResult(board.chordOpen(index));
    }

    private processOpenResult(result: OpenResult): void {
        if (result.firstOpen) {
            this.gameState = GameState.Playing;
            this.startTimer();
            if (this.debugMode && this.showMinesInDebug) {
                this.requireBoard().setDebugMinesVisible(true);
            }
            if (this.debugMode) {
                console.log('[MineSweeper] Mine positions after safe first click:', this.requireBoard().getMinePositionsForDebug());
            }
        }
        if (result.hitMine) {
            this.finishFailure(result.explodedIndex);
            return;
        }
        if (this.requireBoard().isWin()) {
            this.finishSuccess();
            return;
        }
        if (result.openedIndices.length > 0) {
            this.setHintText('Hint system ready', 'Board updated. Ask for a logical hint whenever you want one.');
        }
        this.updateCounters();
    }

    private requestHint(): void {
        const board = this.requireBoard();
        board.clearHint();
        if (this.gameState === GameState.Success || this.gameState === GameState.Failed) {
            this.setHintText('Game complete', 'Start a new game to receive another hint.');
            return;
        }
        if (this.gameState === GameState.Ready) {
            const centerRow = Math.floor(this.currentConfig.rows * 0.5);
            const centerCol = Math.floor(this.currentConfig.cols * 0.5);
            const centerIndex = centerRow * this.currentConfig.cols + centerCol;
            board.setHint(centerIndex, HintType.Safe);
            this.setHintText(
                'First click is safe',
                `Try row ${centerRow + 1}, column ${centerCol + 1}. The first click and its eight neighbours cannot contain mines.`,
            );
            return;
        }

        const hint = this.hintSystem.findHint(
            board.getVisibleCells(),
            this.currentConfig.rows,
            this.currentConfig.cols,
            this.currentConfig.mineCount,
        );
        this.presentHint(hint);
    }

    private presentHint(hint: HintResult): void {
        const board = this.requireBoard();
        switch (hint.kind) {
        case HintKind.CertainSafe:
            board.setHint(hint.index, HintType.Safe);
            this.setHintText('Certain safe square', `The number at ${this.describeSources(hint.sourceCellIndices)} proves ${this.describeCell(hint.index)} is safe.`);
            break;
        case HintKind.CertainMine:
            board.setHint(hint.index, HintType.Mine);
            this.setHintText('Certain mine', `The number at ${this.describeSources(hint.sourceCellIndices)} proves ${this.describeCell(hint.index)} is a mine. Right-click to flag it.`);
            break;
        case HintKind.SubsetSafe:
            board.setHint(hint.index, HintType.Safe);
            this.setHintText('Difference-set safe square', `Comparing the constraints at ${this.describeSources(hint.sourceCellIndices)} proves ${this.describeCell(hint.index)} is safe.`);
            break;
        case HintKind.SubsetMine:
            board.setHint(hint.index, HintType.Mine);
            this.setHintText('Difference-set mine', `Comparing the constraints at ${this.describeSources(hint.sourceCellIndices)} proves ${this.describeCell(hint.index)} is a mine. Right-click to flag it.`);
            break;
        case HintKind.LowestRisk:
            board.setHint(hint.index, HintType.Risk);
            this.setHintText('No certain move', `${this.describeCell(hint.index)} has the lowest conservative estimated risk: ${(hint.risk * 100).toFixed(0)}%. This is only a probability recommendation.`);
            break;
        case HintKind.Conflict:
            this.setHintText('Visible-constraint conflict', 'Flags and numbers produce conflicting deductions, so no unsafe hint was shown. Check the current flags.');
            break;
        default:
            this.setHintText('Hint system waiting', 'There are no covered squares left to analyse.');
            break;
        }
    }

    private finishFailure(explodedIndex: number): void {
        this.gameState = GameState.Failed;
        this.stopTimer();
        const board = this.requireBoard();
        board.clearHint();
        board.revealFailure(explodedIndex);
        board.setInputEnabled(false);
        this.setFace('fail');
        this.setHintText('Mine exploded', 'All mines are shown. Incorrect flags are marked with a red cross.');
        this.updateCounters();
    }

    private finishSuccess(): void {
        this.gameState = GameState.Success;
        this.stopTimer();
        const board = this.requireBoard();
        board.clearHint();
        board.revealVictory();
        board.setInputEnabled(false);
        this.setFace('win');
        this.setHintText('You cleared the field!', 'Every non-mine square is open, so all mines were automatically flagged.');
        this.updateCounters();
    }

    private handleCellPressChanged(pressed: boolean): void {
        if (this.isPlayable()) {
            this.setFace('normal');
        }
    }

    private startTimer(): void {
        if (this.timerRunning) {
            return;
        }
        this.timerRunning = true;
        this.schedule(this.tickTimer, 1);
    }

    private stopTimer(): void {
        this.unschedule(this.tickTimer);
        this.timerRunning = false;
    }

    private tickTimer(): void {
        if (!this.timerRunning) {
            return;
        }
        this.elapsedSeconds = Math.min(999, this.elapsedSeconds + 1);
        this.updateCounters();
        if (this.elapsedSeconds >= 999) {
            this.stopTimer();
        }
    }

    private updateCounters(): void {
        this.mineCounter?.setValue(this.currentConfig.mineCount - this.requireBoard().getFlagCount());
        this.timerCounter?.setValue(this.elapsedSeconds);
    }

    private updateBoardFrame(): void {
        if (this.boardFrame === null) {
            return;
        }
        const width = this.currentConfig.cols * this.currentConfig.cellSize + MineStyle.boardPadding * 2;
        const height = this.currentConfig.rows * this.currentConfig.cellSize + MineStyle.boardPadding * 2;
        this.boardFrame.transform.setContentSize(width, height);
        // Keep the board below the mobile controls while allowing each difficulty to
        // retain its own height. The board's top edge stays aligned across restarts.
        const boardTop = this.mobileWindowHeight * 0.5 - 228;
        this.boardFrame.node.setPosition(new Vec3(0, boardTop - height * 0.5, 0));
        this.drawPanel(this.boardFrame.graphics, width, height, MineStyle.windowBackground, true);
    }

    private onCanvasSizeChanged(): void {
        this.adaptToCanvasSize();
    }

    /**
     * The layout is authored for 750 x 1334 portrait space. On phones with a
     * different aspect ratio, uniformly fit it into the safe Canvas area rather
     * than stretching cells into rectangles or clipping the expert board.
     */
    private adaptToCanvasSize(): void {
        if (this.gameRoot === null) {
            return;
        }
        const canvasTransform = this.node.parent?.getComponent(UITransform);
        const canvasWidth = canvasTransform?.contentSize.width ?? MineStyle.mobileDesignWidth;
        const canvasHeight = canvasTransform?.contentSize.height ?? MineStyle.mobileDesignHeight;
        this.getComponent(UITransform)?.setContentSize(canvasWidth, canvasHeight);
        const scale = Math.min(canvasWidth / MineStyle.mobileDesignWidth, canvasHeight / MineStyle.mobileDesignHeight);
        this.gameRoot.setScale(new Vec3(scale, scale, 1));
    }

    private setFace(state: MineFaceState): void {
        if (this.faceSprite === null) {
            return;
        }
        this.faceSprite.spriteFrame = MineSweeperVisualAssets.shared.getFaceFrame(state);
    }

    private createFaceSprite(parent: Node): void {
        const faceNode = new Node('FaceSprite');
        faceNode.parent = parent;
        faceNode.addComponent(UITransform).setContentSize(46, 46);
        this.faceSprite = faceNode.addComponent(Sprite);
        this.faceSprite.sizeMode = Sprite.SizeMode.CUSTOM;
        this.setFace('normal');
    }

    private setHintText(title: string, description: string): void {
        if (this.hintTitle !== null) {
            this.hintTitle.string = title;
        }
        if (this.hintDescription !== null) {
            this.hintDescription.string = description;
        }
    }

    private describeCell(index: number): string {
        const row = Math.floor(index / this.currentConfig.cols) + 1;
        const col = index % this.currentConfig.cols + 1;
        return `row ${row}, column ${col}`;
    }

    private describeSources(indices: readonly number[]): string {
        return indices.map((index) => this.describeCell(index)).join(' and ');
    }

    private isPlayable(): boolean {
        return this.gameState === GameState.Ready || this.gameState === GameState.Playing;
    }

    private requireBoard(): MineBoard {
        if (this.board === null) {
            throw new Error('MineSweeperGame board has not been created.');
        }
        return this.board;
    }

    private createCounter(parent: Node, name: string, position: Vec3): DigitalCounter {
        const counterPanel = this.createPanel(parent, name, 110, 50, position, MineStyle.digitPanel, true);
        const labelNode = new Node('Digits');
        labelNode.parent = counterPanel.node;
        labelNode.addComponent(UITransform).setContentSize(106, 48);
        const label = labelNode.addComponent(Label);
        label.fontSize = 36;
        label.lineHeight = 48;
        label.isBold = true;
        label.color = MineStyle.digitText;
        const counter = counterPanel.node.addComponent(DigitalCounter);
        counter.label = label;
        counter.digits = 3;
        counter.setValue(0);
        return counter;
    }

    private createLabel(
        parent: Node,
        text: string,
        fontSize: number,
        color: Color,
        width: number,
        height: number,
        position: Vec3,
        bold: boolean,
    ): Label {
        const labelNode = new Node('Label');
        labelNode.parent = parent;
        labelNode.addComponent(UITransform).setContentSize(width, height);
        labelNode.setPosition(position);
        const label = labelNode.addComponent(Label);
        label.string = text;
        label.fontSize = fontSize;
        label.lineHeight = height;
        label.color = color;
        label.isBold = bold;
        label.overflow = Label.Overflow.SHRINK;
        return label;
    }

    private createButton(parent: Node, name: string, text: string, width: number, height: number, position: Vec3, onClick: () => void): ButtonView {
        const panel = this.createPanel(parent, name, width, height, position, MineStyle.covered, true);
        const labelNode = new Node('Label');
        labelNode.parent = panel.node;
        labelNode.addComponent(UITransform).setContentSize(width, height);
        const label = labelNode.addComponent(Label);
        label.fontSize = Math.min(18, Math.floor(height * 0.62));
        label.lineHeight = height;
        label.isBold = true;
        label.color = MineStyle.textDark;
        label.string = text;

        let isPressed = false;
        let isActive = false;
        const redraw = (): void => {
            const fill = isPressed || isActive ? MineStyle.opened : MineStyle.covered;
            this.drawPanel(panel.graphics, width, height, fill, !(isPressed || isActive));
        };
        const onDown = (event: EventMouse): void => {
            if (event.getButton() === EventMouse.BUTTON_LEFT) {
                isPressed = true;
                redraw();
            }
        };
        const onUp = (event: EventMouse): void => {
            if (event.getButton() === EventMouse.BUTTON_LEFT && isPressed) {
                isPressed = false;
                redraw();
                onClick();
            }
        };
        const onLeave = (): void => {
            if (isPressed) {
                isPressed = false;
                redraw();
            }
        };
        const onTouchStart = (_event: EventTouch): void => {
            isPressed = true;
            redraw();
        };
        const onTouchEnd = (_event: EventTouch): void => {
            if (!isPressed) {
                return;
            }
            isPressed = false;
            redraw();
            onClick();
        };
        const onTouchCancel = (_event: EventTouch): void => {
            if (isPressed) {
                isPressed = false;
                redraw();
            }
        };
        panel.node.on(Node.EventType.MOUSE_DOWN, onDown);
        panel.node.on(Node.EventType.MOUSE_UP, onUp);
        panel.node.on(Node.EventType.MOUSE_LEAVE, onLeave);
        panel.node.on(Node.EventType.TOUCH_START, onTouchStart);
        panel.node.on(Node.EventType.TOUCH_END, onTouchEnd);
        panel.node.on(Node.EventType.TOUCH_CANCEL, onTouchCancel);
        this.buttonBindings.push({ node: panel.node, onDown, onUp, onLeave, onTouchStart, onTouchEnd, onTouchCancel });
        return {
            ...panel,
            setText: (newText: string): void => { label.string = newText; },
            setActive: (active: boolean): void => {
                isActive = active;
                redraw();
            },
        };
    }

    private createPanel(parent: Node, name: string, width: number, height: number, position: Vec3, color: Color, raised: boolean): PanelView {
        const node = new Node(name);
        node.parent = parent;
        const transform = node.addComponent(UITransform);
        transform.setContentSize(width, height);
        node.setPosition(position);
        const graphics = node.addComponent(Graphics);
        this.drawPanel(graphics, width, height, color, raised);
        return { node, transform, graphics };
    }

    private drawPanel(graphics: Graphics, width: number, height: number, color: Color, raised: boolean): void {
        const halfWidth = width * 0.5;
        const halfHeight = height * 0.5;
        graphics.clear();
        graphics.fillColor = color;
        graphics.rect(-halfWidth, -halfHeight, width, height);
        graphics.fill();
        graphics.lineWidth = 2;
        if (raised) {
            graphics.strokeColor = MineStyle.coveredHighlight;
            graphics.moveTo(-halfWidth + 1, -halfHeight + 1);
            graphics.lineTo(-halfWidth + 1, halfHeight - 1);
            graphics.lineTo(halfWidth - 1, halfHeight - 1);
            graphics.stroke();
            graphics.strokeColor = MineStyle.panelShadow;
            graphics.moveTo(-halfWidth + 1, -halfHeight + 1);
            graphics.lineTo(halfWidth - 1, -halfHeight + 1);
            graphics.lineTo(halfWidth - 1, halfHeight - 1);
            graphics.stroke();
        } else {
            graphics.strokeColor = MineStyle.borderDark;
            graphics.rect(-halfWidth, -halfHeight, width, height);
            graphics.stroke();
        }
    }

    private installWebContextMenuProtection(): void {
        if (typeof document === 'undefined') {
            return;
        }
        const canvas = document.querySelector('canvas');
        if (canvas !== null) {
            this.contextMenuTarget = canvas;
            canvas.addEventListener('contextmenu', this.preventContextMenu);
        }
    }
}
