#!/usr/bin/env bash
# Phases load + failover on the rented machine, in the fixed protocol order (homework README, "การวัด Serving").
#   nohup bash ai/run_load_failover.sh > /root/load.log 2>&1 &
set -u
cd /root/hw/app
export NONCE=qc99yzf6zhdq STUDENT_TAG=hw-37a-qc99yz HW_HOME=/root/hw HW_ROOT=/root/hw
S=/root/hw/results/serving
echo load > /root/hw/PHASE
for cfg in c1 c2 c3; do
  echo "== $(date -u +%T) start $cfg"
  bash ai/serve/cluster.sh start "$cfg" --model best
  python3 ai/loadgen/loadgen.py --config "$cfg"
done
echo "== $(date -u +%T) failover"
echo failover > /root/hw/PHASE
bash ai/serve/cluster.sh start c3 --model best
python3 ai/loadgen/failover.py
python3 ai/loadgen/summarize.py
echo "== $(date -u +%T) DONE"
