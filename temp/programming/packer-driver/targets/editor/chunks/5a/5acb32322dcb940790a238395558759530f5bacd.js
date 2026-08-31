System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, HintKind, HintType, MineCellState, MineHintSystem, _crd;

  function _reportPossibleCrUseOfHintKind(extras) {
    _reporterNs.report("HintKind", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfHintResult(extras) {
    _reporterNs.report("HintResult", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfHintType(extras) {
    _reporterNs.report("HintType", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMineCellState(extras) {
    _reporterNs.report("MineCellState", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMineConstraint(extras) {
    _reporterNs.report("MineConstraint", "./MineGameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfVisibleMineCell(extras) {
    _reporterNs.report("VisibleMineCell", "./MineGameTypes", _context.meta, extras);
  }

  _export("MineHintSystem", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }, function (_unresolved_2) {
      HintKind = _unresolved_2.HintKind;
      HintType = _unresolved_2.HintType;
      MineCellState = _unresolved_2.MineCellState;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "dcd17Uu3/9I8oLAGvkjfxFo", "MineHintSystem", undefined);

      /**
       * A pure visible-information solver. It deliberately accepts VisibleMineCell rather
       * than MineCellData, so deterministic and probability hints cannot inspect isMine.
       */
      _export("MineHintSystem", MineHintSystem = class MineHintSystem {
        constructor() {
          this.debugMode = false;
        }

        setDebugMode(enabled) {
          this.debugMode = enabled;
        }

        findHint(cells, rows, cols, mineCount) {
          const constraints = this.buildConstraints(cells, rows, cols);
          this.debugConstraints(constraints);
          const directResult = this.inferDirect(constraints);

          if (directResult !== null) {
            return directResult;
          }

          const subsetResult = this.inferBySubset(constraints);

          if (subsetResult !== null) {
            return subsetResult;
          }

          return this.estimateLowestRiskCell(cells, constraints, mineCount);
        }
        /** Builds one equation: unknown covered neighbours contain remainingMineCount mines. */


        buildConstraints(cells, rows, cols) {
          const byIndex = new Map();

          for (const cell of cells) {
            byIndex.set(cell.index, cell);
          }

          const constraints = [];

          for (const cell of cells) {
            if (cell.state !== (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
              error: Error()
            }), MineCellState) : MineCellState).Opened || cell.aroundMineCount <= 0) {
              continue;
            }

            let flaggedCount = 0;
            const unknownCovered = new Set();

            for (const neighborIndex of this.getNeighborIndices(cell.index, cell.row, cell.col, rows, cols)) {
              const neighbor = byIndex.get(neighborIndex);

              if (neighbor === undefined) {
                continue;
              }

              if (neighbor.state === (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
                error: Error()
              }), MineCellState) : MineCellState).Flagged) {
                flaggedCount += 1;
              } else if (neighbor.state === (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
                error: Error()
              }), MineCellState) : MineCellState).Covered) {
                unknownCovered.add(neighborIndex);
              }
            }

            const remainingMineCount = cell.aroundMineCount - flaggedCount;

            if (unknownCovered.size > 0 && remainingMineCount >= 0 && remainingMineCount <= unknownCovered.size) {
              constraints.push({
                sourceCellIndex: cell.index,
                unknownCovered,
                remainingMineCount
              });
            }
          }

          return constraints;
        }
        /** Single-number rules: 0 remaining mines means safe, all unknown mines means mine. */


        inferDirect(constraints) {
          const safe = new Map();
          const mine = new Map();

          for (const constraint of constraints) {
            if (constraint.remainingMineCount === 0) {
              this.addCandidates(safe, constraint.unknownCovered, [constraint.sourceCellIndex]);
            } else if (constraint.remainingMineCount === constraint.unknownCovered.size) {
              this.addCandidates(mine, constraint.unknownCovered, [constraint.sourceCellIndex]);
            }
          }

          const conflict = this.findConflict(safe, mine);

          if (conflict !== null) {
            return this.conflictResult(conflict);
          }

          const safeCandidate = this.firstCandidate(safe);

          if (safeCandidate !== null) {
            return this.makeResult((_crd && HintKind === void 0 ? (_reportPossibleCrUseOfHintKind({
              error: Error()
            }), HintKind) : HintKind).CertainSafe, (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
              error: Error()
            }), HintType) : HintType).Safe, safeCandidate, 0);
          }

          const mineCandidate = this.firstCandidate(mine);

          if (mineCandidate !== null) {
            return this.makeResult((_crd && HintKind === void 0 ? (_reportPossibleCrUseOfHintKind({
              error: Error()
            }), HintKind) : HintKind).CertainMine, (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
              error: Error()
            }), HintType) : HintType).Mine, mineCandidate, 1);
          }

          return null;
        }
        /**
         * Difference-set inference: if B is contained by A, the cells A-B contain
         * remainingMineA-remainingMineB mines. This is a small general solver, not a
         * hidden-answer lookup or SAT solver.
         */


        inferBySubset(constraints) {
          const safe = new Map();
          const mine = new Map();

          for (const outer of constraints) {
            for (const inner of constraints) {
              if (outer.sourceCellIndex === inner.sourceCellIndex || outer.unknownCovered.size <= inner.unknownCovered.size) {
                continue;
              }

              if (!this.isSubset(inner.unknownCovered, outer.unknownCovered)) {
                continue;
              }

              const differenceSet = this.setDifference(outer.unknownCovered, inner.unknownCovered);
              const differenceMineCount = outer.remainingMineCount - inner.remainingMineCount;

              if (differenceSet.size === 0 || differenceMineCount < 0 || differenceMineCount > differenceSet.size) {
                continue;
              }

              const sources = [outer.sourceCellIndex, inner.sourceCellIndex];

              if (differenceMineCount === 0) {
                this.addCandidates(safe, differenceSet, sources);
              } else if (differenceMineCount === differenceSet.size) {
                this.addCandidates(mine, differenceSet, sources);
              }
            }
          }

          const conflict = this.findConflict(safe, mine);

          if (conflict !== null) {
            return this.conflictResult(conflict);
          }

          const safeCandidate = this.firstCandidate(safe);

          if (safeCandidate !== null) {
            return this.makeResult((_crd && HintKind === void 0 ? (_reportPossibleCrUseOfHintKind({
              error: Error()
            }), HintKind) : HintKind).SubsetSafe, (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
              error: Error()
            }), HintType) : HintType).Safe, safeCandidate, 0);
          }

          const mineCandidate = this.firstCandidate(mine);

          if (mineCandidate !== null) {
            return this.makeResult((_crd && HintKind === void 0 ? (_reportPossibleCrUseOfHintKind({
              error: Error()
            }), HintKind) : HintKind).SubsetMine, (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
              error: Error()
            }), HintType) : HintType).Mine, mineCandidate, 1);
          }

          return null;
        }
        /** Conservative local-risk maximum, with global remaining-mine risk as fallback. */


        estimateLowestRiskCell(cells, constraints, mineCount) {
          const covered = cells.filter(cell => cell.state === (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
            error: Error()
          }), MineCellState) : MineCellState).Covered);

          if (covered.length === 0) {
            return {
              kind: (_crd && HintKind === void 0 ? (_reportPossibleCrUseOfHintKind({
                error: Error()
              }), HintKind) : HintKind).None,
              type: (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
                error: Error()
              }), HintType) : HintType).None,
              index: -1,
              sourceCellIndices: [],
              risk: 0
            };
          }

          const flagCount = cells.filter(cell => cell.state === (_crd && MineCellState === void 0 ? (_reportPossibleCrUseOfMineCellState({
            error: Error()
          }), MineCellState) : MineCellState).Flagged).length;
          const globalRisk = this.clampRisk((mineCount - flagCount) / covered.length);
          let bestIndex = covered[0].index;
          let bestRisk = Number.POSITIVE_INFINITY;

          for (const cell of covered) {
            const localRisks = [];

            for (const constraint of constraints) {
              if (constraint.unknownCovered.has(cell.index)) {
                localRisks.push(this.clampRisk(constraint.remainingMineCount / constraint.unknownCovered.size));
              }
            }

            const risk = localRisks.length > 0 ? Math.max(...localRisks) : globalRisk;

            if (risk < bestRisk || risk === bestRisk && cell.index < bestIndex) {
              bestRisk = risk;
              bestIndex = cell.index;
            }
          }

          return {
            kind: (_crd && HintKind === void 0 ? (_reportPossibleCrUseOfHintKind({
              error: Error()
            }), HintKind) : HintKind).LowestRisk,
            type: (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
              error: Error()
            }), HintType) : HintType).Risk,
            index: bestIndex,
            sourceCellIndices: [],
            risk: bestRisk
          };
        }

        getNeighborIndices(index, row, col, rows, cols) {
          const indices = [];

          for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
            for (let colOffset = -1; colOffset <= 1; colOffset += 1) {
              if (rowOffset === 0 && colOffset === 0) {
                continue;
              }

              const neighborRow = row + rowOffset;
              const neighborCol = col + colOffset;

              if (neighborRow >= 0 && neighborCol >= 0 && neighborRow < rows && neighborCol < cols) {
                indices.push(neighborRow * cols + neighborCol);
              }
            }
          }

          return indices;
        }

        addCandidates(target, indices, sources) {
          for (const index of indices) {
            const existing = target.get(index);

            if (existing === undefined) {
              target.set(index, {
                index,
                sources: [...sources]
              });
            } else {
              target.set(index, {
                index,
                sources: this.combineSources(existing.sources, sources)
              });
            }
          }
        }

        findConflict(safe, mine) {
          for (const [index, safeCandidate] of safe) {
            const mineCandidate = mine.get(index);

            if (mineCandidate !== undefined) {
              return {
                index,
                sources: this.combineSources(safeCandidate.sources, mineCandidate.sources)
              };
            }
          }

          return null;
        }

        firstCandidate(candidates) {
          let selected = null;

          for (const candidate of candidates.values()) {
            if (selected === null || candidate.index < selected.index) {
              selected = candidate;
            }
          }

          return selected;
        }

        makeResult(kind, type, candidate, risk) {
          return {
            kind,
            type,
            index: candidate.index,
            sourceCellIndices: candidate.sources,
            risk
          };
        }

        conflictResult(candidate) {
          console.warn(`[MineHintSystem] Conflicting visible constraints for cell ${candidate.index}. Hint withheld.`, candidate.sources);
          return {
            kind: (_crd && HintKind === void 0 ? (_reportPossibleCrUseOfHintKind({
              error: Error()
            }), HintKind) : HintKind).Conflict,
            type: (_crd && HintType === void 0 ? (_reportPossibleCrUseOfHintType({
              error: Error()
            }), HintType) : HintType).None,
            index: -1,
            sourceCellIndices: candidate.sources,
            risk: 0
          };
        }

        isSubset(subset, superset) {
          for (const value of subset) {
            if (!superset.has(value)) {
              return false;
            }
          }

          return true;
        }

        setDifference(left, right) {
          const difference = new Set();

          for (const value of left) {
            if (!right.has(value)) {
              difference.add(value);
            }
          }

          return difference;
        }

        combineSources(left, right) {
          return [...new Set([...left, ...right])].sort((first, second) => first - second);
        }

        clampRisk(value) {
          return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 1));
        }

        debugConstraints(constraints) {
          if (!this.debugMode) {
            return;
          }

          const printable = constraints.map(constraint => ({
            source: constraint.sourceCellIndex,
            unknown: [...constraint.unknownCovered].sort((first, second) => first - second),
            remaining: constraint.remainingMineCount
          }));
          console.log('[MineHintSystem] visible constraints', printable);
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=5acb32322dcb940790a238395558759530f5bacd.js.map