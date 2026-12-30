export type Reuse = "yes" | "no" | "unclear"
export type DataUse = { reuse: Reuse; label: string; summary: string }
export const MODELS: Record<string, { id: string; label: string; effort?: { levels: string[]; default: string }; extra?: object }[]>
export const DATA_USE: Record<string, DataUse & { source: string; models?: Record<string, DataUse> }>
export function dataUse(provider: string, id?: string): DataUse | undefined
