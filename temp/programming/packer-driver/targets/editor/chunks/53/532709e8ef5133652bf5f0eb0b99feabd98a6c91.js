System.register(["__unresolved_0", "cc"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, ArrowPuzzleGeometry, _crd;

  function _reportPossibleCrUseOfArrowBounds(extras) {
    _reporterNs.report("ArrowBounds", "./ArrowPuzzleTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfArrowPoint(extras) {
    _reporterNs.report("ArrowPoint", "./ArrowPuzzleTypes", _context.meta, extras);
  }

  _export("ArrowPuzzleGeometry", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "c411fEToSpDybR1qrUuimkx", "ArrowPuzzleGeometry", undefined);

      /** Pure geometry helpers for arrow rays, curved-polyline hits, and touch picking. */
      _export("ArrowPuzzleGeometry", ArrowPuzzleGeometry = class ArrowPuzzleGeometry {
        static distance(first, second) {
          return Math.hypot(second.x - first.x, second.y - first.y);
        }

        static normalise(vector) {
          const length = Math.hypot(vector.x, vector.y);
          return length > 0.0001 ? {
            x: vector.x / length,
            y: vector.y / length
          } : {
            x: 1,
            y: 0
          };
        }

        static calculateDirection(points) {
          const lastIndex = points.length - 1;
          return ArrowPuzzleGeometry.normalise({
            x: points[lastIndex].x - points[lastIndex - 1].x,
            y: points[lastIndex].y - points[lastIndex - 1].y
          });
        }

        static calculateBounds(points) {
          let minX = points[0].x;
          let maxX = points[0].x;
          let minY = points[0].y;
          let maxY = points[0].y;

          for (const point of points) {
            minX = Math.min(minX, point.x);
            maxX = Math.max(maxX, point.x);
            minY = Math.min(minY, point.y);
            maxY = Math.max(maxY, point.y);
          }

          return {
            minX,
            maxX,
            minY,
            maxY
          };
        }

        static calculateSegmentLengths(points) {
          const lengths = [];
          let total = 0;

          for (let index = 0; index < points.length - 1; index += 1) {
            const length = ArrowPuzzleGeometry.distance(points[index], points[index + 1]);
            lengths.push(length);
            total += length;
          }

          return {
            lengths,
            total
          };
        }

        static pointAtDistance(points, segmentLengths, distance) {
          let remainingDistance = Math.max(0, distance);

          for (let index = 0; index < segmentLengths.length; index += 1) {
            const segmentLength = segmentLengths[index];

            if (remainingDistance <= segmentLength || index === segmentLengths.length - 1) {
              const percent = segmentLength <= 0 ? 0 : Math.min(1, remainingDistance / segmentLength);
              const start = points[index];
              const end = points[index + 1];
              return {
                x: start.x + (end.x - start.x) * percent,
                y: start.y + (end.y - start.y) * percent
              };
            }

            remainingDistance -= segmentLength;
          }

          return points[points.length - 1];
        }

        static segmentIndexAtDistance(segmentLengths, distance) {
          let remainingDistance = Math.max(0, distance);

          for (let index = 0; index < segmentLengths.length; index += 1) {
            if (remainingDistance <= segmentLengths[index]) {
              return index;
            }

            remainingDistance -= segmentLengths[index];
          }

          return Math.max(0, segmentLengths.length - 1);
        }

        static distanceSqToPolyline(point, polyline) {
          let distanceSq = Number.POSITIVE_INFINITY;

          for (let index = 0; index < polyline.length - 1; index += 1) {
            distanceSq = Math.min(distanceSq, ArrowPuzzleGeometry.distanceSqToSegment(point, polyline[index], polyline[index + 1]));
          }

          return distanceSq;
        }

        static distanceSqToSegment(point, start, end) {
          const deltaX = end.x - start.x;
          const deltaY = end.y - start.y;
          const lengthSq = deltaX * deltaX + deltaY * deltaY;
          const projection = lengthSq <= 0 ? 0 : Math.max(0, Math.min(1, ((point.x - start.x) * deltaX + (point.y - start.y) * deltaY) / lengthSq));
          const closestX = start.x + deltaX * projection;
          const closestY = start.y + deltaY * projection;
          const offsetX = point.x - closestX;
          const offsetY = point.y - closestY;
          return offsetX * offsetX + offsetY * offsetY;
        }
        /** Returns the closest centre-line hit of a forward ray and a line segment. */


        static raySegmentIntersection(rayStart, rayDirection, start, end) {
          const segmentX = end.x - start.x;
          const segmentY = end.y - start.y;
          const denominator = ArrowPuzzleGeometry.cross(rayDirection.x, rayDirection.y, segmentX, segmentY);

          if (Math.abs(denominator) < 0.0001) {
            return null;
          }

          const offsetX = start.x - rayStart.x;
          const offsetY = start.y - rayStart.y;
          const rayDistance = ArrowPuzzleGeometry.cross(offsetX, offsetY, segmentX, segmentY) / denominator;
          const segmentPercent = ArrowPuzzleGeometry.cross(offsetX, offsetY, rayDirection.x, rayDirection.y) / denominator;

          if (rayDistance < 0 || segmentPercent < 0 || segmentPercent > 1) {
            return null;
          }

          return {
            point: {
              x: rayStart.x + rayDirection.x * rayDistance,
              y: rayStart.y + rayDirection.y * rayDistance
            },
            distance: rayDistance
          };
        }
        /**
         * Tests the centre ray plus two offsets. That models the thickness of a moving
         * arrow without treating every near-parallel curve as an immediate collision.
         */


        static wideRayPolylineIntersection(rayStart, rayDirection, polyline, halfWidth) {
          const normal = {
            x: -rayDirection.y,
            y: rayDirection.x
          };
          const offsets = [-halfWidth, 0, halfWidth];
          let closest = null;

          for (const offset of offsets) {
            const shiftedStart = {
              x: rayStart.x + normal.x * offset,
              y: rayStart.y + normal.y * offset
            };

            for (let index = 0; index < polyline.length - 1; index += 1) {
              const hit = ArrowPuzzleGeometry.raySegmentIntersection(shiftedStart, rayDirection, polyline[index], polyline[index + 1]);

              if (hit !== null && (closest === null || hit.distance < closest.distance)) {
                closest = hit;
              }
            }
          }

          return closest;
        }

        static cross(firstX, firstY, secondX, secondY) {
          return firstX * secondY - firstY * secondX;
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=532709e8ef5133652bf5f0eb0b99feabd98a6c91.js.map