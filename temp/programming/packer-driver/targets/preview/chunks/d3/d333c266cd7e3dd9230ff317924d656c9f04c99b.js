System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, _crd, MineDifficulty, MineCellState, MineCellVisualState, GameState, HintType, HintKind;

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "5f2b1duemxJcKPhK/rudDFl", "MineGameTypes", undefined);

      /** Shared data types.  The board model intentionally has no Cocos dependencies. */
      _export("MineDifficulty", MineDifficulty = /*#__PURE__*/function (MineDifficulty) {
        MineDifficulty["Beginner"] = "Beginner";
        MineDifficulty["Intermediate"] = "Intermediate";
        MineDifficulty["Expert"] = "Expert";
        return MineDifficulty;
      }({}));

      _export("MineCellState", MineCellState = /*#__PURE__*/function (MineCellState) {
        MineCellState["Covered"] = "Covered";
        MineCellState["Opened"] = "Opened";
        MineCellState["Flagged"] = "Flagged";
        return MineCellState;
      }({}));

      _export("MineCellVisualState", MineCellVisualState = /*#__PURE__*/function (MineCellVisualState) {
        MineCellVisualState["Covered"] = "Covered";
        MineCellVisualState["Pressed"] = "Pressed";
        MineCellVisualState["Opened"] = "Opened";
        MineCellVisualState["Flagged"] = "Flagged";
        MineCellVisualState["Mine"] = "Mine";
        MineCellVisualState["ExplodedMine"] = "ExplodedMine";
        MineCellVisualState["WrongFlag"] = "WrongFlag";
        return MineCellVisualState;
      }({}));

      _export("GameState", GameState = /*#__PURE__*/function (GameState) {
        GameState["Ready"] = "Ready";
        GameState["Playing"] = "Playing";
        GameState["Success"] = "Success";
        GameState["Failed"] = "Failed";
        return GameState;
      }({}));

      _export("HintType", HintType = /*#__PURE__*/function (HintType) {
        HintType["None"] = "None";
        HintType["Safe"] = "Safe";
        HintType["Mine"] = "Mine";
        HintType["Risk"] = "Risk";
        return HintType;
      }({}));

      _export("HintKind", HintKind = /*#__PURE__*/function (HintKind) {
        HintKind["InitialSafe"] = "InitialSafe";
        HintKind["CertainSafe"] = "CertainSafe";
        HintKind["CertainMine"] = "CertainMine";
        HintKind["SubsetSafe"] = "SubsetSafe";
        HintKind["SubsetMine"] = "SubsetMine";
        HintKind["LowestRisk"] = "LowestRisk";
        HintKind["Conflict"] = "Conflict";
        HintKind["None"] = "None";
        return HintKind;
      }({}));
      /** Internal board data. MineHintSystem never receives this shape. */

      /** The only cell shape supplied to the hint system: all fields are visible to a player. */


      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=d333c266cd7e3dd9230ff317924d656c9f04c99b.js.map