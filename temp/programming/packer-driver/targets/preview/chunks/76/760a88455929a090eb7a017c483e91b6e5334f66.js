System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, EventMouse, Graphics, Label, Node, Sprite, UITransform, Vec3, DIFFICULTY_CONFIG, MineStyle, DigitalCounter, MineBoard, MineHintSystem, MineSweeperVisualAssets, GameState, HintKind, HintType, MineDifficulty, _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2, _crd, ccclass, property, MineSweeperGame;

  function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfDIFFICULTY_CONFIG(extras) {
    _reporterNs.report("DIFFICULTY_CONFIG", "./MineGameConfig", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMineStyle(extras) {
    _reporterNs.report("MineStyle", "./MineGameConfig", _context.meta, extras);
  }

  function _reportPossibleCrUseOfDigitalCounter(extras) {
    _reporterNs.report("DigitalCounter", "./DigitalCounter", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMineBoard(extras) {
    _reporterNs.report("MineBoard", "./MineBoard", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMineHintSystem(extras) {
    _reporterNs.report("MineHintSystem", "./MineHintSystem", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMineFaceState(extras) {
    _reporterNs.report("MineFaceState", "./MineSweeperVisualAssets", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMineSweeperVisualAssets(extras) {
    _reporterNs.report("MineSweeperVisualAssets", "./MineSweeperVisualAssets", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameState(extras) {
    _reporterNs.report("GameState", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfHintKind(extras) {
    _reporterNs.report("HintKind", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfHintResult(extras) {
    _reporterNs.report("HintResult", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfHintType(extras) {
    _reporterNs.report("HintType", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMineDifficulty(extras) {
    _reporterNs.report("MineDifficulty", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMineGameConfig(extras) {
    _reporterNs.report("MineGameConfig", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfOpenResult(extras) {
    _reporterNs.report("OpenResult", "./MineGameTypes", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      EventMouse = _cc.EventMouse;
      Graphics = _cc.Graphics;
      Label = _cc.Label;
      Node = _cc.Node;
      Sprite = _cc.Sprite;
      UITransform = _cc.UITransform;
      Vec3 = _cc.Vec3;
    }, function (_unresolved_2) {
      DIFFICULTY_CONFIG = _unresolved_2.DIFFICULTY_CONFIG;
      MineStyle = _unresolved_2.MineStyle;
    }, function (_unresolved_3) {
      DigitalCounter = _unresolved_3.DigitalCounter;
    }, function (_unresolved_4) {
      MineBoard = _unresolved_4.MineBoard;
    }, function (_unresolved_5) {
      MineHintSystem = _unresolved_5.MineHintSystem;
    }, function (_unresolved_6) {
      MineSweeperVisualAssets = _unresolved_6.MineSweeperVisualAssets;
    }, function (_unresolved_7) {
      GameState = _unresolved_7.GameState;
      HintKind = _unresolved_7.HintKind;
      HintType = _unresolved_7.HintType;
      MineDifficulty = _unresolved_7.MineDifficulty;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "bc3f9uX4W5MRZY0kRe5vHAC", "MineSweeperGame", undefined);

      __checkObsolete__(['_decorator', 'Color', 'Component', 'EventMouse', 'EventTouch', 'Graphics', 'Label', 'Node', 'Sprite', 'SpriteFrame', 'UITransform', 'Vec3']);

      ({
        ccclass,
        property
      } = _decorator);

      /** Top-level controller: creates the UI, coordinates input, timer, board and hints. */
      _export("MineSweeperGame", MineSweeperGame = (_dec = ccclass('MineSweeperGame'), _dec2 = property({
        tooltip: 'Logs mine placement and visible hint constraints. Never used by normal gameplay.'
      }), _dec3 = property({
        tooltip: 'Development-only visualisation of mines before a game ends. Requires Debug Mode.'
      }), _dec(_class = (_class2 = class MineSweeperGame extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "debugMode", _descriptor, this);

          _initializerDefineProperty(this, "showMinesInDebug", _descriptor2, this);

          this.gameRoot = null;
          this.board = null;
          this.boardFrame = null;
          this.mineCounter = null;
          this.timerCounter = null;
          this.faceButton = null;
          this.faceSprite = null;
          this.hintTitle = null;
          this.hintDescription = null;
          this.difficultyButtons = new Map();
          this.buttonBindings = [];
          this.hintSystem = new (_crd && MineHintSystem === void 0 ? (_reportPossibleCrUseOfMineHintSystem({
            error: Error()
          }), MineHintSystem) : MineHintSystem)();
          this.currentConfig = (_crd && DIFFICULTY_CONFIG === void 0 ? (_reportPossibleCrUseOfDIFFICULTY_CONFIG({
            error: Error()
          }), DIFFICULTY_CONFIG) : DIFFICULTY_CONFIG)[(_crd && MineDifficulty === void 0 ? (_reportPossibleCrUseOfMineDifficulty({
            error: Error()
          }), MineDifficulty) : MineDifficulty).Beginner];
          this.gameState = (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
            error: Error()
          }), GameState) : GameState).Ready;
          this.elapsedSeconds = 0;
          this.timerRunning = false;
          this.mobileWindowHeight = (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).mobileDesignHeight - (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).mobileWindowInset * 2;
          this.canvasNode = null;
          this.contextMenuTarget = null;

          this.preventContextMenu = event => event.preventDefault();
        }

        /** Called by LoadingScene before this dynamically-created component becomes active. */
        setVisualFrames(frames) {
          (_crd && MineSweeperVisualAssets === void 0 ? (_reportPossibleCrUseOfMineSweeperVisualAssets({
            error: Error()
          }), MineSweeperVisualAssets) : MineSweeperVisualAssets).shared.install(frames);
        }

        onLoad() {
          var _this$canvasNode;

          this.hintSystem.setDebugMode(this.debugMode);
          this.installWebContextMenuProtection();
          this.canvasNode = this.node.parent;
          (_this$canvasNode = this.canvasNode) == null || _this$canvasNode.on(Node.EventType.SIZE_CHANGED, this.onCanvasSizeChanged, this);
        }

        start() {
          if (!(_crd && MineSweeperVisualAssets === void 0 ? (_reportPossibleCrUseOfMineSweeperVisualAssets({
            error: Error()
          }), MineSweeperVisualAssets) : MineSweeperVisualAssets).shared.isReady()) {
            console.error('[MineSweeper] LoadingScene did not provide the required visual assets.');
            return;
          }

          this.createInterface();
          this.startNewGame((_crd && MineDifficulty === void 0 ? (_reportPossibleCrUseOfMineDifficulty({
            error: Error()
          }), MineDifficulty) : MineDifficulty).Beginner);
        }

        onDestroy() {
          var _this$canvasNode2;

          this.stopTimer();

          if (this.contextMenuTarget !== null) {
            this.contextMenuTarget.removeEventListener('contextmenu', this.preventContextMenu);
            this.contextMenuTarget = null;
          }

          for (var binding of this.buttonBindings) {
            binding.node.off(Node.EventType.MOUSE_DOWN, binding.onDown);
            binding.node.off(Node.EventType.MOUSE_UP, binding.onUp);
            binding.node.off(Node.EventType.MOUSE_LEAVE, binding.onLeave);
            binding.node.off(Node.EventType.TOUCH_START, binding.onTouchStart);
            binding.node.off(Node.EventType.TOUCH_END, binding.onTouchEnd);
            binding.node.off(Node.EventType.TOUCH_CANCEL, binding.onTouchCancel);
          }

          this.buttonBindings = [];
          (_this$canvasNode2 = this.canvasNode) == null || _this$canvasNode2.off(Node.EventType.SIZE_CHANGED, this.onCanvasSizeChanged, this);
          this.canvasNode = null;

          if (this.board !== null) {
            this.board.onCellLeftClick = null;
            this.board.onCellRightClick = null;
            this.board.onCellDoubleClick = null;
            this.board.onCellPressChanged = null;
          }
        }

        startNewGame(difficulty) {
          var board = this.requireBoard();
          this.currentConfig = (_crd && DIFFICULTY_CONFIG === void 0 ? (_reportPossibleCrUseOfDIFFICULTY_CONFIG({
            error: Error()
          }), DIFFICULTY_CONFIG) : DIFFICULTY_CONFIG)[difficulty];
          this.gameState = (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
            error: Error()
          }), GameState) : GameState).Ready;
          this.elapsedSeconds = 0;
          this.stopTimer();
          board.createNewBoard(this.currentConfig);
          board.setInputEnabled(true);
          board.setDebugMinesVisible(this.debugMode && this.showMinesInDebug);
          this.updateBoardFrame();
          this.updateCounters();
          this.setFace('normal');
          this.setHintText('Hint system ready', 'Open any square. Your first click and all eight neighbouring squares are guaranteed safe.');

          for (var [buttonDifficulty, button] of this.difficultyButtons) {
            button.setActive(buttonDifficulty === difficulty);
          }

          if (this.debugMode) {
            console.log("[MineSweeper] Started " + this.currentConfig.title + ".");
          }
        }

        createInterface() {
          var _this = this;

          var width = (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).mobileDesignWidth;
          var height = (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).mobileDesignHeight;
          var inset = (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).mobileWindowInset;
          var windowWidth = width - inset * 2;
          var windowHeight = height - inset * 2;
          var windowTop = windowHeight * 0.5;
          this.mobileWindowHeight = windowHeight;
          this.gameRoot = new Node('GameRoot');
          this.gameRoot.parent = this.node;
          this.gameRoot.addComponent(UITransform).setContentSize(width, height);
          this.createPanel(this.gameRoot, 'Background', width, height, new Vec3(), (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).canvasBackground, false);
          var windowPanel = this.createPanel(this.gameRoot, 'MinesweeperWindow', windowWidth, windowHeight, new Vec3(), (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).windowBackground, true);
          this.createLabel(windowPanel.node, 'WINDOWS MINESWEEPER', 22, (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).textDark, windowWidth - 40, 32, new Vec3(0, windowTop - 30, 0), true);
          var topPanelWidth = windowWidth - 24;
          var topPanel = this.createPanel(windowPanel.node, 'TopPanel', topPanelWidth, (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).mobileTopPanelHeight, new Vec3(0, windowTop - 91, 0), (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).panelLight, true);
          this.mineCounter = this.createCounter(topPanel.node, 'MineCounter', new Vec3(-topPanelWidth * 0.5 + 70, 0, 0));
          this.faceButton = this.createButton(topPanel.node, 'FaceButton', '', 74, 56, new Vec3(0, 0, 0), () => {
            this.startNewGame(this.currentConfig.difficulty);
          });
          this.createFaceSprite(this.faceButton.node);
          this.timerCounter = this.createCounter(topPanel.node, 'TimerCounter', new Vec3(topPanelWidth * 0.5 - 70, 0, 0));
          var difficultyBarWidth = windowWidth - 32;
          var difficultyBar = new Node('DifficultyBar');
          difficultyBar.parent = windowPanel.node;
          difficultyBar.addComponent(UITransform).setContentSize(difficultyBarWidth, (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).mobileButtonHeight);
          difficultyBar.setPosition(new Vec3(0, windowTop - 159, 0));
          var difficulties = [(_crd && MineDifficulty === void 0 ? (_reportPossibleCrUseOfMineDifficulty({
            error: Error()
          }), MineDifficulty) : MineDifficulty).Beginner, (_crd && MineDifficulty === void 0 ? (_reportPossibleCrUseOfMineDifficulty({
            error: Error()
          }), MineDifficulty) : MineDifficulty).Intermediate, (_crd && MineDifficulty === void 0 ? (_reportPossibleCrUseOfMineDifficulty({
            error: Error()
          }), MineDifficulty) : MineDifficulty).Expert];
          var difficultyButtonWidth = (difficultyBarWidth - 24) / difficulties.length;

          var _loop = function _loop() {
            var difficulty = difficulties[index];
            var positionX = (index - 1) * (difficultyButtonWidth + 12);

            var button = _this.createButton(difficultyBar, difficulty + "Button", difficulty, difficultyButtonWidth, (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
              error: Error()
            }), MineStyle) : MineStyle).mobileButtonHeight, new Vec3(positionX, 0, 0), () => _this.startNewGame(difficulty));

            _this.difficultyButtons.set(difficulty, button);
          };

          for (var index = 0; index < difficulties.length; index += 1) {
            _loop();
          }

          this.createLabel(windowPanel.node, 'Tap: open   Long press: flag   Double tap a number: chord open', 14, (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).textDark, windowWidth - 40, 28, new Vec3(0, windowTop - 205, 0), false);
          this.boardFrame = this.createPanel(windowPanel.node, 'BoardFrame', 312, 312, new Vec3(), (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).windowBackground, true);
          var boardContainer = new Node('BoardContainer');
          boardContainer.parent = this.boardFrame.node;
          boardContainer.addComponent(UITransform).setContentSize(1, 1);
          this.board = boardContainer.addComponent(_crd && MineBoard === void 0 ? (_reportPossibleCrUseOfMineBoard({
            error: Error()
          }), MineBoard) : MineBoard);
          this.board.onCellLeftClick = this.handleLeftClick.bind(this);
          this.board.onCellRightClick = this.handleRightClick.bind(this);
          this.board.onCellDoubleClick = this.handleChordOpen.bind(this);
          this.board.onCellPressChanged = this.handleCellPressChanged.bind(this);
          var hintPanel = this.createPanel(windowPanel.node, 'HintPanel', windowWidth - 24, (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).mobileHintPanelHeight, new Vec3(0, -windowTop + (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).mobileHintPanelHeight * 0.5 + 16, 0), (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).panelLight, true);
          this.createButton(hintPanel.node, 'HintButton', 'HINT', 112, 54, new Vec3(-hintPanel.transform.contentSize.width * 0.5 + 70, 0, 0), () => this.requestHint());
          var hintTextWidth = hintPanel.transform.contentSize.width - 164;
          this.hintTitle = this.createLabel(hintPanel.node, '', 16, (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).textDark, hintTextWidth, 28, new Vec3(60, 25, 0), true);
          this.hintDescription = this.createLabel(hintPanel.node, '', 13, (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).textDark, hintTextWidth, 56, new Vec3(60, -15, 0), false);
          this.adaptToCanvasSize();
        }

        handleLeftClick(index) {
          if (!this.isPlayable()) {
            return;
          }

          var board = this.requireBoard();
          board.clearHint();
          var result = board.openCell(index);
          this.processOpenResult(result);
        }

        handleRightClick(index) {
          if (!this.isPlayable()) {
            return;
          }

          var board = this.requireBoard();
          board.clearHint();
          var result = board.toggleFlag(index);

          if (result.changed) {
            this.updateCounters();
            this.setHintText('Hint system ready', 'Flag placed/removed. Hints only use the numbers and flags currently visible to you.');
          }
        }

        handleChordOpen(index) {
          if (!this.isPlayable() || this.gameState !== (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
            error: Error()
          }), GameState) : GameState).Playing) {
            return;
          }

          var board = this.requireBoard();
          board.clearHint();
          this.processOpenResult(board.chordOpen(index));
        }

        processOpenResult(result) {
          if (result.firstOpen) {
            this.gameState = (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
              error: Error()
            }), GameState) : GameState).Playing;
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

        requestHint() {
          var board = this.requireBoard();
          board.clearHint();

          if (this.gameState === (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
            error: Error()
          }), GameState) : GameState).Success || this.gameState === (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
            error: Error()
          }), GameState) : GameState).Failed) {
            this.setHintText('Game complete', 'Start a new game to receive another hint.');
            return;
          }

          if (this.gameState === (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
            error: Error()
          }), GameState) : GameState).Ready) {
            var centerRow = Math.floor(this.currentConfig.rows * 0.5);
            var centerCol = Math.floor(this.currentConfig.cols * 0.5);
            var centerIndex = centerRow * this.currentConfig.cols + centerCol;
            board.setHint(centerIndex, (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
              error: Error()
            }), HintType) : HintType).Safe);
            this.setHintText('First click is safe', "Try row " + (centerRow + 1) + ", column " + (centerCol + 1) + ". The first click and its eight neighbours cannot contain mines.");
            return;
          }

          var hint = this.hintSystem.findHint(board.getVisibleCells(), this.currentConfig.rows, this.currentConfig.cols, this.currentConfig.mineCount);
          this.presentHint(hint);
        }

        presentHint(hint) {
          var board = this.requireBoard();

          switch (hint.kind) {
            case (_crd && HintKind === void 0 ? (_reportPossibleCrUseOfHintKind({
              error: Error()
            }), HintKind) : HintKind).CertainSafe:
              board.setHint(hint.index, (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
                error: Error()
              }), HintType) : HintType).Safe);
              this.setHintText('Certain safe square', "The number at " + this.describeSources(hint.sourceCellIndices) + " proves " + this.describeCell(hint.index) + " is safe.");
              break;

            case (_crd && HintKind === void 0 ? (_reportPossibleCrUseOfHintKind({
              error: Error()
            }), HintKind) : HintKind).CertainMine:
              board.setHint(hint.index, (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
                error: Error()
              }), HintType) : HintType).Mine);
              this.setHintText('Certain mine', "The number at " + this.describeSources(hint.sourceCellIndices) + " proves " + this.describeCell(hint.index) + " is a mine. Right-click to flag it.");
              break;

            case (_crd && HintKind === void 0 ? (_reportPossibleCrUseOfHintKind({
              error: Error()
            }), HintKind) : HintKind).SubsetSafe:
              board.setHint(hint.index, (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
                error: Error()
              }), HintType) : HintType).Safe);
              this.setHintText('Difference-set safe square', "Comparing the constraints at " + this.describeSources(hint.sourceCellIndices) + " proves " + this.describeCell(hint.index) + " is safe.");
              break;

            case (_crd && HintKind === void 0 ? (_reportPossibleCrUseOfHintKind({
              error: Error()
            }), HintKind) : HintKind).SubsetMine:
              board.setHint(hint.index, (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
                error: Error()
              }), HintType) : HintType).Mine);
              this.setHintText('Difference-set mine', "Comparing the constraints at " + this.describeSources(hint.sourceCellIndices) + " proves " + this.describeCell(hint.index) + " is a mine. Right-click to flag it.");
              break;

            case (_crd && HintKind === void 0 ? (_reportPossibleCrUseOfHintKind({
              error: Error()
            }), HintKind) : HintKind).LowestRisk:
              board.setHint(hint.index, (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
                error: Error()
              }), HintType) : HintType).Risk);
              this.setHintText('No certain move', this.describeCell(hint.index) + " has the lowest conservative estimated risk: " + (hint.risk * 100).toFixed(0) + "%. This is only a probability recommendation.");
              break;

            case (_crd && HintKind === void 0 ? (_reportPossibleCrUseOfHintKind({
              error: Error()
            }), HintKind) : HintKind).Conflict:
              this.setHintText('Visible-constraint conflict', 'Flags and numbers produce conflicting deductions, so no unsafe hint was shown. Check the current flags.');
              break;

            default:
              this.setHintText('Hint system waiting', 'There are no covered squares left to analyse.');
              break;
          }
        }

        finishFailure(explodedIndex) {
          this.gameState = (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
            error: Error()
          }), GameState) : GameState).Failed;
          this.stopTimer();
          var board = this.requireBoard();
          board.clearHint();
          board.revealFailure(explodedIndex);
          board.setInputEnabled(false);
          this.setFace('fail');
          this.setHintText('Mine exploded', 'All mines are shown. Incorrect flags are marked with a red cross.');
          this.updateCounters();
        }

        finishSuccess() {
          this.gameState = (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
            error: Error()
          }), GameState) : GameState).Success;
          this.stopTimer();
          var board = this.requireBoard();
          board.clearHint();
          board.revealVictory();
          board.setInputEnabled(false);
          this.setFace('win');
          this.setHintText('You cleared the field!', 'Every non-mine square is open, so all mines were automatically flagged.');
          this.updateCounters();
        }

        handleCellPressChanged(pressed) {
          if (this.isPlayable()) {
            this.setFace('normal');
          }
        }

        startTimer() {
          if (this.timerRunning) {
            return;
          }

          this.timerRunning = true;
          this.schedule(this.tickTimer, 1);
        }

        stopTimer() {
          this.unschedule(this.tickTimer);
          this.timerRunning = false;
        }

        tickTimer() {
          if (!this.timerRunning) {
            return;
          }

          this.elapsedSeconds = Math.min(999, this.elapsedSeconds + 1);
          this.updateCounters();

          if (this.elapsedSeconds >= 999) {
            this.stopTimer();
          }
        }

        updateCounters() {
          var _this$mineCounter, _this$timerCounter;

          (_this$mineCounter = this.mineCounter) == null || _this$mineCounter.setValue(this.currentConfig.mineCount - this.requireBoard().getFlagCount());
          (_this$timerCounter = this.timerCounter) == null || _this$timerCounter.setValue(this.elapsedSeconds);
        }

        updateBoardFrame() {
          if (this.boardFrame === null) {
            return;
          }

          var width = this.currentConfig.cols * this.currentConfig.cellSize + (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).boardPadding * 2;
          var height = this.currentConfig.rows * this.currentConfig.cellSize + (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).boardPadding * 2;
          this.boardFrame.transform.setContentSize(width, height); // Keep the board below the mobile controls while allowing each difficulty to
          // retain its own height. The board's top edge stays aligned across restarts.

          var boardTop = this.mobileWindowHeight * 0.5 - 228;
          this.boardFrame.node.setPosition(new Vec3(0, boardTop - height * 0.5, 0));
          this.drawPanel(this.boardFrame.graphics, width, height, (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).windowBackground, true);
        }

        onCanvasSizeChanged() {
          this.adaptToCanvasSize();
        }
        /**
         * The layout is authored for 750 x 1334 portrait space. On phones with a
         * different aspect ratio, uniformly fit it into the safe Canvas area rather
         * than stretching cells into rectangles or clipping the expert board.
         */


        adaptToCanvasSize() {
          var _this$node$parent, _canvasTransform$cont, _canvasTransform$cont2, _this$getComponent;

          if (this.gameRoot === null) {
            return;
          }

          var canvasTransform = (_this$node$parent = this.node.parent) == null ? void 0 : _this$node$parent.getComponent(UITransform);
          var canvasWidth = (_canvasTransform$cont = canvasTransform == null ? void 0 : canvasTransform.contentSize.width) != null ? _canvasTransform$cont : (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).mobileDesignWidth;
          var canvasHeight = (_canvasTransform$cont2 = canvasTransform == null ? void 0 : canvasTransform.contentSize.height) != null ? _canvasTransform$cont2 : (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).mobileDesignHeight;
          (_this$getComponent = this.getComponent(UITransform)) == null || _this$getComponent.setContentSize(canvasWidth, canvasHeight);
          var scale = Math.min(canvasWidth / (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).mobileDesignWidth, canvasHeight / (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).mobileDesignHeight);
          this.gameRoot.setScale(new Vec3(scale, scale, 1));
        }

        setFace(state) {
          if (this.faceSprite === null) {
            return;
          }

          this.faceSprite.spriteFrame = (_crd && MineSweeperVisualAssets === void 0 ? (_reportPossibleCrUseOfMineSweeperVisualAssets({
            error: Error()
          }), MineSweeperVisualAssets) : MineSweeperVisualAssets).shared.getFaceFrame(state);
        }

        createFaceSprite(parent) {
          var faceNode = new Node('FaceSprite');
          faceNode.parent = parent;
          faceNode.addComponent(UITransform).setContentSize(46, 46);
          this.faceSprite = faceNode.addComponent(Sprite);
          this.faceSprite.sizeMode = Sprite.SizeMode.CUSTOM;
          this.setFace('normal');
        }

        setHintText(title, description) {
          if (this.hintTitle !== null) {
            this.hintTitle.string = title;
          }

          if (this.hintDescription !== null) {
            this.hintDescription.string = description;
          }
        }

        describeCell(index) {
          var row = Math.floor(index / this.currentConfig.cols) + 1;
          var col = index % this.currentConfig.cols + 1;
          return "row " + row + ", column " + col;
        }

        describeSources(indices) {
          return indices.map(index => this.describeCell(index)).join(' and ');
        }

        isPlayable() {
          return this.gameState === (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
            error: Error()
          }), GameState) : GameState).Ready || this.gameState === (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
            error: Error()
          }), GameState) : GameState).Playing;
        }

        requireBoard() {
          if (this.board === null) {
            throw new Error('MineSweeperGame board has not been created.');
          }

          return this.board;
        }

        createCounter(parent, name, position) {
          var counterPanel = this.createPanel(parent, name, 110, 50, position, (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).digitPanel, true);
          var labelNode = new Node('Digits');
          labelNode.parent = counterPanel.node;
          labelNode.addComponent(UITransform).setContentSize(106, 48);
          var label = labelNode.addComponent(Label);
          label.fontSize = 36;
          label.lineHeight = 48;
          label.isBold = true;
          label.color = (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).digitText;
          var counter = counterPanel.node.addComponent(_crd && DigitalCounter === void 0 ? (_reportPossibleCrUseOfDigitalCounter({
            error: Error()
          }), DigitalCounter) : DigitalCounter);
          counter.label = label;
          counter.digits = 3;
          counter.setValue(0);
          return counter;
        }

        createLabel(parent, text, fontSize, color, width, height, position, bold) {
          var labelNode = new Node('Label');
          labelNode.parent = parent;
          labelNode.addComponent(UITransform).setContentSize(width, height);
          labelNode.setPosition(position);
          var label = labelNode.addComponent(Label);
          label.string = text;
          label.fontSize = fontSize;
          label.lineHeight = height;
          label.color = color;
          label.isBold = bold;
          label.overflow = Label.Overflow.SHRINK;
          return label;
        }

        createButton(parent, name, text, width, height, position, onClick) {
          var panel = this.createPanel(parent, name, width, height, position, (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).covered, true);
          var labelNode = new Node('Label');
          labelNode.parent = panel.node;
          labelNode.addComponent(UITransform).setContentSize(width, height);
          var label = labelNode.addComponent(Label);
          label.fontSize = Math.min(18, Math.floor(height * 0.62));
          label.lineHeight = height;
          label.isBold = true;
          label.color = (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).textDark;
          label.string = text;
          var isPressed = false;
          var isActive = false;

          var redraw = () => {
            var fill = isPressed || isActive ? (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
              error: Error()
            }), MineStyle) : MineStyle).opened : (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
              error: Error()
            }), MineStyle) : MineStyle).covered;
            this.drawPanel(panel.graphics, width, height, fill, !(isPressed || isActive));
          };

          var onDown = event => {
            if (event.getButton() === EventMouse.BUTTON_LEFT) {
              isPressed = true;
              redraw();
            }
          };

          var onUp = event => {
            if (event.getButton() === EventMouse.BUTTON_LEFT && isPressed) {
              isPressed = false;
              redraw();
              onClick();
            }
          };

          var onLeave = () => {
            if (isPressed) {
              isPressed = false;
              redraw();
            }
          };

          var onTouchStart = _event => {
            isPressed = true;
            redraw();
          };

          var onTouchEnd = _event => {
            if (!isPressed) {
              return;
            }

            isPressed = false;
            redraw();
            onClick();
          };

          var onTouchCancel = _event => {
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
          this.buttonBindings.push({
            node: panel.node,
            onDown,
            onUp,
            onLeave,
            onTouchStart,
            onTouchEnd,
            onTouchCancel
          });
          return _extends({}, panel, {
            setText: newText => {
              label.string = newText;
            },
            setActive: active => {
              isActive = active;
              redraw();
            }
          });
        }

        createPanel(parent, name, width, height, position, color, raised) {
          var node = new Node(name);
          node.parent = parent;
          var transform = node.addComponent(UITransform);
          transform.setContentSize(width, height);
          node.setPosition(position);
          var graphics = node.addComponent(Graphics);
          this.drawPanel(graphics, width, height, color, raised);
          return {
            node,
            transform,
            graphics
          };
        }

        drawPanel(graphics, width, height, color, raised) {
          var halfWidth = width * 0.5;
          var halfHeight = height * 0.5;
          graphics.clear();
          graphics.fillColor = color;
          graphics.rect(-halfWidth, -halfHeight, width, height);
          graphics.fill();
          graphics.lineWidth = 2;

          if (raised) {
            graphics.strokeColor = (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
              error: Error()
            }), MineStyle) : MineStyle).coveredHighlight;
            graphics.moveTo(-halfWidth + 1, -halfHeight + 1);
            graphics.lineTo(-halfWidth + 1, halfHeight - 1);
            graphics.lineTo(halfWidth - 1, halfHeight - 1);
            graphics.stroke();
            graphics.strokeColor = (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
              error: Error()
            }), MineStyle) : MineStyle).panelShadow;
            graphics.moveTo(-halfWidth + 1, -halfHeight + 1);
            graphics.lineTo(halfWidth - 1, -halfHeight + 1);
            graphics.lineTo(halfWidth - 1, halfHeight - 1);
            graphics.stroke();
          } else {
            graphics.strokeColor = (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
              error: Error()
            }), MineStyle) : MineStyle).borderDark;
            graphics.rect(-halfWidth, -halfHeight, width, height);
            graphics.stroke();
          }
        }

        installWebContextMenuProtection() {
          if (typeof document === 'undefined') {
            return;
          }

          var canvas = document.querySelector('canvas');

          if (canvas !== null) {
            this.contextMenuTarget = canvas;
            canvas.addEventListener('contextmenu', this.preventContextMenu);
          }
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "debugMode", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "showMinesInDebug", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=760a88455929a090eb7a017c483e91b6e5334f66.js.map