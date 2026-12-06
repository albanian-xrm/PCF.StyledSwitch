/*
   Copyright 2022 Betim Beja, AlbanianXrm
   Copyright 2026 PCF Revamp contributors (Fluent UI v9 revamp)

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/

/** Pure helpers for the switch, unit tested in tests/switch.test.ts. */

/**
 * Accepts the colour formats people type into a property box: #rgb, #rgba, #rrggbb, #rrggbbaa,
 * rgb()/rgba()/hsl()/hsla(), or a CSS colour name. Returns undefined for empty or unreadable input,
 * which means "use the theme colour". In the browser, `supports` (CSS.supports) also weeds out
 * unknown colour names, so a typo falls back to the theme instead of half-applying.
 */
export function readColor(
    input: string | null | undefined,
    supports: ((property: string, value: string) => boolean) | undefined = globalThis.CSS?.supports?.bind(globalThis.CSS),
): string | undefined {
    const s = (input ?? "").trim();
    if (!s) return undefined;
    const ok = (c: string) => (supports ? supports("color", c) : true);
    if (/^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(s)) return s;
    if (/^(rgb|hsl)a?\(\s*[-\d.%\s,/]+\)$/i.test(s)) return ok(s) ? s : undefined;
    if (/^[a-z]{3,20}$/i.test(s)) return ok(s.toLowerCase()) ? s.toLowerCase() : undefined;
    return undefined;
}

/**
 * Reads a handle image property. Like the original control it accepts SVG markup; it also accepts an
 * https or data: image URL. The result is only ever used as the source of an <image>, where browsers
 * never run scripts, so pasted SVG can't run code.
 */
export function readImage(input: string | null | undefined): string | undefined {
    const s = (input ?? "").trim();
    if (!s) return undefined;
    if (/^<svg[\s>]/i.test(s)) {
        const svg = /\sxmlns=/.test(s) ? s : s.replace(/^<svg/i, '<svg xmlns="http://www.w3.org/2000/svg"');
        return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    }
    if (/^data:image\//i.test(s) || /^https:\/\//i.test(s)) return s;
    return undefined;
}

export interface OptionLabels {
    on?: string;
    off?: string;
}

/**
 * Text next to the switch: the custom text if set, else the field's own option label
 * (for example "Yes"/"No" or "Active"/"Inactive"), else the fallback.
 */
export function labelFor(checked: boolean, custom: OptionLabels, field: OptionLabels, fallback: Required<OptionLabels>): string {
    const pick = (a?: string, b?: string, c?: string) => [a, b, c].map((x) => (x ?? "").trim()).find((x) => x) ?? "";
    return checked ? pick(custom.on, field.on, fallback.on) : pick(custom.off, field.off, fallback.off);
}

/** Option labels from Dataverse TwoOptions metadata: Value 1 is "on", 0 is "off". */
export function fieldOptionLabels(options: { Label?: string; Value?: number }[] | undefined): OptionLabels {
    const find = (v: number) => options?.find((o) => o.Value === v)?.Label;
    return { on: find(1), off: find(0) };
}

export type ThumbIcons = "none" | "check" | "sunmoon";

export function readThumbIcons(raw: string | null | undefined): ThumbIcons {
    return raw === "check" || raw === "sunmoon" ? raw : "none";
}
