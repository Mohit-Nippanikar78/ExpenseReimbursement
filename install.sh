#!/bin/bash

echo "🔧 Fixing npm permissions and installing dependencies..."
echo ""

# Try to fix npm permissions without sudo first
if [ -d "$HOME/.npm" ]; then
    echo "Attempting to fix npm cache permissions..."
    # Use current user's uid:gid
    if command -v sudo &> /dev/null; then
        echo "Please enter your password to fix npm permissions:"
        sudo chown -R $(id -u):$(id -g) "$HOME/.npm"
        echo "✅ Permissions fixed!"
    else
        echo "⚠️  Warning: Cannot fix permissions automatically."
        echo "Please run: sudo chown -R $(id -u):$(id -g) \"$HOME/.npm\""
        exit 1
    fi
fi

echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Dependencies installed successfully!"
    echo ""
    
    # Create .env if it doesn't exist
    if [ ! -f .env ]; then
        echo "🔧 Creating .env file..."
        cp .env.example .env
        echo "✅ .env file created. Please update it with your database credentials."
    fi
    
    echo ""
    echo "🔨 Generating Prisma Client..."
    npx prisma generate
    
    echo ""
    echo "✅ Setup complete!"
    echo ""
    echo "📝 Next steps:"
    echo "1. Update DATABASE_URL in .env with your PostgreSQL credentials"
    echo "2. Run 'npx prisma migrate dev --name init' to create the database"
    echo "3. Run 'npm run dev' to start the development server"
    echo ""
else
    echo ""
    echo "❌ Installation failed. Please check the errors above."
    echo ""
    echo "If you see permission errors, try running:"
    echo "  sudo chown -R $(id -u):$(id -g) \"$HOME/.npm\""
    echo "  npm cache clean --force"
    echo "  npm install"
    exit 1
fi
