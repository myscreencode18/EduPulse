#!/bin/bash

echo "🚀 Starting EduPulse Coaching System..."
echo ""

# Check if MongoDB is running
if ! command -v mongod &> /dev/null; then
  echo "⚠️  MongoDB not found. Please install MongoDB or use Docker."
  echo "   Docker: docker-compose up --build"
  exit 1
fi

# Install backend deps
echo "📦 Installing backend dependencies..."
cd backend && npm install

# Copy env if not exists
if [ ! -f .env ]; then
  cp .env.example .env
  echo "📄 Created .env from .env.example — please review settings"
fi

# Seed database
echo "🌱 Seeding database..."
node seed.js

# Install frontend deps
echo "📦 Installing frontend dependencies..."
cd ../frontend && npm install

echo ""
echo "✅ Setup complete!"
echo ""
echo "To start:"
echo "  Terminal 1 (Backend):  cd backend && npm run dev"
echo "  Terminal 2 (Frontend): cd frontend && npm start"
echo ""
echo "🔑 Credentials:"
echo "  Admin:   admin@edupulse.in / admin123"
echo "  Student: aryan@test.com / student123"
