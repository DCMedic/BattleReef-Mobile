// A stacked row needs intrinsic height. A horizontal row must leave space for its siblings.
// Explicit basis and width keep both axes constrained across live Dynamic Type changes.
const column = { width: '100%', flexGrow: 0, flexShrink: 0, flexBasis: 'auto' } as const;
const row = { width: 'auto', minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 0 } as const;

export function textColumn(stacked: boolean) {
  return stacked ? column : row;
}

export function cardLayout(width: number, fontScale: number) {
  const available = width / fontScale;
  return {
    stack: fontScale > 1.3 || available < 330,
    pair: width >= 760 && available >= 760 && fontScale <= 1.2,
    verticalTotals: available < 360 || fontScale > 1.3,
  };
}
