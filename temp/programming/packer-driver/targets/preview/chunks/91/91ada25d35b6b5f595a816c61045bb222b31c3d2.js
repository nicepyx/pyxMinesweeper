System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Color, Component, EventMouse, Graphics, JsonAsset, Label, Node, resources, UITransform, v3, Vec2, Vec3, ArrowPuzzleGeometry, ArrowPathState, _dec, _dec2, _class, _class2, _descriptor, _crd, ccclass, property, DESIGN_WIDTH, DESIGN_HEIGHT, BOARD_LINE_WIDTH, ARROW_SIZE, EXIT_SPEED, EXIT_PADDING, BOUNCE_DURATION, PICK_RADIUS, MAX_LIVES, PATH_COLORS, ArrowGameState, ArrowPuzzleGame;

  function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfArrowPuzzleGeometry(extras) {
    _reporterNs.report("ArrowPuzzleGeometry", "./ArrowPuzzleGeometry", _context.meta, extras);
  }

  function _reportPossibleCrUseOfArrowCollisionResult(extras) {
    _reporterNs.report("ArrowCollisionResult", "./ArrowPuzzleTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfArrowLevelFile(extras) {
    _reporterNs.report("ArrowLevelFile", "./ArrowPuzzleTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfArrowLevelList(extras) {
    _reporterNs.report("ArrowLevelList", "./ArrowPuzzleTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfArrowNearestPath(extras) {
    _reporterNs.report("ArrowNearestPath", "./ArrowPuzzleTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfArrowPath(extras) {
    _reporterNs.report("ArrowPath", "./ArrowPuzzleTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfArrowPathState(extras) {
    _reporterNs.report("ArrowPathState", "./ArrowPuzzleTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfArrowPoint(extras) {
    _reporterNs.report("ArrowPoint", "./ArrowPuzzleTypes", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Color = _cc.Color;
      Component = _cc.Component;
      EventMouse = _cc.EventMouse;
      Graphics = _cc.Graphics;
      JsonAsset = _cc.JsonAsset;
      Label = _cc.Label;
      Node = _cc.Node;
      resources = _cc.resources;
      UITransform = _cc.UITransform;
      v3 = _cc.v3;
      Vec2 = _cc.Vec2;
      Vec3 = _cc.Vec3;
    }, function (_unresolved_2) {
      ArrowPuzzleGeometry = _unresolved_2.ArrowPuzzleGeometry;
    }, function (_unresolved_3) {
      ArrowPathState = _unresolved_3.ArrowPathState;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "c119f/XR8NFM5YS3xYNewh5", "ArrowPuzzleGame", undefined);

      __checkObsolete__(['_decorator', 'Color', 'Component', 'EventMouse', 'EventTouch', 'Graphics', 'JsonAsset', 'Label', 'Node', 'resources', 'UITransform', 'v3', 'Vec2', 'Vec3']);

      ({
        ccclass,
        property
      } = _decorator);
      DESIGN_WIDTH = 750;
      DESIGN_HEIGHT = 1334;
      BOARD_LINE_WIDTH = 11;
      ARROW_SIZE = 24;
      EXIT_SPEED = 720;
      EXIT_PADDING = 820;
      BOUNCE_DURATION = 0.34;
      PICK_RADIUS = 28;
      MAX_LIVES = 3;
      PATH_COLORS = [new Color(255, 151, 64, 255), new Color(255, 217, 12, 255), new Color(52, 255, 100, 255), new Color(131, 231, 6, 255), new Color(255, 86, 86, 255), new Color(255, 63, 150, 255), new Color(255, 63, 150, 255), new Color(197, 95, 255, 255), new Color(177, 255, 12, 255), new Color(119, 105, 255, 255), new Color(52, 255, 251, 255), new Color(89, 167, 255, 255)];

      ArrowGameState = /*#__PURE__*/function (ArrowGameState) {
        ArrowGameState["Loading"] = "Loading";
        ArrowGameState["Playing"] = "Playing";
        ArrowGameState["Won"] = "Won";
        ArrowGameState["Lost"] = "Lost";
        return ArrowGameState;
      }(ArrowGameState || {});
      /**
       * Cocos Creator 3.8 TypeScript migration of Arrow_Puzzle's core mechanic.
       *
       * Tap a coloured line to send its arrow out along the last segment's direction.
       * A line may only leave when its forward ray has no remaining line in the way.
       * Invalid moves bounce and cost one life; removing all lines clears the level.
       */


      _export("ArrowPuzzleGame", ArrowPuzzleGame = (_dec = ccclass('ArrowPuzzleGame'), _dec2 = property({
        tooltip: 'Prints loading and collision details. No JavaScript source is used by this implementation.'
      }), _dec(_class = (_class2 = class ArrowPuzzleGame extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "debugMode", _descriptor, this);

          this.gameRoot = null;
          this.boardViewport = null;
          this.boardContent = null;
          this.boardContentTransform = null;
          this.boardGraphics = null;
          this.inputNode = null;
          this.statusLabel = null;
          this.levelLabel = null;
          this.lifeLabel = null;
          this.resetButton = null;
          this.gridButton = null;
          this.hintButton = null;
          this.nextButton = null;
          this.previousButton = null;
          this.bindings = [];
          this.levelNames = [];
          this.levelIndex = 0;
          this.paths = [];
          this.state = ArrowGameState.Loading;
          this.lives = MAX_LIVES;
          this.showGuides = false;
          this.hintIndex = -1;
          this.hintPulse = 0;
          // 关卡进入后立即完整呈现线段和箭头，避免首帧缺少可点击的尖端。
          this.drawingProgress = 1;
          this.baseScale = 1;
          this.currentScale = 1;
          this.contentPosition = new Vec3();
          this.contentWidth = 1;
          this.contentHeight = 1;
          this.gestureStartPosition = new Vec3();
          this.gestureStartScale = 1;
          this.pinchStartDistance = 1;
          this.touchStartPosition = new Vec2();
          this.touchPositions = new Map();
          this.wasGesture = false;
          this.canvasNode = null;
        }

        onLoad() {
          var _this$canvasNode;

          this.createInterface();
          this.canvasNode = this.node.parent;
          (_this$canvasNode = this.canvasNode) == null || _this$canvasNode.on(Node.EventType.SIZE_CHANGED, this.adaptToCanvas, this);
          this.loadLevelList();
        }

        update(deltaTime) {
          if (this.state === ArrowGameState.Loading) {
            return;
          }

          this.hintPulse += deltaTime;
          var requiresRedraw = this.hintIndex >= 0;

          for (var path of this.paths) {
            if (path.state === (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
              error: Error()
            }), ArrowPathState) : ArrowPathState).Exiting) {
              path.animationDistance += EXIT_SPEED * deltaTime;
              requiresRedraw = true;

              if (path.animationDistance >= path.totalLength + EXIT_PADDING) {
                path.state = (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
                  error: Error()
                }), ArrowPathState) : ArrowPathState).Out;
                requiresRedraw = true;
              }
            } else if (path.state === (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
              error: Error()
            }), ArrowPathState) : ArrowPathState).Bouncing) {
              path.bounceTime += deltaTime;
              requiresRedraw = true;

              if (path.bounceTime >= BOUNCE_DURATION) {
                path.state = (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
                  error: Error()
                }), ArrowPathState) : ArrowPathState).Idle;
              }
            }
          }

          if (requiresRedraw) {
            this.redrawBoard();
          }

          if (this.state === ArrowGameState.Playing && this.paths.length > 0 && this.paths.every(path => path.state === (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
            error: Error()
          }), ArrowPathState) : ArrowPathState).Out)) {
            this.finishLevel(true);
          }
        }

        onDestroy() {
          var _this$canvasNode2;

          (_this$canvasNode2 = this.canvasNode) == null || _this$canvasNode2.off(Node.EventType.SIZE_CHANGED, this.adaptToCanvas, this);
          this.canvasNode = null;
          this.unbindInput();

          for (var binding of this.bindings) {
            binding.node.off(Node.EventType.MOUSE_DOWN, binding.onMouseDown);
            binding.node.off(Node.EventType.MOUSE_UP, binding.onMouseUp);
            binding.node.off(Node.EventType.MOUSE_LEAVE, binding.onMouseLeave);
            binding.node.off(Node.EventType.TOUCH_START, binding.onTouchStart);
            binding.node.off(Node.EventType.TOUCH_END, binding.onTouchEnd);
            binding.node.off(Node.EventType.TOUCH_CANCEL, binding.onTouchCancel);
          }

          this.bindings = [];
        }

        createInterface() {
          this.gameRoot = new Node('ArrowPuzzleRoot');
          this.gameRoot.parent = this.node;
          this.gameRoot.addComponent(UITransform).setContentSize(DESIGN_WIDTH, DESIGN_HEIGHT);
          this.createPanel(this.gameRoot, 'Background', DESIGN_WIDTH, DESIGN_HEIGHT, new Vec3(), new Color(37, 42, 57, 255), false);
          var window = this.createPanel(this.gameRoot, 'ArrowPuzzleWindow', 726, 1310, new Vec3(), new Color(240, 242, 248, 255), true);
          this.createLabel(window.node, 'ARROW ESCAPE', 30, new Color(36, 48, 75, 255), 650, 42, new Vec3(0, 618, 0), true);
          this.levelLabel = this.createLabel(window.node, 'Loading original levels…', 17, new Color(89, 102, 128, 255), 650, 28, new Vec3(0, 582, 0), false);
          var header = this.createPanel(window.node, 'Header', 690, 82, new Vec3(0, 518, 0), new Color(255, 255, 255, 255), true);
          this.lifeLabel = this.createLabel(header.node, '', 25, new Color(232, 75, 86, 255), 190, 42, new Vec3(-220, 0, 0), true);
          this.resetButton = this.createButton(header.node, 'ResetButton', '重玩', 102, 50, new Vec3(0, 0, 0), () => this.restartLevel());
          this.hintButton = this.createButton(header.node, 'HintButton', '提示', 102, 50, new Vec3(124, 0, 0), () => this.showHint());
          this.gridButton = this.createButton(header.node, 'GuideButton', '方向线', 112, 50, new Vec3(255, 0, 0), () => this.toggleGuides());
          this.boardViewport = this.createPanel(window.node, 'BoardViewport', 690, 970, new Vec3(0, -58, 0), new Color(28, 33, 48, 255), true);
          this.createLabel(this.boardViewport.node, '点击可安全离场的箭头线条', 15, new Color(183, 194, 220, 255), 450, 24, new Vec3(0, 450, 0), false);
          this.boardContent = new Node('BoardContent');
          this.boardContent.parent = this.boardViewport.node;
          this.boardContentTransform = this.boardContent.addComponent(UITransform);
          this.boardContentTransform.setContentSize(1, 1);
          this.boardGraphics = this.boardContent.addComponent(Graphics);
          this.inputNode = new Node('TouchSurface');
          this.inputNode.parent = this.boardViewport.node;
          var inputTransform = this.inputNode.addComponent(UITransform);
          inputTransform.setContentSize(690, 920);
          inputTransform.setAnchorPoint(0.5, 0.5);
          this.inputNode.setPosition(new Vec3(0, -24, 0));
          var inputGraphics = this.inputNode.addComponent(Graphics);
          inputGraphics.fillColor = new Color(0, 0, 0, 0);
          inputGraphics.rect(-345, -460, 690, 920);
          inputGraphics.fill();
          this.bindInput();
          this.previousButton = this.createButton(window.node, 'PreviousButton', '上一关', 122, 54, new Vec3(-204, -590, 0), () => this.changeLevel(-1));
          this.nextButton = this.createButton(window.node, 'NextButton', '下一关', 122, 54, new Vec3(204, -590, 0), () => this.changeLevel(1));
          this.statusLabel = this.createLabel(window.node, '正在读取关卡数据…', 16, new Color(60, 75, 104, 255), 340, 58, new Vec3(0, -590, 0), true);
          this.updateChrome();
          this.adaptToCanvas();
        }

        loadLevelList() {
          resources.load('arrow-puzzle/config/level', JsonAsset, (error, asset) => {
            if (error !== null && error !== undefined) {
              this.showLoadError("\u65E0\u6CD5\u8BFB\u53D6\u5173\u5361\u5217\u8868\uFF1A" + this.describeLoadError(error));
              return;
            }

            if (asset === undefined || asset === null) {
              this.showLoadError('无法读取关卡列表：资源加载完成但未返回 JsonAsset。');
              return;
            }

            var levelList = asset.json;
            this.levelNames = Array.from(levelList).filter(name => typeof name === 'string' && name.length > 0);

            if (this.levelNames.length === 0) {
              this.showLoadError('关卡列表为空。请在编辑器中刷新 assets/resources/arrow-puzzle/config。');
              return;
            }

            this.loadLevel(0);
          });
        }

        loadLevel(index) {
          if (this.levelNames.length === 0) {
            return;
          }

          this.state = ArrowGameState.Loading;
          this.levelIndex = Math.max(0, Math.min(index, this.levelNames.length - 1));
          this.hintIndex = -1;
          this.setStatus('读取关卡中…', new Color(60, 75, 104, 255));
          this.updateChrome();
          var levelName = this.levelNames[this.levelIndex];
          resources.load("arrow-puzzle/config/" + levelName, JsonAsset, (error, asset) => {
            if (error !== null && error !== undefined) {
              this.showLoadError("\u65E0\u6CD5\u8BFB\u53D6 " + levelName + "\uFF1A" + this.describeLoadError(error));
              return;
            }

            if (asset === undefined || asset === null) {
              this.showLoadError("\u65E0\u6CD5\u8BFB\u53D6 " + levelName + "\uFF1A\u8D44\u6E90\u52A0\u8F7D\u5B8C\u6210\u4F46\u672A\u8FD4\u56DE JsonAsset\u3002");
              return;
            }

            this.createPaths(asset.json);
            this.state = ArrowGameState.Playing;
            this.lives = MAX_LIVES;
            this.drawingProgress = 1;
            this.showGuides = false;
            this.setStatus('找出不会先撞到其他线条的箭头。', new Color(60, 75, 104, 255));
            this.updateChrome();
            this.redrawBoard();

            if (this.debugMode) {
              console.log("[ArrowPuzzle] Loaded " + levelName + ": " + this.paths.length + " paths.");
            }
          });
        }

        createPaths(levelFile) {
          var _levelFile$MonoBehavi, _levelFile$MonoBehavi2;

          var rawPaths = (_levelFile$MonoBehavi = (_levelFile$MonoBehavi2 = levelFile.MonoBehaviour) == null ? void 0 : _levelFile$MonoBehavi2._pathsData) != null ? _levelFile$MonoBehavi : [];
          var sourcePaths = [];

          for (var rawPath of rawPaths) {
            if (rawPath._points.length < 2) {
              continue;
            }

            sourcePaths.push({
              colorIndex: rawPath._lineColor,
              points: rawPath._points.map(point => ({
                x: point.x * 100,
                y: point.y * 100
              }))
            });
          }

          if (sourcePaths.length === 0) {
            this.paths = [];
            return;
          }

          var allPoints = [];

          for (var sourcePath of sourcePaths) {
            allPoints.push(...sourcePath.points);
          }

          var sourceBounds = (_crd && ArrowPuzzleGeometry === void 0 ? (_reportPossibleCrUseOfArrowPuzzleGeometry({
            error: Error()
          }), ArrowPuzzleGeometry) : ArrowPuzzleGeometry).calculateBounds(allPoints);
          var centreX = (sourceBounds.minX + sourceBounds.maxX) * 0.5;
          var centreY = (sourceBounds.minY + sourceBounds.maxY) * 0.5;
          this.paths = [];

          for (var _sourcePath of sourcePaths) {
            // Normalising around the common level centre keeps the original JSON
            // geometry intact while making every imported level fit our viewport.
            var points = _sourcePath.points.map(point => ({
              x: point.x - centreX,
              y: point.y - centreY
            }));

            var lengths = (_crd && ArrowPuzzleGeometry === void 0 ? (_reportPossibleCrUseOfArrowPuzzleGeometry({
              error: Error()
            }), ArrowPuzzleGeometry) : ArrowPuzzleGeometry).calculateSegmentLengths(points);
            this.paths.push({
              index: this.paths.length,
              colorIndex: _sourcePath.colorIndex,
              points,
              direction: (_crd && ArrowPuzzleGeometry === void 0 ? (_reportPossibleCrUseOfArrowPuzzleGeometry({
                error: Error()
              }), ArrowPuzzleGeometry) : ArrowPuzzleGeometry).calculateDirection(points),
              bounds: (_crd && ArrowPuzzleGeometry === void 0 ? (_reportPossibleCrUseOfArrowPuzzleGeometry({
                error: Error()
              }), ArrowPuzzleGeometry) : ArrowPuzzleGeometry).calculateBounds(points),
              segmentLengths: lengths.lengths,
              totalLength: lengths.total,
              state: (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
                error: Error()
              }), ArrowPathState) : ArrowPathState).Idle,
              animationDistance: 0,
              bounceTime: 0
            });
          }

          this.fitBoardToPaths();
        }

        fitBoardToPaths() {
          if (this.boardViewport === null || this.boardContent === null || this.boardContentTransform === null || this.paths.length === 0) {
            return;
          }

          var minX = Number.POSITIVE_INFINITY;
          var maxX = Number.NEGATIVE_INFINITY;
          var minY = Number.POSITIVE_INFINITY;
          var maxY = Number.NEGATIVE_INFINITY;

          for (var path of this.paths) {
            minX = Math.min(minX, path.bounds.minX);
            maxX = Math.max(maxX, path.bounds.maxX);
            minY = Math.min(minY, path.bounds.minY);
            maxY = Math.max(maxY, path.bounds.maxY);
          }

          var width = Math.max(1, maxX - minX);
          var height = Math.max(1, maxY - minY);
          var viewportSize = this.boardViewport.transform.contentSize;
          this.baseScale = Math.min((viewportSize.width - 64) / width, (viewportSize.height - 110) / height, 1.6);
          this.currentScale = this.baseScale;
          this.contentWidth = width + 180;
          this.contentHeight = height + 180;
          this.boardContentTransform.setContentSize(this.contentWidth, this.contentHeight);
          this.contentPosition.set(0, -24, 0);
          this.boardContent.setPosition(this.contentPosition);
          this.boardContent.setScale(new Vec3(this.currentScale, this.currentScale, 1));
        }

        onPointerEnd(screenPoint) {
          if (this.state !== ArrowGameState.Playing || this.drawingProgress < 1 || this.inputNode === null || this.boardContent === null) {
            return;
          }

          var inputTransform = this.inputNode.getComponent(UITransform);

          if (inputTransform === null) {
            return;
          }

          var inputPoint = inputTransform.convertToNodeSpaceAR(v3(screenPoint.x, screenPoint.y, 0));
          var viewportPoint = {
            x: inputPoint.x + this.inputNode.position.x,
            y: inputPoint.y + this.inputNode.position.y
          };
          var boardPoint = {
            x: (viewportPoint.x - this.contentPosition.x) / this.currentScale,
            y: (viewportPoint.y - this.contentPosition.y) / this.currentScale
          };
          var nearest = this.findNearestPath(boardPoint);
          var scaledPickRadius = PICK_RADIUS / this.currentScale;

          if (nearest.index < 0 || nearest.distanceSq > scaledPickRadius * scaledPickRadius) {
            return;
          }

          this.activatePath(nearest.index);
        }

        activatePath(index) {
          var path = this.paths[index];

          if (path === undefined || path.state !== (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
            error: Error()
          }), ArrowPathState) : ArrowPathState).Idle) {
            return;
          }

          this.hintIndex = -1;
          var collision = this.findFirstCollision(index);

          if (collision.collided) {
            path.state = (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
              error: Error()
            }), ArrowPathState) : ArrowPathState).Bouncing;
            path.bounceTime = 0;
            this.lives -= 1;
            this.setStatus("\u524D\u65B9\u88AB\u7EBF\u6761 " + (collision.pathIndex + 1) + " \u6321\u4F4F\uFF0C\u635F\u5931\u4E00\u9897\u5FC3\u3002", new Color(218, 77, 87, 255));

            if (this.debugMode) {
              console.log("[ArrowPuzzle] Path " + index + " collides with " + collision.pathIndex + " at", collision.point);
            }

            this.updateChrome();

            if (this.lives <= 0) {
              this.finishLevel(false);
            }

            return;
          }

          path.state = (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
            error: Error()
          }), ArrowPathState) : ArrowPathState).Exiting;
          path.animationDistance = 0;
          this.setStatus('安全离场！继续清除其余箭头。', new Color(48, 145, 99, 255));
          this.redrawBoard();
        }

        findFirstCollision(pathIndex) {
          var path = this.paths[pathIndex];

          if (path === undefined) {
            return {
              collided: false,
              pathIndex: -1,
              point: null,
              distance: Number.POSITIVE_INFINITY
            };
          }

          var endpoint = path.points[path.points.length - 1];
          var closest = {
            collided: false,
            pathIndex: -1,
            point: null,
            distance: Number.POSITIVE_INFINITY
          };

          for (var candidate of this.paths) {
            if (candidate.index === pathIndex || candidate.state === (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
              error: Error()
            }), ArrowPathState) : ArrowPathState).Out || candidate.state === (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
              error: Error()
            }), ArrowPathState) : ArrowPathState).Exiting) {
              continue;
            }

            var hit = (_crd && ArrowPuzzleGeometry === void 0 ? (_reportPossibleCrUseOfArrowPuzzleGeometry({
              error: Error()
            }), ArrowPuzzleGeometry) : ArrowPuzzleGeometry).wideRayPolylineIntersection(endpoint, path.direction, candidate.points, BOARD_LINE_WIDTH * 0.5);

            if (hit !== null && hit.distance < closest.distance) {
              closest = {
                collided: true,
                pathIndex: candidate.index,
                point: hit.point,
                distance: hit.distance
              };
            }
          }

          return closest;
        }

        findNearestPath(point) {
          var result = {
            index: -1,
            distanceSq: Number.POSITIVE_INFINITY
          };

          for (var path of this.paths) {
            if (path.state !== (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
              error: Error()
            }), ArrowPathState) : ArrowPathState).Idle) {
              continue;
            }

            var distanceSq = (_crd && ArrowPuzzleGeometry === void 0 ? (_reportPossibleCrUseOfArrowPuzzleGeometry({
              error: Error()
            }), ArrowPuzzleGeometry) : ArrowPuzzleGeometry).distanceSqToPolyline(point, path.points);

            if (distanceSq < result.distanceSq) {
              result = {
                index: path.index,
                distanceSq
              };
            }
          }

          return result;
        }

        showHint() {
          if (this.state !== ArrowGameState.Playing) {
            return;
          }

          for (var path of this.paths) {
            if (path.state === (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
              error: Error()
            }), ArrowPathState) : ArrowPathState).Idle && !this.findFirstCollision(path.index).collided) {
              this.hintIndex = path.index;
              this.hintPulse = 0;
              this.setStatus("\u63D0\u793A\uFF1A\u7EBF\u6761 " + (path.index + 1) + " \u7684\u7BAD\u5934\u524D\u65B9\u6CA1\u6709\u969C\u788D\u3002", new Color(70, 104, 202, 255));
              this.redrawBoard();
              return;
            }
          }

          this.setStatus('当前没有直接可离场的线条。请先观察箭头方向。', new Color(190, 120, 38, 255));
        }

        toggleGuides() {
          var _this$gridButton;

          if (this.state !== ArrowGameState.Playing) {
            return;
          }

          this.showGuides = !this.showGuides;
          (_this$gridButton = this.gridButton) == null || _this$gridButton.setText(this.showGuides ? '关闭方向线' : '方向线');
          this.redrawBoard();
        }

        restartLevel() {
          if (this.levelNames.length > 0) {
            this.loadLevel(this.levelIndex);
          }
        }

        changeLevel(offset) {
          if (this.levelNames.length === 0) {
            return;
          }

          this.loadLevel(this.levelIndex + offset);
        }

        finishLevel(won) {
          if (this.state !== ArrowGameState.Playing) {
            return;
          }

          this.state = won ? ArrowGameState.Won : ArrowGameState.Lost;
          this.hintIndex = -1;
          this.setStatus(won ? '关卡完成！点击“下一关”继续。' : '三次碰撞，挑战失败。点击“重玩”再试一次。', won ? new Color(47, 143, 94, 255) : new Color(215, 67, 78, 255));
          this.updateChrome();
          this.redrawBoard();
        }

        redrawBoard() {
          if (this.boardGraphics === null) {
            return;
          }

          var graphics = this.boardGraphics;
          graphics.clear();
          graphics.lineCap = Graphics.LineCap.ROUND;
          graphics.lineJoin = Graphics.LineJoin.ROUND;

          if (this.showGuides) {
            graphics.lineWidth = 2;
            graphics.strokeColor = new Color(137, 151, 181, 120);

            for (var path of this.paths) {
              if (path.state === (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
                error: Error()
              }), ArrowPathState) : ArrowPathState).Out || path.state === (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
                error: Error()
              }), ArrowPathState) : ArrowPathState).Exiting) {
                continue;
              }

              var endpoint = path.points[path.points.length - 1];
              graphics.moveTo(endpoint.x, endpoint.y);
              graphics.lineTo(endpoint.x + path.direction.x * 1200, endpoint.y + path.direction.y * 1200);
              graphics.stroke();
            }
          }

          for (var _path of this.paths) {
            this.drawPath(graphics, _path);
          }
        }

        drawPath(graphics, path) {
          var _PATH_COLORS$path$col;

          if (path.state === (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
            error: Error()
          }), ArrowPathState) : ArrowPathState).Out) {
            return;
          }

          var isHint = path.index === this.hintIndex && path.state === (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
            error: Error()
          }), ArrowPathState) : ArrowPathState).Idle;
          var isBouncing = path.state === (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
            error: Error()
          }), ArrowPathState) : ArrowPathState).Bouncing;
          var baseColor = (_PATH_COLORS$path$col = PATH_COLORS[path.colorIndex]) != null ? _PATH_COLORS$path$col : new Color(255, 255, 255, 255);
          var pulseBright = isHint && Math.sin(this.hintPulse * 8) > 0;
          graphics.strokeColor = isBouncing || pulseBright ? new Color(255, 255, 255, 255) : baseColor;
          graphics.fillColor = graphics.strokeColor;
          graphics.lineWidth = isHint ? BOARD_LINE_WIDTH + 4 : BOARD_LINE_WIDTH;

          if (path.state === (_crd && ArrowPathState === void 0 ? (_reportPossibleCrUseOfArrowPathState({
            error: Error()
          }), ArrowPathState) : ArrowPathState).Exiting) {
            this.drawExitingPath(graphics, path);
            return;
          }

          this.drawFullPath(graphics, path.points, this.drawingProgress);
          var end = path.points[path.points.length - 1];
          this.drawArrow(graphics, end, path.direction);
        }

        drawFullPath(graphics, points, progress) {
          if (points.length < 2 || progress <= 0) {
            return;
          }

          var pathLengths = (_crd && ArrowPuzzleGeometry === void 0 ? (_reportPossibleCrUseOfArrowPuzzleGeometry({
            error: Error()
          }), ArrowPuzzleGeometry) : ArrowPuzzleGeometry).calculateSegmentLengths(points);
          var targetDistance = pathLengths.total * Math.min(1, progress);
          graphics.moveTo(points[0].x, points[0].y);
          var walked = 0;

          for (var index = 0; index < points.length - 1; index += 1) {
            var length = pathLengths.lengths[index];

            if (walked + length <= targetDistance) {
              graphics.lineTo(points[index + 1].x, points[index + 1].y);
              walked += length;
              continue;
            }

            var percent = length <= 0 ? 0 : (targetDistance - walked) / length;
            graphics.lineTo(points[index].x + (points[index + 1].x - points[index].x) * percent, points[index].y + (points[index + 1].y - points[index].y) * percent);
            break;
          }

          graphics.stroke();
        }

        drawExitingPath(graphics, path) {
          var distanceOnPath = Math.min(path.totalLength, path.animationDistance);
          var start = (_crd && ArrowPuzzleGeometry === void 0 ? (_reportPossibleCrUseOfArrowPuzzleGeometry({
            error: Error()
          }), ArrowPuzzleGeometry) : ArrowPuzzleGeometry).pointAtDistance(path.points, path.segmentLengths, distanceOnPath);
          var startSegment = (_crd && ArrowPuzzleGeometry === void 0 ? (_reportPossibleCrUseOfArrowPuzzleGeometry({
            error: Error()
          }), ArrowPuzzleGeometry) : ArrowPuzzleGeometry).segmentIndexAtDistance(path.segmentLengths, distanceOnPath);
          graphics.moveTo(start.x, start.y);

          for (var index = startSegment + 1; index < path.points.length; index += 1) {
            graphics.lineTo(path.points[index].x, path.points[index].y);
          }

          var endpoint = path.points[path.points.length - 1]; // 尖端从离场的第一帧开始沿方向前进；曲线尾部同时沿原线路收缩。
          // 不能扣除 totalLength，否则尖端会在终点停住直到整条线被擦除。

          var arrowEnd = {
            x: endpoint.x + path.direction.x * path.animationDistance,
            y: endpoint.y + path.direction.y * path.animationDistance
          };
          graphics.lineTo(arrowEnd.x, arrowEnd.y);
          graphics.stroke();
          this.drawArrow(graphics, arrowEnd, path.direction);
        }

        drawArrow(graphics, endpoint, direction) {
          var normal = {
            x: -direction.y,
            y: direction.x
          };
          var tip = {
            x: endpoint.x + direction.x * ARROW_SIZE,
            y: endpoint.y + direction.y * ARROW_SIZE
          };
          var base = {
            x: endpoint.x - direction.x * (ARROW_SIZE * 0.5),
            y: endpoint.y - direction.y * (ARROW_SIZE * 0.5)
          };
          graphics.moveTo(tip.x, tip.y);
          graphics.lineTo(base.x + normal.x * (ARROW_SIZE * 0.5), base.y + normal.y * (ARROW_SIZE * 0.5));
          graphics.lineTo(base.x - normal.x * (ARROW_SIZE * 0.5), base.y - normal.y * (ARROW_SIZE * 0.5));
          graphics.close();
          graphics.fill();
        }

        bindInput() {
          if (this.inputNode === null) {
            return;
          }

          this.inputNode.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
          this.inputNode.on(Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
          this.inputNode.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
          this.inputNode.on(Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
          this.inputNode.on(Node.EventType.MOUSE_UP, this.onMouseUp, this);
          this.inputNode.on(Node.EventType.MOUSE_WHEEL, this.onMouseWheel, this);
        }

        unbindInput() {
          if (this.inputNode === null) {
            return;
          }

          this.inputNode.off(Node.EventType.TOUCH_START, this.onTouchStart, this);
          this.inputNode.off(Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
          this.inputNode.off(Node.EventType.TOUCH_END, this.onTouchEnd, this);
          this.inputNode.off(Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
          this.inputNode.off(Node.EventType.MOUSE_UP, this.onMouseUp, this);
          this.inputNode.off(Node.EventType.MOUSE_WHEEL, this.onMouseWheel, this);
        }

        onTouchStart(event) {
          var id = event.getID();

          if (id === null) {
            return;
          }

          var location = event.getUILocation();
          this.touchPositions.set(id, new Vec2(location.x, location.y));
          this.wasGesture = false;
          this.gestureStartPosition.set(this.contentPosition);
          this.gestureStartScale = this.currentScale;
          this.touchStartPosition.set(location.x, location.y);

          if (this.touchPositions.size === 2) {
            var points = [...this.touchPositions.values()];
            this.pinchStartDistance = Math.max(1, Vec2.distance(points[0], points[1]));
          }
        }

        onTouchMove(event) {
          var id = event.getID();

          if (id === null || !this.touchPositions.has(id)) {
            return;
          }

          var location = event.getUILocation();
          this.touchPositions.set(id, new Vec2(location.x, location.y));
          var points = [...this.touchPositions.values()];

          if (points.length >= 2) {
            var startPoints = points.slice(0, 2);
            var currentDistance = Vec2.distance(startPoints[0], startPoints[1]);
            this.setContentScale(this.gestureStartScale * (currentDistance / this.pinchStartDistance));
            this.wasGesture = true;
            return;
          }

          var deltaX = location.x - this.touchStartPosition.x;
          var deltaY = location.y - this.touchStartPosition.y;

          if (Math.hypot(deltaX, deltaY) > 8) {
            this.wasGesture = true;
            this.setContentPosition(this.gestureStartPosition.x + deltaX, this.gestureStartPosition.y + deltaY);
          }
        }

        onTouchEnd(event) {
          var id = event.getID();
          var location = event.getUILocation();
          var hadGesture = this.wasGesture;

          if (id !== null) {
            this.touchPositions.delete(id);
          }

          if (this.touchPositions.size === 0 && !hadGesture) {
            this.onPointerEnd(new Vec2(location.x, location.y));
          }
        }

        onTouchCancel(event) {
          var id = event.getID();

          if (id !== null) {
            this.touchPositions.delete(id);
          }

          this.wasGesture = true;
        }

        onMouseUp(event) {
          if (event.getButton() === EventMouse.BUTTON_LEFT) {
            var location = event.getUILocation();
            this.onPointerEnd(new Vec2(location.x, location.y));
          }
        }

        onMouseWheel(event) {
          this.setContentScale(this.currentScale + event.getScrollY() * 0.002);
        }

        setContentScale(scale) {
          var _this$boardContent;

          var minimum = this.baseScale * 0.82;
          var maximum = this.baseScale * 2.6;
          this.currentScale = Math.max(minimum, Math.min(maximum, scale));
          (_this$boardContent = this.boardContent) == null || _this$boardContent.setScale(new Vec3(this.currentScale, this.currentScale, 1));
          this.setContentPosition(this.contentPosition.x, this.contentPosition.y);
        }

        setContentPosition(x, y) {
          if (this.boardViewport === null || this.boardContent === null) {
            return;
          }

          var viewport = this.boardViewport.transform.contentSize;
          var maxX = Math.max(0, (this.contentWidth * this.currentScale - viewport.width) * 0.5 + 42);
          var maxY = Math.max(0, (this.contentHeight * this.currentScale - (viewport.height - 50)) * 0.5 + 42);
          this.contentPosition.set(Math.max(-maxX, Math.min(maxX, x)), Math.max(-maxY - 24, Math.min(maxY - 24, y)), 0);
          this.boardContent.setPosition(this.contentPosition);
        }

        adaptToCanvas() {
          var _this$node$parent, _canvasTransform$cont, _canvasTransform$cont2, _this$getComponent;

          if (this.gameRoot === null) {
            return;
          }

          var canvasTransform = (_this$node$parent = this.node.parent) == null ? void 0 : _this$node$parent.getComponent(UITransform);
          var width = (_canvasTransform$cont = canvasTransform == null ? void 0 : canvasTransform.contentSize.width) != null ? _canvasTransform$cont : DESIGN_WIDTH;
          var height = (_canvasTransform$cont2 = canvasTransform == null ? void 0 : canvasTransform.contentSize.height) != null ? _canvasTransform$cont2 : DESIGN_HEIGHT;
          (_this$getComponent = this.getComponent(UITransform)) == null || _this$getComponent.setContentSize(width, height);
          var scale = Math.min(width / DESIGN_WIDTH, height / DESIGN_HEIGHT);
          this.gameRoot.setScale(new Vec3(scale, scale, 1));
        }

        updateChrome() {
          var _this$resetButton, _this$hintButton, _this$gridButton2, _this$previousButton, _this$nextButton;

          if (this.levelLabel !== null) {
            var _this$levelNames$this;

            var name = (_this$levelNames$this = this.levelNames[this.levelIndex]) != null ? _this$levelNames$this : '';
            this.levelLabel.string = this.levelNames.length > 0 ? "\u7B2C " + (this.levelIndex + 1) + " / " + this.levelNames.length + " \u5173  \xB7  " + name : '正在读取关卡…';
          }

          if (this.lifeLabel !== null) {
            this.lifeLabel.string = "\u751F\u547D " + '♥'.repeat(Math.max(0, this.lives)) + '♡'.repeat(Math.max(0, MAX_LIVES - this.lives));
          }

          var active = this.state === ArrowGameState.Playing;
          (_this$resetButton = this.resetButton) == null || _this$resetButton.setEnabled(this.levelNames.length > 0);
          (_this$hintButton = this.hintButton) == null || _this$hintButton.setEnabled(active);
          (_this$gridButton2 = this.gridButton) == null || _this$gridButton2.setEnabled(active);
          (_this$previousButton = this.previousButton) == null || _this$previousButton.setEnabled(this.levelIndex > 0 && this.levelNames.length > 0);
          (_this$nextButton = this.nextButton) == null || _this$nextButton.setEnabled(this.levelIndex < this.levelNames.length - 1 && this.levelNames.length > 0);
        }

        showLoadError(message) {
          this.state = ArrowGameState.Loading;
          this.setStatus(message, new Color(214, 67, 78, 255));
          this.updateChrome();
          console.error("[ArrowPuzzle] " + message);
        }

        describeLoadError(error) {
          if (error instanceof Error) {
            return error.message;
          }

          return typeof error === 'string' ? error : '未知资源错误';
        }

        setStatus(text, color) {
          if (this.statusLabel !== null) {
            this.statusLabel.string = text;
            this.statusLabel.color = color;
          }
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

        createLabel(parent, text, fontSize, color, width, height, position, bold) {
          var node = new Node('Label');
          node.parent = parent;
          node.addComponent(UITransform).setContentSize(width, height);
          node.setPosition(position);
          var label = node.addComponent(Label);
          label.string = text;
          label.fontSize = fontSize;
          label.lineHeight = height;
          label.color = color;
          label.isBold = bold;
          label.overflow = Label.Overflow.SHRINK;
          return label;
        }

        createButton(parent, name, text, width, height, position, onClick) {
          var panel = this.createPanel(parent, name, width, height, position, new Color(220, 228, 247, 255), true);
          var label = this.createLabel(panel.node, text, 17, new Color(43, 60, 98, 255), width - 8, height, new Vec3(), true);
          var pressed = false;
          var enabled = true;

          var redraw = () => {
            this.drawPanel(panel.graphics, width, height, enabled ? pressed ? new Color(198, 211, 240, 255) : new Color(220, 228, 247, 255) : new Color(198, 202, 212, 255), !pressed && enabled);
            label.color = enabled ? new Color(43, 60, 98, 255) : new Color(132, 140, 153, 255);
          };

          var release = () => {
            if (!pressed) {
              return;
            }

            pressed = false;
            redraw();

            if (enabled) {
              onClick();
            }
          };

          var onMouseDown = event => {
            if (enabled && event.getButton() === EventMouse.BUTTON_LEFT) {
              pressed = true;
              redraw();
            }
          };

          var onMouseUp = event => {
            if (event.getButton() === EventMouse.BUTTON_LEFT) {
              release();
            }
          };

          var onMouseLeave = () => {
            if (pressed) {
              pressed = false;
              redraw();
            }
          };

          var onTouchStart = _event => {
            if (enabled) {
              pressed = true;
              redraw();
            }
          };

          var onTouchEnd = _event => release();

          var onTouchCancel = _event => onMouseLeave();

          panel.node.on(Node.EventType.MOUSE_DOWN, onMouseDown);
          panel.node.on(Node.EventType.MOUSE_UP, onMouseUp);
          panel.node.on(Node.EventType.MOUSE_LEAVE, onMouseLeave);
          panel.node.on(Node.EventType.TOUCH_START, onTouchStart);
          panel.node.on(Node.EventType.TOUCH_END, onTouchEnd);
          panel.node.on(Node.EventType.TOUCH_CANCEL, onTouchCancel);
          this.bindings.push({
            node: panel.node,
            onMouseDown,
            onMouseUp,
            onMouseLeave,
            onTouchStart,
            onTouchEnd,
            onTouchCancel
          });
          return _extends({}, panel, {
            setText: value => {
              label.string = value;
            },
            setEnabled: value => {
              enabled = value;

              if (!enabled) {
                pressed = false;
              }

              redraw();
            }
          });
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
            graphics.strokeColor = new Color(255, 255, 255, 255);
            graphics.moveTo(-halfWidth + 1, -halfHeight + 1);
            graphics.lineTo(-halfWidth + 1, halfHeight - 1);
            graphics.lineTo(halfWidth - 1, halfHeight - 1);
            graphics.stroke();
            graphics.strokeColor = new Color(126, 137, 163, 255);
            graphics.moveTo(-halfWidth + 1, -halfHeight + 1);
            graphics.lineTo(halfWidth - 1, -halfHeight + 1);
            graphics.lineTo(halfWidth - 1, halfHeight - 1);
            graphics.stroke();
          } else {
            graphics.strokeColor = new Color(55, 64, 84, 255);
            graphics.rect(-halfWidth, -halfHeight, width, height);
            graphics.stroke();
          }
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "debugMode", [_dec2], {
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
//# sourceMappingURL=91ada25d35b6b5f595a816c61045bb222b31c3d2.js.map