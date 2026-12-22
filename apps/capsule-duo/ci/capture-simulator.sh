# Sourced by the unsigned simulator jobs. Never operates on original test devices.
CAPSULE_CI_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
capsule_tool() { python3 "$CAPSULE_CI_ROOT/run-with-timeout.py" "$@"; }
capsule_cleanup() {
  capsule_tool 45 xcrun simctl shutdown "$1" >/dev/null 2>&1 || true
  capsule_tool 45 xcrun simctl delete "$1" >/dev/null 2>&1 || true
}
capsule_diagnostics() {
  local capsule_device="$1" capsule_name="$2" capsule_data="$3" capsule_pid="${4:-}"
  cp "$capsule_data/tmp/debug-progress.txt" "$RUNNER_TEMP/shots/$capsule_name-debug.txt" 2>/dev/null || true
  capsule_tool 30 xcrun simctl io "$capsule_device" screenshot --display=1 "$RUNNER_TEMP/shots/$capsule_name-native.png" || true
  if [ -z "$capsule_pid" ]; then capsule_pid="$(pgrep -f "$capsule_device.*CapsuleDuo.app/CapsuleDuo" | head -1 || true)"; fi
  if [[ "$capsule_pid" =~ ^[0-9]+$ ]]; then sample "$capsule_pid" 2 -file "$RUNNER_TEMP/shots/$capsule_name-process-sample.txt" 2>/dev/null || true; fi
  capsule_tool 30 xcrun simctl spawn "$capsule_device" log show --last 2m --predicate 'process == "CapsuleDuo"' --style compact 2>/dev/null | tail -60 || true
}
capsule_capture() {
  local capsule_device="$1" capsule_name="$2"; shift 2
  local capsule_bundle=com.ctnetworkstudios.capsuleduo capsule_data capsule_launch capsule_pid
  capsule_tool 30 xcrun simctl terminate "$capsule_device" "$capsule_bundle" >/dev/null 2>&1 || true
  # Use a clean disposable device for the second group of Duo captures.
  if [ "$capsule_name" = welcome ]; then
    [ "$capsule_device" = "$dev" ] && [ -d "$app" ] || return 1
    capsule_cleanup "$capsule_device"
    dev="$(capsule_tool 600 xcrun simctl create "Dear Tomorrow CI second $GITHUB_RUN_ID" "$device_type" "$runtime")" || return 1
    capsule_device="$dev"
    capsule_tool 420 xcrun simctl bootstatus "$dev" -b || return 1
    capsule_tool 180 xcrun simctl install "$dev" "$app" || return 1
  fi
  capsule_data="$(capsule_tool 150 xcrun simctl get_app_container "$capsule_device" "$capsule_bundle" data)" || return 1
  if [ "$capsule_name" = selftest ]; then
    rm -f "$capsule_data/tmp/selftest.json" || return 1
  fi
  rm -f "$capsule_data"/tmp/snapshot-*.png "$capsule_data/tmp/debug-progress.txt" "$capsule_data/tmp/layout.txt"
  if ! capsule_launch="$(capsule_tool 120 xcrun simctl launch "$capsule_device" "$capsule_bundle" -CapsuleDemo -CapsuleSnapshot "$@")"; then
    capsule_diagnostics "$capsule_device" "$capsule_name" "$capsule_data"; return 1
  fi
  echo "$capsule_launch"
  capsule_pid="$(printf '%s' "$capsule_launch" | awk '{print $NF}')"
  for attempt in $(seq 1 45); do [ -s "$capsule_data/tmp/snapshot-2.png" ] && break; sleep 2; done
  cp "$capsule_data/tmp/debug-progress.txt" "$RUNNER_TEMP/shots/$capsule_name-debug.txt" 2>/dev/null || true
  cp "$capsule_data/tmp/layout.txt" "$RUNNER_TEMP/shots/$capsule_name-layout.txt" 2>/dev/null || true
  cat "$capsule_data/tmp/debug-progress.txt" 2>/dev/null || true
  if [ ! -s "$capsule_data/tmp/snapshot-2.png" ]; then capsule_diagnostics "$capsule_device" "$capsule_name" "$capsule_data" "$capsule_pid"; return 1; fi
  for capsule_file in "$capsule_data"/tmp/snapshot-*.png; do
    cp "$capsule_file" "$RUNNER_TEMP/shots/$capsule_name-$(basename "$capsule_file")" || return 1
  done
  echo "Completed genuine simulator captures: $capsule_name"
}
