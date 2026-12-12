"""Bound simulator tooling waits without terminating shared simulator services."""
import os, signal, subprocess, sys

seconds=float(sys.argv[1]); command=sys.argv[2:]
print('Simulator tool:', ' '.join(command), file=sys.stderr, flush=True)
process=subprocess.Popen(command,start_new_session=True)
try:
    raise SystemExit(process.wait(timeout=seconds))
except subprocess.TimeoutExpired:
    print(f'Simulator tooling timed out after {seconds:g}s: '+ ' '.join(command),file=sys.stderr,flush=True)
    os.killpg(process.pid,signal.SIGKILL)
    process.wait()
    raise SystemExit(124)
