// The 139 bytes that carry our message, as captured on the wire (kafka/the-wire), and rebuilt
// byte for byte from Kafka's own schema here (lab/out.txt, step 1). Bytes 58 to 135 are the 78
// that go on the list; 125 to 134 are the ten letters of hello-wire.
export const HEX = "00 00 00 87 00 00 00 0d 00 00 00 06 00 0d 77 69 72 65 2d 70 72 6f 64 75 63 65 72 00 00 ff ff 00 00 05 dc 02 0c d6 34 93 62 4b 48 e2 94 00 bb 6a 14 00 1f 2e 02 00 00 00 00 4f 00 00 00 00 00 00 00 00 00 00 00 42 ff ff ff ff 02 28 eb a1 8f 00 00 00 00 00 00 00 00 01 a1 b1 66 0d b7 00 00 01 a1 b1 66 0d b7 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 01 20 00 00 00 01 14 68 65 6c 6c 6f 2d 77 69 72 65 00 00 00 00".split(" ");
export const KEPT = [58, 136];
export const TEXT = [125, 135];
