// A ZIP archive with every entry stored (no compression), as the APK sets the lab opens are (.apks: a base APK and its splits). Used to hand a multi-APK install of adb
// (pm install-create / install-write / install-commit, pm install with several paths) to the page's own APK-set path. No zip64: up to 4 GiB in all. No process.*.

const CRC_TABLE = (() => { const table = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; table[n] = c >>> 0; } return table; })();
export function crc32(bytes) { let crc = 0xffffffff; for (let i = 0; i < bytes.length; i++) crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8); return (crc ^ 0xffffffff) >>> 0; }

/** files: [{ name, bytes: Uint8Array }] -> Uint8Array of a stored ZIP. */
export function storedZip(files) {
  const encoder = new TextEncoder(), parts = [], central = []; let offset = 0;
  for (const { name, bytes } of files) {
    const nameBytes = encoder.encode(name), crc = crc32(bytes), local = new Uint8Array(30 + nameBytes.length), view = new DataView(local.buffer);
    view.setUint32(0, 0x04034b50, true); view.setUint16(4, 10, true); view.setUint16(6, 0x0800, true); view.setUint16(8, 0, true); view.setUint32(10, 0x00210000, true);   // UTF-8 names; 1980-01-01 00:00
    view.setUint32(14, crc, true); view.setUint32(18, bytes.length, true); view.setUint32(22, bytes.length, true); view.setUint16(26, nameBytes.length, true); local.set(nameBytes, 30);
    const record = new Uint8Array(46 + nameBytes.length), entry = new DataView(record.buffer);
    entry.setUint32(0, 0x02014b50, true); entry.setUint16(4, 10, true); entry.setUint16(6, 10, true); entry.setUint16(8, 0x0800, true); entry.setUint16(10, 0, true); entry.setUint32(12, 0x00210000, true);
    entry.setUint32(16, crc, true); entry.setUint32(20, bytes.length, true); entry.setUint32(24, bytes.length, true); entry.setUint16(28, nameBytes.length, true); entry.setUint32(42, offset, true); record.set(nameBytes, 46);
    parts.push(local, bytes); central.push(record); offset += local.length + bytes.length;
    if (offset > 0xffffffff) throw new Error('the APKs are over 4 GiB together');
  }
  const centralSize = central.reduce((sum, record) => sum + record.length, 0), end = new Uint8Array(22), tail = new DataView(end.buffer);
  tail.setUint32(0, 0x06054b50, true); tail.setUint16(8, files.length, true); tail.setUint16(10, files.length, true); tail.setUint32(12, centralSize, true); tail.setUint32(16, offset, true);
  const out = new Uint8Array(offset + centralSize + 22); let at = 0;
  for (const part of [...parts, ...central, end]) { out.set(part, at); at += part.length; }
  return out;
}
