// Cut from the lab's own files by a script, not typed: the agent's log and the watcher's notes of
// lab/run.sh. Times are as in the files (UTC). LINE is one whole line of the log, 1,596 bytes, in
// pieces: m the machine's own, c what it put in the file, w the words of the menu, t when, n what,
// f which file, and x a length in characters where this Mac's own paths and a model's name stood.
export const LINE = [ [ "m", "{\"parentUuid\":\"321037c5-d4dd-40eb-8f70-8f784897e4aa\",\"isSidechain\":false,\"message\":{\"id\":\"msg_1797395209032980\",\"type\":\"message\",\"role\":\"assistant\",\"model\":\"" ],
  [ "x", 15 ],
  [ "m", "\",\"content\":[{\"type\":\"tool_use\",\"id\":\"toolu_1797395209032977\"," ],
  [ "n", "\"name\":\"Write\"" ],
  [ "m", ",\"input\":{\"file_path\":\"" ],
  [ "x", 98 ],
  [ "m", "/projects/tea-shop/" ],
  [ "f", "menu.html" ],
  [ "m", "\",\"content\":\"" ],
  [ "c", "<!doctype html>\\n<title>" ],
  [ "w", "The Corner Tea Shop" ],
  [ "c", "</title>\\n<link rel=\\\"stylesheet\\\" href=\\\"style.css\\\">\\n<h1>" ],
  [ "w", "The Corner Tea Shop" ],
  [ "c", "</h1>\\n<ul>\\n  <li>" ],
  [ "w", "Assam" ],
  [ "c", "</li>\\n  <li>" ],
  [ "w", "Earl Grey" ],
  [ "c", "</li>\\n  <li>" ],
  [ "w", "Mint" ],
  [ "c", "</li>\\n</ul>\\n" ],
  [ "m", "\"}}],\"stop_reason\":\"tool_use\",\"stop_sequence\":null,\"usage\":{\"input_tokens\":900,\"cache_creation_input_tokens\":0,\"cache_read_input_tokens\":0,\"output_tokens\":60,\"output_tokens_details\":{\"thinking_tokens\":0},\"server_tool_use\":{\"web_search_requests\":0,\"web_fetch_requests\":0},\"service_tier\":\"standard\",\"cache_creation\":{\"ephemeral_1h_input_tokens\":0,\"ephemeral_5m_input_tokens\":0},\"inference_geo\":\"\",\"iterations\":[],\"speed\":\"standard\",\"fallback_credit\":null},\"stop_details\":null},\"apiBlockIndex\":0,\"requestRef\":\"9ba6504b-5f7f-47dd-aaf7-d548ad44e226\",\"requestedModel\":\"" ],
  [ "x", 15 ],
  [ "m", "\",\"type\":\"assistant\",\"uuid\":\"a753a3d6-59ce-4c18-80c6-3c8c2811b99e\"," ],
  [ "t", "\"timestamp\":\"2026-12-16T04:26:52.038Z\"" ],
  [ "m", ",\"effort\":\"medium\",\"perTurnEffort\":\"medium\",\"userType\":\"external\",\"entrypoint\":\"sdk-cli\",\"cwd\":\"" ],
  [ "x", 98 ],
  [ "m", "/projects/tea-shop\",\"sessionId\":\"28ff4bf6-15cd-4791-b9f7-9460096ac8d4\",\"version\":\"2.1.314\",\"gitBranch\":\"HEAD\"}" ] ];
/** The same change in the notes: 232 bytes. */
export const NOTE = "{\"ts\": \"2026-12-16T04:26:52.038Z\", \"type\": \"file.created\", \"pid\": \"c8175264-9487-403d-b07c-8a964137b635\", \"session_id\": \"28ff4bf6-15cd-4791-b9f7-9460096ac8d4\", \"runtime\": \"claude_code\", \"path\": \"menu.html\", \"project_id\": \"tea-shop\"}";
/** Lines of the log, cut: t from its own timestamp, bytes, and the pieces shown, in their order. */
export const CUT = {
  "ask": {
    "t": "04:26:48",
    "bytes": 662,
    "cut": [
      "\"type\":\"user\"",
      "\"content\":\"Put our menu on a page, and the cakes, and the opening hours.\""
    ]
  },
  "menu": {
    "t": "04:26:52",
    "bytes": 1596,
    "cut": [
      "\"name\":\"Write\"",
      "/tea-shop/menu.html\""
    ]
  },
  "style": {
    "t": "04:26:55",
    "bytes": 1473,
    "cut": [
      "\"name\":\"Write\"",
      "/tea-shop/style.css\""
    ]
  },
  "edit": {
    "t": "04:26:58",
    "bytes": 1469,
    "cut": [
      "\"name\":\"Edit\"",
      "/tea-shop/menu.html\""
    ]
  },
  "n1": {
    "t": "04:29:04",
    "bytes": 1549,
    "cut": [
      "\"name\":\"Write\"",
      "/tea-shop/cakes.html\""
    ]
  },
  "n2": {
    "t": "04:31:10",
    "bytes": 1470,
    "cut": [
      "\"name\":\"Edit\"",
      "/tea-shop/cakes.html\""
    ]
  },
  "n3": {
    "t": "04:33:16",
    "bytes": 1482,
    "cut": [
      "\"name\":\"Edit\"",
      "/tea-shop/style.css\""
    ]
  },
  "n4": {
    "t": "04:35:22",
    "bytes": 1559,
    "cut": [
      "\"name\":\"Write\"",
      "/tea-shop/hours.html\""
    ]
  },
  "n5": {
    "t": "04:37:28",
    "bytes": 1493,
    "cut": [
      "\"name\":\"Edit\"",
      "/tea-shop/menu.html\""
    ]
  },
  "done": {
    "t": "04:37:29",
    "bytes": 1199,
    "cut": [
      "\"text\":\"Done.\""
    ]
  }
};
/** The notes, all ten lines, as the app keeps them: when, what, which file. */
export const NOTES = [
  { "t": "04:26:48", "type": "session.started", "path": "" },
  { "t": "04:26:52", "type": "file.created", "path": "menu.html" },
  { "t": "04:26:55", "type": "file.created", "path": "style.css" },
  { "t": "04:26:58", "type": "file.edited", "path": "menu.html" },
  { "t": "04:29:04", "type": "session.started", "path": "" },
  { "t": "04:29:04", "type": "file.created", "path": "cakes.html" },
  { "t": "04:31:10", "type": "file.edited", "path": "cakes.html" },
  { "t": "04:33:16", "type": "file.edited", "path": "style.css" },
  { "t": "04:35:22", "type": "file.created", "path": "hours.html" },
  { "t": "04:37:28", "type": "file.edited", "path": "menu.html" }
];
