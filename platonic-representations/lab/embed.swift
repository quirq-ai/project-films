// Shows 1,024 emoji to a model that sees and their names to models that read, using only
// what ships with macOS, and saves each model's rows of numbers.
//
//   swift embed.swift <folder>
//
// The models:
//   see_2019   Vision's image feature print, revision 1 (macOS 10.15, 2019). The system
//              header calls it the print of the first image classifier. This is the film's
//              "model that sees".
//   see_2023   The same request, revision 2 (macOS 14). Apple says the picture model it
//              ships since macOS Ventura learned from pairs of images and text, so this one
//              may have learned from words. It is here for comparison only.
//   read_sentence  NLEmbedding's English sentence model: the film's "model that reads".
//   read_word      NLEmbedding's English word model, averaged over the words of the name.
//   read_context   NLContextualEmbedding, averaged over the tokens of the name.
import CoreGraphics
import CoreText
import Foundation
import NaturalLanguage
import Vision

let out = URL(fileURLWithPath: CommandLine.arguments[1])
let N = 1024, SIDE = 360

// Every single-character emoji that is drawn in colour by default, in code point order,
// without skin tones and flag letters. The first 1,024 are used.
var items: [(emoji: String, name: String)] = []
for v in UInt32(0x80)...UInt32(0x1FFFF) {
  guard let s = Unicode.Scalar(v), items.count < N else { continue }
  let p = s.properties
  if p.isEmojiPresentation, !p.isEmojiModifier, !(0x1F1E6...0x1F1FF).contains(v), let name = p.name {
    items.append((String(Character(s)), name.lowercased()))
  }
}

func draw(_ e: String, size: CGFloat, gray: CGFloat, turn: CGFloat) -> CGImage {
  let c = CGContext(data: nil, width: SIDE, height: SIDE, bitsPerComponent: 8, bytesPerRow: 0,
                    space: CGColorSpace(name: CGColorSpace.sRGB)!,
                    bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
  c.setFillColor(CGColor(red: gray, green: gray, blue: gray, alpha: 1))
  c.fill(CGRect(x: 0, y: 0, width: SIDE, height: SIDE))
  let mid = CGFloat(SIDE) / 2
  c.translateBy(x: mid, y: mid); c.rotate(by: turn * .pi / 180); c.translateBy(x: -mid, y: -mid)
  let font = CTFontCreateWithName("AppleColorEmoji" as CFString, size, nil)
  let key = NSAttributedString.Key(kCTFontAttributeName as String)
  let line = CTLineCreateWithAttributedString(NSAttributedString(string: e, attributes: [key: font]))
  let b = CTLineGetImageBounds(line, c)
  c.textPosition = CGPoint(x: mid - b.width / 2 - b.minX, y: mid - b.height / 2 - b.minY)
  CTLineDraw(line, c)
  return c.makeImage()!
}

func see(_ image: CGImage, revision: Int) throws -> [Float] {
  let r = VNGenerateImageFeaturePrintRequest()
  r.revision = revision
  r.imageCropAndScaleOption = .scaleFill
  try VNImageRequestHandler(cgImage: image, options: [:]).perform([r])
  let o = r.results!.first!
  return o.data.withUnsafeBytes { p in
    o.elementType == .float ? Array(p.bindMemory(to: Float.self)) : p.bindMemory(to: Double.self).map { Float($0) }
  }
}

func save(_ rows: [[Float]], _ name: String, quiet: Bool = false) throws {
  var d = Data()
  for r in rows { r.withUnsafeBufferPointer { d.append(Data(buffer: $0)) } }
  try d.write(to: out.appendingPathComponent(name + ".f32"))
  if !quiet { print("\(name): \(rows.count) rows of \(rows[0].count) numbers") }
}

print("things: \(items.count), from \(items.first!.name) to \(items.last!.name)")

// As drawn for the film: 260 pt on white, upright.
let plain = items.map { draw($0.emoji, size: 260, gray: 1, turn: 0) }
try save(try plain.map { try see($0, revision: 1) }, "see_2019")
try save(try plain.map { try see($0, revision: 2) }, "see_2023")

// The same things drawn 18 ways, to see whether an answer depends on the drawing.
var way = 0
for size in [170.0, 215.0, 260.0] {
  for turn in [-20.0, 0.0, 20.0] {
    for gray in [1.0, 0.85] {
      let rows = try items.map { e in
        try autoreleasepool { try see(draw(e.emoji, size: size, gray: gray, turn: turn), revision: 1) }
      }
      try save(rows, "drawn_\(way)", quiet: true)
      way += 1
    }
  }
}
print("drawn \(way) ways: 3 sizes, 3 angles, 2 backgrounds")

let sentence = NLEmbedding.sentenceEmbedding(for: .english)!
try save(items.map { sentence.vector(for: $0.name)!.map { Float($0) } }, "read_sentence")

let word = NLEmbedding.wordEmbedding(for: .english)!
var unknown = 0
try save(items.map { item in
  let vs = item.name.split { !$0.isLetter }.compactMap { word.vector(for: String($0)) }
  if vs.isEmpty { unknown += 1; return [Float](repeating: 0, count: word.dimension) }
  return (0..<word.dimension).map { i in Float(vs.reduce(0) { $0 + $1[i] } / Double(vs.count)) }
}, "read_word")
print("names with no word the word model knows: \(unknown)")

let context = NLContextualEmbedding(language: .english)!
try context.load()
try save(items.map { item in
  let r = try context.embeddingResult(for: item.name, language: .english)
  var sum = [Double](repeating: 0, count: context.dimension), n = 0.0
  r.enumerateTokenVectors(in: item.name.startIndex..<item.name.endIndex) { v, _ in
    for i in 0..<v.count { sum[i] += v[i] }
    n += 1
    return true
  }
  return sum.map { Float($0 / max(1, n)) }
}, "read_context")

let j = try JSONSerialization.data(withJSONObject: items.map { $0.name })
try j.write(to: out.appendingPathComponent("names.json"))
