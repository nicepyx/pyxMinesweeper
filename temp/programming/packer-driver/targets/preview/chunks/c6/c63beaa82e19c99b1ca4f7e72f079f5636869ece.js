System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Node, UITransform, Vec3, MineCell, HintType, MineCellState, MineCellVisualState, _dec, _class, _crd, ccclass, MineBoard;

  function _reportPossibleCrUseOfMineCell(extras) {
    _reporterNs.report("MineCell", "./MineCell", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMineCellCallbacks(extras) {
    _reporterNs.report("MineCellCallbacks", "./MineCell", _context.meta, extras);
  }

  function _reportPossibleCrUseOfFlagResult(extras) {
    _reporterNs.report("FlagResult", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfHintType(extras) {
    _reporterNs.report("HintType", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMineCellData(extras) {
    _reporterNs.report("MineCellData", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMineCellState(extras) {
    _reporterNs.report("MineCellState", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMineCellVisualState(extras) {
    _reporterNs.report("MineCellVisualState", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMineGameConfig(extras) {
    _reporterNs.report("MineGameConfig", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfOpenResult(extras) {
    _reporterNs.report("OpenResult", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfVisibleMineCell(extras) {
    _reporterNs.report("VisibleMineCell", "./MineGameTypes", _context.meta, extras);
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
      Node = _cc.Node;
      UITransform = _cc.UITransform;
      Vec3 = _cc.Vec3;
    }, function (_unresolved_2) {
      MineCell = _unresolved_2.MineCell;
    }, function (_unresolved_3) {
      HintType = _unresolved_3.HintType;
      MineCellState = _unresolved_3.MineCellState;
      MineCellVisualState = _unresolved_3.MineCellVisualState;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "45385lNqeVD96KOCi67rppz", "MineBoard", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'UITransform', 'Vec3']);

      ({
        ccclass
      } = _decorator);
      /**
       * Board model and board presenter. Its mutation methods return small results so the
       * game controller, rather than a cell view, decides timer and win/loss state.
       */

      _export("MineBoard", MineBoard = (_dec = ccclass('MineBoard'), _dec(_class = class MineBoard extends Component {
        constructor() {
          super(...arguments);
          this.config = null;
          this.cells = [];
          this.cellViews = [];
          this.mineGenerated = false;
          this.openedCount = 0;
          this.flagCount = 0;
          this.hintIndex = -1;
          this.hintType = (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
            error: Error()
          }), HintType) : HintType).None;
          this.specialVisuals = new Map();
          this.debugMinesVisible = false;
          this.inputEnabled = true;

          /** Controller-owned callbacks; assigned by MineSweeperGame after dynamic creation. */
          this.onCellLeftClick = null;
          this.onCellRightClick = null;
          this.onCellDoubleClick = null;
          this.onCellPressChanged = null;
        }

        createNewBoard(config) {
          var _this$getComponent;

          this.destroyCurrentViews();
          this.config = config;
          this.cells = [];
          this.cellViews = [];
          this.mineGenerated = false;
          this.openedCount = 0;
          this.flagCount = 0;
          this.hintIndex = -1;
          this.hintType = (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
            error: Error()
          }), HintType) : HintType).None;
          this.specialVisuals.clear();
          this.inputEnabled = true;
          var transform = (_this$getComponent = this.getComponent(UITransform)) != null ? _this$getComponent : this.addComponent(UITransform);
          transform.setContentSize(config.cols * config.cellSize, config.rows * config.cellSize);

          for (var row = 0; row < config.rows; row += 1) {
            for (var col = 0; col < config.cols; col += 1) {
              var _index = this.toIndex(row, col);

              var data = {
                index: _index,
                row,
                col,
                isMine: false,
                aroundMineCount: 0,
                state: (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
                  error: Error()
                }), MineCellState) : MineCellState).Covered
              };
              this.cells.push(data);
              var cellNode = new Node("Cell_" + row + "_" + col);
              cellNode.parent = this.node;
              var cellTransform = cellNode.addComponent(UITransform);
              cellTransform.setContentSize(config.cellSize, config.cellSize);
              cellNode.setPosition(new Vec3(-config.cols * config.cellSize * 0.5 + (col + 0.5) * config.cellSize, config.rows * config.cellSize * 0.5 - (row + 0.5) * config.cellSize, 0));
              var view = cellNode.addComponent(_crd && MineCell === void 0 ? (_reportPossibleCrUseOfMineCell({
                error: Error()
              }), MineCell) : MineCell);
              view.initialise(data, config.cellSize, this.createCellCallbacks());
              this.cellViews.push(view);
            }
          }
        }

        getConfig() {
          if (this.config === null) {
            throw new Error('MineBoard has not been initialised.');
          }

          return this.config;
        }

        getCell(row, col) {
          var _this$cells$this$toIn;

          if (this.config === null || row < 0 || col < 0 || row >= this.config.rows || col >= this.config.cols) {
            return null;
          }

          return (_this$cells$this$toIn = this.cells[this.toIndex(row, col)]) != null ? _this$cells$this$toIn : null;
        }

        getNeighbors(index) {
          var cell = this.cells[index];

          if (cell === undefined || this.config === null) {
            return [];
          }

          var neighbors = [];

          for (var rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
            for (var colOffset = -1; colOffset <= 1; colOffset += 1) {
              if (rowOffset === 0 && colOffset === 0) {
                continue;
              }

              var neighbor = this.getCell(cell.row + rowOffset, cell.col + colOffset);

              if (neighbor !== null) {
                neighbors.push(neighbor.index);
              }
            }
          }

          return neighbors;
        }

        openCell(index) {
          var cell = this.cells[index];

          if (cell === undefined || cell.state !== (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
            error: Error()
          }), MineCellState) : MineCellState).Covered) {
            return this.emptyOpenResult();
          }

          var firstOpen = !this.mineGenerated;

          if (firstOpen) {
            this.placeMinesAfterFirstOpen(index);
          }

          if (cell.isMine) {
            return {
              openedIndices: [],
              firstOpen,
              hitMine: true,
              explodedIndex: index
            };
          }

          var openedIndices = [];
          this.openSafeRegion(index, openedIndices);
          this.refreshCells(openedIndices);
          return {
            openedIndices,
            firstOpen,
            hitMine: false,
            explodedIndex: -1
          };
        }
        /** Classic double-click/chord action for an opened numbered cell. */


        chordOpen(index) {
          var cell = this.cells[index];

          if (cell === undefined || cell.state !== (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
            error: Error()
          }), MineCellState) : MineCellState).Opened || cell.aroundMineCount <= 0) {
            return this.emptyOpenResult();
          }

          var neighbors = this.getNeighbors(index);
          var flaggedCount = neighbors.filter(neighborIndex => this.cells[neighborIndex].state === (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
            error: Error()
          }), MineCellState) : MineCellState).Flagged).length;

          if (flaggedCount !== cell.aroundMineCount) {
            return this.emptyOpenResult();
          }

          var openedIndices = [];

          for (var neighborIndex of neighbors) {
            var neighbor = this.cells[neighborIndex];

            if (neighbor.state !== (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
              error: Error()
            }), MineCellState) : MineCellState).Covered) {
              continue;
            }

            if (neighbor.isMine) {
              return {
                openedIndices,
                firstOpen: false,
                hitMine: true,
                explodedIndex: neighborIndex
              };
            }

            this.openSafeRegion(neighborIndex, openedIndices);
          }

          this.refreshCells(openedIndices);
          return {
            openedIndices,
            firstOpen: false,
            hitMine: false,
            explodedIndex: -1
          };
        }

        toggleFlag(index) {
          var cell = this.cells[index];

          if (cell === undefined || cell.state === (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
            error: Error()
          }), MineCellState) : MineCellState).Opened) {
            return {
              changed: false,
              flagCount: this.flagCount
            };
          }

          if (cell.state === (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
            error: Error()
          }), MineCellState) : MineCellState).Covered) {
            cell.state = (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
              error: Error()
            }), MineCellState) : MineCellState).Flagged;
            this.flagCount += 1;
          } else {
            cell.state = (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
              error: Error()
            }), MineCellState) : MineCellState).Covered;
            this.flagCount -= 1;
          }

          this.refreshCell(index);
          return {
            changed: true,
            flagCount: this.flagCount
          };
        }

        isWin() {
          return this.config !== null && this.openedCount === this.cells.length - this.config.mineCount;
        }

        revealFailure(explodedIndex) {
          this.specialVisuals.clear();

          for (var cell of this.cells) {
            if (cell.isMine) {
              this.specialVisuals.set(cell.index, cell.index === explodedIndex ? (_crd && MineCellVisualState === void 0 ? (_reportPossibleCrUseOfMineCellVisualState({
                error: Error()
              }), MineCellVisualState) : MineCellVisualState).ExplodedMine : (_crd && MineCellVisualState === void 0 ? (_reportPossibleCrUseOfMineCellVisualState({
                error: Error()
              }), MineCellVisualState) : MineCellVisualState).Mine);
            } else if (cell.state === (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
              error: Error()
            }), MineCellState) : MineCellState).Flagged) {
              this.specialVisuals.set(cell.index, (_crd && MineCellVisualState === void 0 ? (_reportPossibleCrUseOfMineCellVisualState({
                error: Error()
              }), MineCellVisualState) : MineCellVisualState).WrongFlag);
            }
          }

          this.refreshAllCells();
        }

        revealVictory() {
          for (var cell of this.cells) {
            if (cell.isMine) {
              cell.state = (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
                error: Error()
              }), MineCellState) : MineCellState).Flagged;
            }
          }

          this.flagCount = this.getConfig().mineCount;
          this.refreshAllCells();
        }

        setHint(index, hintType) {
          this.clearHint();

          if (this.cells[index] === undefined) {
            return;
          }

          this.hintIndex = index;
          this.hintType = hintType;
          this.refreshCell(index);
        }

        clearHint() {
          if (this.hintIndex >= 0) {
            var previousHintIndex = this.hintIndex;
            this.hintIndex = -1;
            this.hintType = (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
              error: Error()
            }), HintType) : HintType).None;
            this.refreshCell(previousHintIndex);
          }
        }

        getVisibleCells() {
          return this.cells.map(cell => ({
            index: cell.index,
            row: cell.row,
            col: cell.col,
            state: cell.state,
            aroundMineCount: cell.state === (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
              error: Error()
            }), MineCellState) : MineCellState).Opened ? cell.aroundMineCount : 0
          }));
        }

        setInputEnabled(enabled) {
          this.inputEnabled = enabled;

          for (var view of this.cellViews) {
            view.setInteractive(enabled);
          }
        }
        /** Development-only visual aid. It never changes the game model or hint inputs. */


        setDebugMinesVisible(visible) {
          this.debugMinesVisible = visible;
          this.refreshAllCells();
        }

        getMinePositionsForDebug() {
          return this.cells.filter(cell => cell.isMine).map(cell => "(" + (cell.row + 1) + "," + (cell.col + 1) + ")").join(' ');
        }

        getFlagCount() {
          return this.flagCount;
        }

        getOpenedCount() {
          return this.openedCount;
        }

        hasGeneratedMines() {
          return this.mineGenerated;
        }

        createCellCallbacks() {
          return {
            onLeftClick: index => {
              var _this$onCellLeftClick;

              return (_this$onCellLeftClick = this.onCellLeftClick) == null ? void 0 : _this$onCellLeftClick.call(this, index);
            },
            onRightClick: index => {
              var _this$onCellRightClic;

              return (_this$onCellRightClic = this.onCellRightClick) == null ? void 0 : _this$onCellRightClic.call(this, index);
            },
            onDoubleClick: index => {
              var _this$onCellDoubleCli;

              return (_this$onCellDoubleCli = this.onCellDoubleClick) == null ? void 0 : _this$onCellDoubleCli.call(this, index);
            },
            onPressChanged: pressed => {
              var _this$onCellPressChan;

              return (_this$onCellPressChan = this.onCellPressChanged) == null ? void 0 : _this$onCellPressChan.call(this, pressed);
            }
          };
        }

        placeMinesAfterFirstOpen(safeIndex) {
          var config = this.getConfig();
          var safeArea = new Set([safeIndex, ...this.getNeighbors(safeIndex)]);
          var candidates = [];

          for (var cell of this.cells) {
            if (!safeArea.has(cell.index)) {
              candidates.push(cell.index);
            }
          }

          if (config.mineCount > candidates.length) {
            throw new Error("Mine count " + config.mineCount + " does not fit outside the first-click safe area.");
          } // Fisher-Yates gives unique mine locations without retry loops or duplicate checks.


          for (var _index2 = candidates.length - 1; _index2 > 0; _index2 -= 1) {
            var swapIndex = Math.floor(Math.random() * (_index2 + 1));
            var temporary = candidates[_index2];
            candidates[_index2] = candidates[swapIndex];
            candidates[swapIndex] = temporary;
          }

          for (var _index3 = 0; _index3 < config.mineCount; _index3 += 1) {
            this.cells[candidates[_index3]].isMine = true;
          }

          for (var _cell of this.cells) {
            if (!_cell.isMine) {
              _cell.aroundMineCount = this.getNeighbors(_cell.index).filter(neighborIndex => this.cells[neighborIndex].isMine).length;
            }
          }

          this.mineGenerated = true;
        }
        /** Iterative BFS avoids recursion limits on larger boards. */


        openSafeRegion(startIndex, openedIndices) {
          var queue = [startIndex];
          var queued = new Set([startIndex]);

          for (var queueIndex = 0; queueIndex < queue.length; queueIndex += 1) {
            var currentIndex = queue[queueIndex];
            var cell = this.cells[currentIndex];

            if (cell.state !== (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
              error: Error()
            }), MineCellState) : MineCellState).Covered || cell.isMine) {
              continue;
            }

            cell.state = (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
              error: Error()
            }), MineCellState) : MineCellState).Opened;
            this.openedCount += 1;
            openedIndices.push(currentIndex);

            if (cell.aroundMineCount !== 0) {
              continue;
            }

            for (var neighborIndex of this.getNeighbors(currentIndex)) {
              var neighbor = this.cells[neighborIndex];

              if (neighbor.state === (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
                error: Error()
              }), MineCellState) : MineCellState).Covered && !neighbor.isMine && !queued.has(neighborIndex)) {
                queued.add(neighborIndex);
                queue.push(neighborIndex);
              }
            }
          }
        }

        refreshAllCells() {
          for (var _index4 = 0; _index4 < this.cells.length; _index4 += 1) {
            this.refreshCell(_index4);
          }
        }

        refreshCells(indices) {
          for (var _index5 of indices) {
            this.refreshCell(_index5);
          }
        }

        refreshCell(index) {
          var _this$specialVisuals$;

          var data = this.cells[index];
          var view = this.cellViews[index];

          if (data === undefined || view === undefined) {
            return;
          }

          view.render(data, index === this.hintIndex ? this.hintType : (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
            error: Error()
          }), HintType) : HintType).None, (_this$specialVisuals$ = this.specialVisuals.get(index)) != null ? _this$specialVisuals$ : null, this.debugMinesVisible && this.inputEnabled);
        }

        destroyCurrentViews() {
          for (var child of [...this.node.children]) {
            child.destroy();
          }

          this.node.removeAllChildren();
        }

        toIndex(row, col) {
          if (this.config === null) {
            return 0;
          }

          return row * this.config.cols + col;
        }

        emptyOpenResult() {
          return {
            openedIndices: [],
            firstOpen: false,
            hitMine: false,
            explodedIndex: -1
          };
        }

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=c63beaa82e19c99b1ca4f7e72f079f5636869ece.js.map