#!/bin/sh
set -eu
mkdir -p public
cat archive/part* > bundle.tar.gz
echo '33afff1e5bb212c7864127eb708e9b171fba06407fb3ef95c031da939b474c2e  bundle.tar.gz' | sha256sum -c -
tar -xzf bundle.tar.gz -C public
rm bundle.tar.gz
python3 publish.py
