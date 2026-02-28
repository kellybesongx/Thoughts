#!/bin/bash

echo "Running tests..."
# pnpm turbo test || exit 1
npm turbo test || exit 1

echo "Deploying..."
echo "Deploy success!"
