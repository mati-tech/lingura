import {describe,expect,it} from "vitest";
import {formatLevel} from "./format-level";
describe("formatLevel",()=>{it("normalises level identifiers",()=>{expect(formatLevel("a1")).toBe("A1");expect(formatLevel("c2")).toBe("C2");});});
