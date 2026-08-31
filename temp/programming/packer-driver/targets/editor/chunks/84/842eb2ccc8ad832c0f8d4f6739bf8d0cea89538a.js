System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, EventMouse, Label, Node, Sprite, UITransform, MineStyle, HintType, MineCellState, MineCellVisualState, MineSweeperVisualAssets, _dec, _class, _crd, ccclass, DOUBLE_CLICK_INTERVAL_MS, LONG_PRESS_SECONDS, MineCell;

  function _reportPossibleCrUseOfMineStyle(extras) {
    _reporterNs.report("MineStyle", "./MineGameConfig", _context.meta, extras);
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

  function _reportPossibleCrUseOfMineSweeperVisualAssets(extras) {
    _reporterNs.report("MineSweeperVisualAssets", "./MineSweeperVisualAssets", _context.meta, extras);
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
      Label = _cc.Label;
      Node = _cc.Node;
      Sprite = _cc.Sprite;
      UITransform = _cc.UITransform;
    }, function (_unresolved_2) {
      MineStyle = _unresolved_2.MineStyle;
    }, function (_unresolved_3) {
      HintType = _unresolved_3.HintType;
      MineCellState = _unresolved_3.MineCellState;
      MineCellVisualState = _unresolved_3.MineCellVisualState;
    }, function (_unresolved_4) {
      MineSweeperVisualAssets = _unresolved_4.MineSweeperVisualAssets;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "5e741UjpFtGIbWYNYvDB23i", "MineCell", undefined);

      __checkObsolete__(['_decorator', 'Component', 'EventMouse', 'EventTouch', 'Label', 'Node', 'Sprite', 'UITransform']);

      ({
        ccclass
      } = _decorator);
      DOUBLE_CLICK_INTERVAL_MS = 320;
      LONG_PRESS_SECONDS = 0.45;

      /** Presentation and mouse-input layer for one grid square. It owns no board rules. */
      _export("MineCell", MineCell = (_dec = ccclass('MineCell'), _dec(_class = class MineCell extends Component {
        constructor(...args) {
          super(...args);
          this.cellSprite = null;
          this.hintSprite = null;
          this.label = null;
          this.uiTransform = null;
          this.callbacks = null;
          this.cellData = null;
          this.hintType = (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
            error: Error()
          }), HintType) : HintType).None;
          this.visualOverride = null;
          this.isPressed = false;
          this.interactive = true;
          this.debugMineVisible = false;
          this.lastLeftReleaseTime = -DOUBLE_CLICK_INTERVAL_MS;
          this.isLongPressTriggered = false;
          this.isTouchTracking = false;
        }

        initialise(data, size, callbacks) {
          var _this$getComponent;

          this.cellData = data;
          this.callbacks = callbacks;
          this.uiTransform = (_this$getComponent = this.getComponent(UITransform)) != null ? _this$getComponent : this.addComponent(UITransform);
          this.uiTransform.setContentSize(size, size);
          this.createVisualSprites(size);
          const textNode = new Node('Value');
          textNode.parent = this.node;
          textNode.addComponent(UITransform).setContentSize(size, size);
          this.label = textNode.addComponent(Label);
          this.label.fontSize = Math.max(15, Math.floor(size * 0.58));
          this.label.lineHeight = size;
          this.label.isBold = true;
          this.node.on(Node.EventType.MOUSE_DOWN, this.onMouseDown, this);
          this.node.on(Node.EventType.MOUSE_UP, this.onMouseUp, this);
          this.node.on(Node.EventType.MOUSE_LEAVE, this.onMouseLeave, this);
          this.node.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
          this.node.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
          this.node.on(Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
          this.redraw();
        }

        setInteractive(interactive) {
          this.interactive = interactive;

          if (!interactive) {
            this.isTouchTracking = false;
            this.unschedule(this.triggerLongPress);
            this.setPressed(false);
          }
        }

        render(data, hintType, visualOverride, debugMineVisible) {
          this.cellData = data;
          this.hintType = hintType;
          this.visualOverride = visualOverride;
          this.debugMineVisible = debugMineVisible;

          if (data.state !== (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
            error: Error()
          }), MineCellState) : MineCellState).Covered) {
            this.isPressed = false;
          }

          this.redraw();
        }

        setPressed(pressed) {
          if (this.isPressed === pressed) {
            return;
          }

          this.isPressed = pressed;
          this.redraw();
        }

        onDestroy() {
          this.node.off(Node.EventType.MOUSE_DOWN, this.onMouseDown, this);
          this.node.off(Node.EventType.MOUSE_UP, this.onMouseUp, this);
          this.node.off(Node.EventType.MOUSE_LEAVE, this.onMouseLeave, this);
          this.node.off(Node.EventType.TOUCH_START, this.onTouchStart, this);
          this.node.off(Node.EventType.TOUCH_END, this.onTouchEnd, this);
          this.node.off(Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
          this.unschedule(this.triggerLongPress);
          this.callbacks = null;
          this.cellData = null;
        }

        onMouseDown(event) {
          if (!this.interactive || this.cellData === null || event.getButton() !== EventMouse.BUTTON_LEFT) {
            return;
          }

          if (this.cellData.state === (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
            error: Error()
          }), MineCellState) : MineCellState).Covered) {
            var _this$callbacks;

            this.setPressed(true);
            (_this$callbacks = this.callbacks) == null || _this$callbacks.onPressChanged(true);
          }
        }

        onMouseUp(event) {
          if (this.cellData === null) {
            return;
          }

          const button = event.getButton();
          const wasPressed = this.isPressed;

          if (button === EventMouse.BUTTON_LEFT && wasPressed) {
            var _this$callbacks2;

            this.setPressed(false);
            (_this$callbacks2 = this.callbacks) == null || _this$callbacks2.onPressChanged(false);
          }

          if (!this.interactive) {
            return;
          }

          if (button === EventMouse.BUTTON_RIGHT) {
            var _this$callbacks3;

            (_this$callbacks3 = this.callbacks) == null || _this$callbacks3.onRightClick(this.cellData.index);
            return;
          }

          if (button !== EventMouse.BUTTON_LEFT) {
            return;
          }

          if (this.cellData.state === (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
            error: Error()
          }), MineCellState) : MineCellState).Opened && this.cellData.aroundMineCount > 0) {
            const now = Date.now();
            const isDoubleClick = now - this.lastLeftReleaseTime <= DOUBLE_CLICK_INTERVAL_MS;
            this.lastLeftReleaseTime = now;

            if (isDoubleClick) {
              var _this$callbacks4;

              (_this$callbacks4 = this.callbacks) == null || _this$callbacks4.onDoubleClick(this.cellData.index);
            }

            return;
          }

          if (wasPressed) {
            var _this$callbacks5;

            (_this$callbacks5 = this.callbacks) == null || _this$callbacks5.onLeftClick(this.cellData.index);
          }
        }

        onMouseLeave() {
          if (this.isPressed) {
            var _this$callbacks6;

            this.setPressed(false);
            (_this$callbacks6 = this.callbacks) == null || _this$callbacks6.onPressChanged(false);
          }
        }
        /** Mobile controls: tap opens, 0.45-second press toggles a flag, double tap chords a number. */


        onTouchStart(_event) {
          if (!this.interactive || this.cellData === null || this.cellData.state === (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
            error: Error()
          }), MineCellState) : MineCellState).Opened) {
            return;
          }

          this.isTouchTracking = true;
          this.isLongPressTriggered = false;

          if (this.cellData.state === (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
            error: Error()
          }), MineCellState) : MineCellState).Covered) {
            var _this$callbacks7;

            this.setPressed(true);
            (_this$callbacks7 = this.callbacks) == null || _this$callbacks7.onPressChanged(true);
          }

          this.scheduleOnce(this.triggerLongPress, LONG_PRESS_SECONDS);
        }

        onTouchEnd(_event) {
          this.unschedule(this.triggerLongPress);
          const wasTracking = this.isTouchTracking;
          this.isTouchTracking = false;
          const wasPressed = this.isPressed;

          if (wasPressed) {
            var _this$callbacks8;

            this.setPressed(false);
            (_this$callbacks8 = this.callbacks) == null || _this$callbacks8.onPressChanged(false);
          }

          if (!this.interactive || this.cellData === null || this.isLongPressTriggered) {
            return;
          }

          this.handleTouchTap(wasPressed || !wasTracking);
        }

        onTouchCancel(_event) {
          this.unschedule(this.triggerLongPress);
          this.isTouchTracking = false;

          if (this.isPressed) {
            var _this$callbacks9;

            this.setPressed(false);
            (_this$callbacks9 = this.callbacks) == null || _this$callbacks9.onPressChanged(false);
          }
        }

        triggerLongPress() {
          var _this$callbacks10, _this$callbacks11;

          if (!this.interactive || this.cellData === null || this.cellData.state === (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
            error: Error()
          }), MineCellState) : MineCellState).Opened || !this.isTouchTracking) {
            return;
          }

          this.isLongPressTriggered = true;
          this.setPressed(false);
          (_this$callbacks10 = this.callbacks) == null || _this$callbacks10.onPressChanged(false);
          (_this$callbacks11 = this.callbacks) == null || _this$callbacks11.onRightClick(this.cellData.index);
        }

        handleTouchTap(wasPressed) {
          if (this.cellData === null) {
            return;
          }

          if (this.cellData.state === (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
            error: Error()
          }), MineCellState) : MineCellState).Opened && this.cellData.aroundMineCount > 0) {
            const now = Date.now();
            const isDoubleTap = now - this.lastLeftReleaseTime <= DOUBLE_CLICK_INTERVAL_MS;
            this.lastLeftReleaseTime = now;

            if (isDoubleTap) {
              var _this$callbacks12;

              (_this$callbacks12 = this.callbacks) == null || _this$callbacks12.onDoubleClick(this.cellData.index);
            }

            return;
          }

          if (wasPressed) {
            var _this$callbacks13;

            (_this$callbacks13 = this.callbacks) == null || _this$callbacks13.onLeftClick(this.cellData.index);
          }
        }

        redraw() {
          if (this.cellSprite === null || this.hintSprite === null || this.label === null || this.cellData === null) {
            return;
          }

          const visualState = this.getVisualState();
          const spriteState = this.debugMineVisible && this.cellData.isMine && visualState === (_crd && MineCellVisualState === void 0 ? (_reportPossibleCrUseOfMineCellVisualState({
            error: Error()
          }), MineCellVisualState) : MineCellVisualState).Covered ? (_crd && MineCellVisualState === void 0 ? (_reportPossibleCrUseOfMineCellVisualState({
            error: Error()
          }), MineCellVisualState) : MineCellVisualState).Mine : visualState;
          this.cellSprite.spriteFrame = (_crd && MineSweeperVisualAssets === void 0 ? (_reportPossibleCrUseOfMineSweeperVisualAssets({
            error: Error()
          }), MineSweeperVisualAssets) : MineSweeperVisualAssets).shared.getCellFrame(spriteState);
          this.label.string = '';
          this.label.color = (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
            error: Error()
          }), MineStyle) : MineStyle).textDark;

          if (visualState === (_crd && MineCellVisualState === void 0 ? (_reportPossibleCrUseOfMineCellVisualState({
            error: Error()
          }), MineCellVisualState) : MineCellVisualState).Opened && this.cellData.aroundMineCount > 0) {
            this.label.string = this.cellData.aroundMineCount.toString();
            this.label.color = (_crd && MineStyle === void 0 ? (_reportPossibleCrUseOfMineStyle({
              error: Error()
            }), MineStyle) : MineStyle).numberColors[this.cellData.aroundMineCount];
          }

          const hintFrame = (_crd && MineSweeperVisualAssets === void 0 ? (_reportPossibleCrUseOfMineSweeperVisualAssets({
            error: Error()
          }), MineSweeperVisualAssets) : MineSweeperVisualAssets).shared.getHintFrame(this.hintType);
          this.hintSprite.spriteFrame = hintFrame;
          this.hintSprite.node.active = hintFrame !== null;
        }

        createVisualSprites(size) {
          const cellSpriteNode = new Node('CellSprite');
          cellSpriteNode.parent = this.node;
          cellSpriteNode.addComponent(UITransform).setContentSize(size, size);
          this.cellSprite = cellSpriteNode.addComponent(Sprite);
          this.cellSprite.sizeMode = Sprite.SizeMode.CUSTOM;
          const hintSpriteNode = new Node('HintSprite');
          hintSpriteNode.parent = this.node;
          hintSpriteNode.addComponent(UITransform).setContentSize(size, size);
          this.hintSprite = hintSpriteNode.addComponent(Sprite);
          this.hintSprite.sizeMode = Sprite.SizeMode.CUSTOM;
          hintSpriteNode.active = false;
        }

        getVisualState() {
          if (this.visualOverride !== null) {
            return this.visualOverride;
          }

          if (this.cellData === null) {
            return (_crd && MineCellVisualState === void 0 ? (_reportPossibleCrUseOfMineCellVisualState({
              error: Error()
            }), MineCellVisualState) : MineCellVisualState).Covered;
          }

          if (this.isPressed && this.cellData.state === (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
            error: Error()
          }), MineCellState) : MineCellState).Covered) {
            return (_crd && MineCellVisualState === void 0 ? (_reportPossibleCrUseOfMineCellVisualState({
              error: Error()
            }), MineCellVisualState) : MineCellVisualState).Pressed;
          }

          switch (this.cellData.state) {
            case (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
              error: Error()
            }), MineCellState) : MineCellState).Opened:
              return (_crd && MineCellVisualState === void 0 ? (_reportPossibleCrUseOfMineCellVisualState({
                error: Error()
              }), MineCellVisualState) : MineCellVisualState).Opened;

            case (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
              error: Error()
            }), MineCellState) : MineCellState).Flagged:
              return (_crd && MineCellVisualState === void 0 ? (_reportPossibleCrUseOfMineCellVisualState({
                error: Error()
              }), MineCellVisualState) : MineCellVisualState).Flagged;

            default:
              return (_crd && MineCellVisualState === void 0 ? (_reportPossibleCrUseOfMineCellVisualState({
                error: Error()
              }), MineCellVisualState) : MineCellVisualState).Covered;
          }
        }

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=842eb2ccc8ad832c0f8d4f6739bf8d0cea89538a.js.map