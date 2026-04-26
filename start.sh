#!/bin/bash
echo ""
echo "╔══════════════════════════════════════════╗"
echo "║        AI Resume Builder - Starting      ║"
echo "╚══════════════════════════════════════════╝"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
  echo "❌ Node.js not found. Install from https://nodejs.org"
  exit 1
fi

# Check .env
if [ ! -f .env ]; then
  echo "❌ .env file missing. Copy .env.example to .env and add your API key."
  exit 1
fi

# Install deps if needed
if [ ! -d node_modules ]; then
  echo "📦 Installing dependencies..."
  npm install
fi

echo "✅ Starting server..."
echo ""
node server/index.js
