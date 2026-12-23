cd /home/user/brightside/hist
for k in emu moon dance blackhole molasses spin rabbits yamaguchi jump sleep; do (cd $k && python3 make_voice.py >/dev/null 2>&1 && python3 ../../chain.py . | tail -1 && python3 make_voice.py | grep -c OVERLAP | sed "s/^/$k overlaps: /") & done; wait
