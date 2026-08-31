System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Color, MineDifficulty, _crd, DIFFICULTY_CONFIG, MineStyle;

  function _reportPossibleCrUseOfMineDifficulty(extras) {
    _reporterNs.report("MineDifficulty", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMineGameConfig(extras) {
    _reporterNs.report("MineGameConfig", "./MineGameTypes", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      Color = _cc.Color;
    }, function (_unresolved_2) {
      MineDifficulty = _unresolved_2.MineDifficulty;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "f999bpg71RLMqOmrV0Uo638", "MineGameConfig", undefined);

      __checkObsolete__(['Color']);

      _export("DIFFICULTY_CONFIG", DIFFICULTY_CONFIG = {
        [(_crd && MineDifficulty === void 0 ? (_reportPossibleCrUseOfMineDifficulty({
          error: Error()
        }), MineDifficulty) : MineDifficulty).Beginner]: {
          difficulty: (_crd && MineDifficulty === void 0 ? (_reportPossibleCrUseOfMineDifficulty({
            error: Error()
          }), MineDifficulty) : MineDifficulty).Beginner,
          title: 'Beginner  9 x 9 / 10',
          rows: 9,
          cols: 9,
          mineCount: 10,
          // Portrait touch layout: larger cells where the board has room for them.
          cellSize: 46
        },
        [(_crd && MineDifficulty === void 0 ? (_reportPossibleCrUseOfMineDifficulty({
          error: Error()
        }), MineDifficulty) : MineDifficulty).Intermediate]: {
          difficulty: (_crd && MineDifficulty === void 0 ? (_reportPossibleCrUseOfMineDifficulty({
            error: Error()
          }), MineDifficulty) : MineDifficulty).Intermediate,
          title: 'Intermediate  16 x 16 / 40',
          rows: 16,
          cols: 16,
          mineCount: 40,
          cellSize: 38
        },
        [(_crd && MineDifficulty === void 0 ? (_reportPossibleCrUseOfMineDifficulty({
          error: Error()
        }), MineDifficulty) : MineDifficulty).Expert]: {
          difficulty: (_crd && MineDifficulty === void 0 ? (_reportPossibleCrUseOfMineDifficulty({
            error: Error()
          }), MineDifficulty) : MineDifficulty).Expert,
          title: 'Expert  16 x 30 / 99',
          rows: 16,
          cols: 30,
          mineCount: 99,
          // 30 columns must fit a 750-wide portrait design without scrolling.
          cellSize: 22
        }
      });
      /** Centralised Windows-inspired palette and layout constants. */


      _export("MineStyle", MineStyle = {
        canvasBackground: new Color(42, 55, 73, 255),
        windowBackground: new Color(192, 192, 192, 255),
        panelLight: new Color(238, 238, 238, 255),
        panelShadow: new Color(105, 105, 105, 255),
        covered: new Color(198, 198, 198, 255),
        coveredHighlight: new Color(255, 255, 255, 255),
        coveredShadow: new Color(120, 120, 120, 255),
        opened: new Color(218, 218, 218, 255),
        borderDark: new Color(75, 75, 75, 255),
        digitPanel: new Color(36, 18, 18, 255),
        digitText: new Color(255, 55, 55, 255),
        hintSafe: new Color(58, 175, 85, 255),
        hintMine: new Color(218, 58, 58, 255),
        hintRisk: new Color(228, 184, 37, 255),
        exploded: new Color(231, 74, 65, 255),
        wrongFlag: new Color(244, 156, 156, 255),
        mine: new Color(47, 47, 47, 255),
        flag: new Color(210, 30, 30, 255),
        textDark: new Color(38, 38, 38, 255),
        textLight: new Color(245, 245, 245, 255),
        numberColors: [new Color(0, 0, 0, 255), new Color(30, 62, 201, 255), new Color(25, 128, 50, 255), new Color(210, 35, 36, 255), new Color(27, 24, 128, 255), new Color(130, 24, 24, 255), new Color(20, 129, 131, 255), new Color(0, 0, 0, 255), new Color(118, 118, 118, 255)],
        boardPadding: 12,
        mobileDesignWidth: 750,
        mobileDesignHeight: 1334,
        mobileWindowInset: 12,
        mobileTopPanelHeight: 74,
        mobileButtonHeight: 48,
        mobileHintPanelHeight: 106
      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=221b47452fec45408179627f45864e81d045617a.js.map