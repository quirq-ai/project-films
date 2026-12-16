// Turns each line of a text file into numbers that say what the line is about, with two
// models that ship with macOS. Nothing is downloaded and nothing is sent.
//
//   swift numbers.swift <texts.txt> <folder>
//
//   context.f32    NLContextualEmbedding, the average over the tokens of the line (512 numbers).
//                  The film's stand-in for the engine's own model, bge-small-en-v1.5 (384).
//   sentence.f32   NLEmbedding's older English sentence model (512 numbers), as a comparison.
import Foundation
import NaturalLanguage

let texts = try String(contentsOfFile: CommandLine.arguments[1], encoding: .utf8)
  .split(separator: "\n").map(String.init)
let out = URL(fileURLWithPath: CommandLine.arguments[2])

func unit(_ x: [Double]) -> [Float] {
  let n = x.reduce(0) { $0 + $1 * $1 }.squareRoot()
  return x.map { Float($0 / n) }
}
func save(_ rows: [[Float]], _ name: String) throws {
  var d = Data()
  for r in rows { r.withUnsafeBufferPointer { d.append(Data(buffer: $0)) } }
  try d.write(to: out.appendingPathComponent(name + ".f32"))
}

let context = NLContextualEmbedding(language: .english)!
try context.load()
try save(texts.map { s in
  let r = try context.embeddingResult(for: s, language: .english)
  var sum = [Double](repeating: 0, count: context.dimension), n = 0.0
  r.enumerateTokenVectors(in: s.startIndex..<s.endIndex) { v, _ in
    for i in 0..<v.count { sum[i] += v[i] }
    n += 1
    return true
  }
  return unit(sum.map { $0 / max(1, n) })
}, "context")

let sentence = NLEmbedding.sentenceEmbedding(for: .english)!
try save(texts.map { unit(sentence.vector(for: $0)!) }, "sentence")
print("\(texts.count) lines, \(context.dimension) numbers each from the model that reads in context, \(sentence.dimension) from the older one")
