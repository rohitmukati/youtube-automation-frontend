import { describe, expect, it } from "vitest";
import { SseParser } from "@/lib/sse";

describe("SseParser", () => {
  it("parses a complete event", () => {
    const parser = new SseParser();
    const events = parser.push('id: 3\nevent: snapshot\ndata: {"a":1}\n\n');
    expect(events).toEqual([{ event: "snapshot", data: '{"a":1}', id: "3" }]);
  });

  it("keeps an unfinished event until the rest arrives", () => {
    const parser = new SseParser();
    expect(parser.push("event: snapshot\ndata: {\"a\"")).toEqual([]);
    expect(parser.push(":1}\n\nevent: done\ndata: {}\n\n")).toEqual([
      { event: "snapshot", data: '{"a":1}', id: null },
      { event: "done", data: "{}", id: null },
    ]);
  });

  it("handles a line break that is split across chunks", () => {
    const parser = new SseParser();
    expect(parser.push("event: done\ndata: {}\n")).toEqual([]);
    expect(parser.push("\n")).toEqual([{ event: "done", data: "{}", id: null }]);
  });

  it("joins multi-line data and ignores comments and retry lines", () => {
    const parser = new SseParser();
    const events = parser.push("retry: 3000\n\n: ping\n\nevent: x\ndata: a\ndata: b\n\n");
    expect(events).toEqual([{ event: "x", data: "a\nb", id: null }]);
  });

  it("understands CRLF line endings", () => {
    const parser = new SseParser();
    expect(parser.push("event: done\r\ndata: {}\r\n\r\n")).toEqual([
      { event: "done", data: "{}", id: null },
    ]);
  });

  it("defaults the event name to message", () => {
    const parser = new SseParser();
    expect(parser.push("data: hi\n\n")).toEqual([{ event: "message", data: "hi", id: null }]);
  });
});
