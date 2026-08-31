System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Node, SpriteFrame, UITransform, MineSweeperGame, _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2, _crd, ccclass, property, LoadingScene;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfMineSweeperGame(extras) {
    _reporterNs.report("MineSweeperGame", "./minesweeper/MineSweeperGame", _context.meta, extras);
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
      SpriteFrame = _cc.SpriteFrame;
      UITransform = _cc.UITransform;
    }, function (_unresolved_2) {
      MineSweeperGame = _unresolved_2.MineSweeperGame;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "b1aafoObJJJooKeX/hcudlF", "LoadingScene", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'SpriteFrame', 'UITransform']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("LoadingScene", LoadingScene = (_dec = ccclass('LoadingScene'), _dec2 = property({
        tooltip: 'Enables board and hint-analysis diagnostics in the console.'
      }), _dec3 = property([SpriteFrame]), _dec(_class = (_class2 = class LoadingScene extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "debugMode", _descriptor, this);

          _initializerDefineProperty(this, "minesweeperFrames", _descriptor2, this);
        }

        start() {
          var _this$node$getCompone, _canvasSize$width, _canvasSize$height;

          var controllerNode = new Node('MineSweeperGame');
          controllerNode.active = false;
          controllerNode.parent = this.node;
          var canvasSize = (_this$node$getCompone = this.node.getComponent(UITransform)) == null ? void 0 : _this$node$getCompone.contentSize;
          controllerNode.addComponent(UITransform).setContentSize((_canvasSize$width = canvasSize == null ? void 0 : canvasSize.width) != null ? _canvasSize$width : 1280, (_canvasSize$height = canvasSize == null ? void 0 : canvasSize.height) != null ? _canvasSize$height : 720);
          var game = controllerNode.addComponent(_crd && MineSweeperGame === void 0 ? (_reportPossibleCrUseOfMineSweeperGame({
            error: Error()
          }), MineSweeperGame) : MineSweeperGame);
          game.debugMode = this.debugMode;
          game.setVisualFrames(this.minesweeperFrames);
          controllerNode.active = true;
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "debugMode", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "minesweeperFrames", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=14738f252d485998f0c1ff76a248dd172419a716.js.map