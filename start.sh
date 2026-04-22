#!/bin/bash

# AI Pet Assistant - Quick Start Script
# This script helps you get started in 30 seconds!

echo "🐾 AI Pet Assistant - Quick Start"
echo "=================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found!"
    echo "Install from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm not found!"
    echo "Install Node.js from: https://nodejs.org/"
    exit 1
fi

echo "✅ npm found: $(npm --version)"
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "✅ .env created!"
    echo ""
    echo "⚠️  IMPORTANT: Edit .env and add your Claude API key:"
    echo "   ANTHROPIC_API_KEY=sk-ant-v1-YOUR_KEY_HERE"
    echo ""
    echo "Get your API key from: https://console.anthropic.com/account/keys"
    echo ""
fi

# Check if node_modules exists
if [ ! -d node_modules ]; then
    echo "📦 Installing dependencies... (this may take a few minutes)"
    npm install
    echo ""
    echo "✅ Dependencies installed!"
    echo ""
fi

# Check if .env has API key
if ! grep -q "sk-ant" .env; then
    echo "⚠️  WARNING: No API key found in .env!"
    echo "Please edit .env and add:"
    echo "   ANTHROPIC_API_KEY=sk-ant-v1-YOUR_KEY_HERE"
    echo ""
    echo "Then run: npm start"
    exit 1
fi

echo "🚀 Starting AI Pet Assistant..."
echo ""
npm start
