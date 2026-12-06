import { test } from "node:test";
import assert from "node:assert/strict";
import { fieldOptionLabels, labelFor, readColor, readImage, readThumbIcons } from "../StyledSwitch/switch.ts";

test("readColor accepts hex, functional and named colours", () => {
    assert.equal(readColor("#1d00a3"), "#1d00a3");
    assert.equal(readColor(" #FFF "), "#FFF");
    assert.equal(readColor("#11223344"), "#11223344");
    assert.equal(readColor("rgb(10, 20, 30)"), "rgb(10, 20, 30)");
    assert.equal(readColor("hsla(120 50% 50% / 0.5)"), "hsla(120 50% 50% / 0.5)");
    assert.equal(readColor("RebeccaPurple"), "rebeccapurple");
});

test("readColor rejects empty and unsafe input", () => {
    assert.equal(readColor(""), undefined);
    assert.equal(readColor(null), undefined);
    assert.equal(readColor("#12"), undefined);
    assert.equal(readColor("red; background:url(x)"), undefined);
    assert.equal(readColor("url(javascript:alert(1))"), undefined);
});

test("readColor drops colour names the browser doesn't know", () => {
    const known = new Set(["red", "rebeccapurple"]);
    const supports = (_: string, v: string) => known.has(v);
    assert.equal(readColor("Red", supports), "red");
    assert.equal(readColor("val", supports), undefined);
    assert.equal(readColor("#abc", supports), "#abc");
});

test("readImage turns SVG markup into a data URI and keeps image URLs", () => {
    const svg = readImage('<svg viewBox="0 0 20 20"><circle r="5"/></svg>');
    assert.ok(svg?.startsWith("data:image/svg+xml;charset=utf-8,"));
    assert.ok(decodeURIComponent(svg!.split(",")[1]).includes('xmlns="http://www.w3.org/2000/svg"'));
    assert.equal(readImage("https://example.com/sun.png"), "https://example.com/sun.png");
    assert.equal(readImage("data:image/png;base64,AAAA"), "data:image/png;base64,AAAA");
});

test("readImage ignores anything else", () => {
    assert.equal(readImage(""), undefined);
    assert.equal(readImage("http://example.com/a.png"), undefined);
    assert.equal(readImage("javascript:alert(1)"), undefined);
    assert.equal(readImage("not an image"), undefined);
});

test("labelFor prefers custom text, then field labels, then fallback", () => {
    const fb = { on: "On", off: "Off" };
    assert.equal(labelFor(true, { on: "Enabled" }, { on: "Yes", off: "No" }, fb), "Enabled");
    assert.equal(labelFor(false, { on: "Enabled" }, { on: "Yes", off: "No" }, fb), "No");
    assert.equal(labelFor(false, { off: "  " }, {}, fb), "Off");
});

test("fieldOptionLabels maps Dataverse option values", () => {
    assert.deepEqual(fieldOptionLabels([{ Label: "No", Value: 0 }, { Label: "Yes", Value: 1 }]), { on: "Yes", off: "No" });
    assert.deepEqual(fieldOptionLabels(undefined), { on: undefined, off: undefined });
});

test("readThumbIcons defaults to none", () => {
    assert.equal(readThumbIcons("sunmoon"), "sunmoon");
    assert.equal(readThumbIcons("check"), "check");
    assert.equal(readThumbIcons("other"), "none");
    assert.equal(readThumbIcons(null), "none");
});
