/* A multi option is either T (Some(Some(T)), a empty map for (Some(None)) [present but empty in request], or undefined (None) [not present in request at all] */
export type MultiOption<T> = T | Map<never, never> | undefined
