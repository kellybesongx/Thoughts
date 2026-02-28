#!/bin/bash

echo "Rolling back..."
git checkout main~1
# pnpm install
npm install
echo "Rollback completed"
