System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, HintType, MineCellVisualState, MineSweeperVisualAssets, _class, _crd, FRAME_KEYS;

  function _reportPossibleCrUseOfHintType(extras) {
    _reporterNs.report("HintType", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMineCellVisualState(extras) {
    _reporterNs.report("MineCellVisualState", "./MineGameTypes", _context.meta, extras);
  }

  _export("MineSweeperVisualAssets", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
    }, function (_unresolved_2) {
      HintType = _unresolved_2.HintType;
      MineCellVisualState = _unresolved_2.MineCellVisualState;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "f3aadNfb99FwragOwHYpL6m", "MineSweeperVisualAssets", undefined);

      __checkObsolete__(['SpriteFrame']);

      FRAME_KEYS = ['cellCovered', 'cellPressed', 'cellOpened', 'cellFlag', 'cellMine', 'cellExploded', 'cellWrongFlag', 'faceNormal', 'faceWin', 'faceFail', 'hintSafe', 'hintMine', 'hintRisk'];

      /**
       * Registry for frames explicitly referenced by LoadingScene. Scene dependencies
       * are collected by both Editor Preview and Android builds, unlike a dynamically
       * constructed string path that a generated resource bundle can omit.
       */
      _export("MineSweeperVisualAssets", MineSweeperVisualAssets = class MineSweeperVisualAssets {
        constructor() {
          this.frames = new Map();
        }

        install(frames) {
          if (frames.length !== FRAME_KEYS.length) {
            throw new Error("Expected " + FRAME_KEYS.length + " Minesweeper sprite frames, but received " + frames.length + ".");
          }

          this.frames.clear();

          for (var index = 0; index < FRAME_KEYS.length; index += 1) {
            var frame = frames[index];

            if (frame === null || frame === undefined) {
              throw new Error("Minesweeper sprite frame '" + FRAME_KEYS[index] + "' is missing.");
            }

            this.frames.set(FRAME_KEYS[index], frame);
          }
        }

        isReady() {
          return this.frames.size === FRAME_KEYS.length;
        }

        getCellFrame(state) {
          switch (state) {
            case (_crd && MineCellVisualState === void 0 ? (_reportPossibleCrUseOfMineCellVisualState({
              error: Error()
            }), MineCellVisualState) : MineCellVisualState).Covered:
              return this.get('cellCovered');

            case (_crd && MineCellVisualState === void 0 ? (_reportPossibleCrUseOfMineCellVisualState({
              error: Error()
            }), MineCellVisualState) : MineCellVisualState).Pressed:
              return this.get('cellPressed');

            case (_crd && MineCellVisualState === void 0 ? (_reportPossibleCrUseOfMineCellVisualState({
              error: Error()
            }), MineCellVisualState) : MineCellVisualState).Opened:
              return this.get('cellOpened');

            case (_crd && MineCellVisualState === void 0 ? (_reportPossibleCrUseOfMineCellVisualState({
              error: Error()
            }), MineCellVisualState) : MineCellVisualState).Flagged:
              return this.get('cellFlag');

            case (_crd && MineCellVisualState === void 0 ? (_reportPossibleCrUseOfMineCellVisualState({
              error: Error()
            }), MineCellVisualState) : MineCellVisualState).Mine:
              return this.get('cellMine');

            case (_crd && MineCellVisualState === void 0 ? (_reportPossibleCrUseOfMineCellVisualState({
              error: Error()
            }), MineCellVisualState) : MineCellVisualState).ExplodedMine:
              return this.get('cellExploded');

            case (_crd && MineCellVisualState === void 0 ? (_reportPossibleCrUseOfMineCellVisualState({
              error: Error()
            }), MineCellVisualState) : MineCellVisualState).WrongFlag:
              return this.get('cellWrongFlag');

            default:
              return null;
          }
        }

        getHintFrame(type) {
          switch (type) {
            case (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
              error: Error()
            }), HintType) : HintType).Safe:
              return this.get('hintSafe');

            case (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
              error: Error()
            }), HintType) : HintType).Mine:
              return this.get('hintMine');

            case (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
              error: Error()
            }), HintType) : HintType).Risk:
              return this.get('hintRisk');

            default:
              return null;
          }
        }

        getFaceFrame(state) {
          switch (state) {
            case 'win':
              return this.get('faceWin');

            case 'fail':
              return this.get('faceFail');

            default:
              return this.get('faceNormal');
          }
        }

        get(key) {
          var _this$frames$get;

          return (_this$frames$get = this.frames.get(key)) != null ? _this$frames$get : null;
        }

      });

      _class = MineSweeperVisualAssets;
      MineSweeperVisualAssets.shared = new _class();

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=ff598a4b6db6ac6bf63c1693a6e00ba2e6ff41aa.js.map