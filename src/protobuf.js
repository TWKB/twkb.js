/**
 * Functions to decode a subset of types from protobuf encoding
 * See https://developers.google.com/protocol-buffers/docs/encoding
 */

export function readVarInt64 (ta_struct) {
  let cursor = ta_struct.cursor
  let nVal = 0
  let multiplier = 1
  let nByte

  while (true) {
    nByte = ta_struct.buffer[cursor]
    cursor++
    nVal += (nByte & 0x7f) * multiplier
    if ((nByte & 0x80) === 0) {
      ta_struct.cursor = cursor
      return nVal
    }
    multiplier *= 128
  }
}

export function readVarSInt64 (ta_struct) {
  const nVal = readVarInt64(ta_struct)
  return unzigzag(nVal)
}

export function unzigzag (nVal) {
  if ((nVal % 2) === 0)
    return nVal / 2
  return -((nVal + 1) / 2)
}
