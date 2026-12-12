#!/bin/sh
# Packs the hero camera for the web: WebP textures (quality 88), then meshopt geometry. 1.4 MB -> 557 KB, same look (343 KB after tools/lighten-model.mjs).
# The site's loader (src/lib/hero3d.ts) has the meshopt decoder. Run after tools/shrink-glb.py.
# usage: sh tools/pack-model.sh public/models/canon-at-1.glb
set -e
# afterwards, lighten the textures with tools/lighten-model.mjs
npx -y @gltf-transform/cli@4 webp "$1" /tmp/pack-webp.glb --quality 88
npx -y @gltf-transform/cli@4 meshopt /tmp/pack-webp.glb "$1" --level medium
