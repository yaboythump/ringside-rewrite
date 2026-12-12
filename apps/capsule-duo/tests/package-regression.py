"""Run the production Swift parser and model against hostile files and legacy JSON."""
from pathlib import Path
import subprocess, tempfile
base = Path(__file__).resolve().parents[1] / 'ios/CapsuleDuo'
sharing = (base/'Sharing.swift').read_text()
package = sharing[sharing.index('enum CapsuleFileError:'):sharing.index('extension CapsuleStore {')]
model = (base/'CapsuleStore.swift').read_text().split('enum CapsuleError:')[0]
model = model.replace('import UIKit','').replace('import UserNotifications','')
tests = r'''
let original = CapsulePackage.pack(manifest: Data("{}".utf8), files: [("voice.m4a", Data([1,2,3]))])
let decoded = try CapsulePackage.unpack(original)
precondition(decoded.manifest == Data("{}".utf8) && decoded.files[0].1 == Data([1,2,3]))
func rejects(_ bytes: Data) {
    do { _ = try CapsulePackage.unpack(bytes); fatalError("Accepted malformed package") }
    catch { }
}
for length in 0..<original.count { rejects(Data(original.prefix(length))) }
rejects(original + Data([0]))
rejects(Data("DTCAPSULE1".utf8) + Data([255,255,255,255]))
rejects(CapsulePackage.pack(manifest: Data(), files: Array(repeating: ("x", Data()), count: 65)))
let legacy = #"{"id":"00000000-0000-0000-0000-000000000001","title":"Old memory","note":"Keep me","createdAt":"2026-01-01T00:00:00Z","lock":{"date":{"_0":"2027-01-01T00:00:00Z"}},"duration":0,"photoCount":0}"#
let decoder = JSONDecoder(); decoder.dateDecodingStrategy = .iso8601
let capsule = try decoder.decode(Capsule.self, from: Data(legacy.utf8))
precondition(capsule.isWritten == nil && capsule.note == "Keep me")
precondition(!capsule.canOpen(at: Date(timeIntervalSince1970: 0)))
let encoder = JSONEncoder(); encoder.dateEncodingStrategy = .iso8601
precondition(try decoder.decode(Capsule.self, from: encoder.encode(capsule)) == capsule)
print("PASS: package roundtrip, every truncated prefix, trailing data, oversized manifest, excessive file count, legacy capsule decoding and roundtrip, date lock")
'''.replace('precondition(try decoder.decode(Capsule.self, from: encoder.encode(capsule)) == capsule)', 'let roundtrip = try decoder.decode(Capsule.self, from: encoder.encode(capsule))\nprecondition(roundtrip == capsule)')
with tempfile.TemporaryDirectory() as temp:
    source = Path(temp)/'main.swift';source.write_text(model+'\n'+package+'\n'+tests)
    subprocess.run(['swift', str(source)], check=True)
