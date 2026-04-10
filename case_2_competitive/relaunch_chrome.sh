#!/bin/bash
pkill -f remote-debugging-port 2>/dev/null
sleep 2
echo "Chrome killed"
DISPLAY=:21 nohup bash ~/launch_chrome.sh > /tmp/chrome_launch.log 2>&1 &
sleep 5
cat /tmp/chrome_launch.log
curl -s http://127.0.0.1:9222/json/version 2>&1 | head -3
echo "Done"
