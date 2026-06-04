export const WORD_STATUS = {
  NEW: "new",
  TRANSLATE: "translate",
  WRITE: "write",
  DONE: "done",
  TOTAL: "total",
  TESTED: "tested",
} as const;

export const PROGRESS_STATUS  = {
  ...WORD_STATUS,
  TOTAL: "total",
  TESTED: "tested",
} as const;

export const CHANGEABLE_STATUSES = ["new", "translate", "write", "done"] as const;