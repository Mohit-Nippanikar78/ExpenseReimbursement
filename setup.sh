#!/bin/bash

echo "🚀 Setting up Expense Reimbursement System..."

# Fix npm permissions (if needed)
echo "📦 Checking npm permissions..."
if [ -d "$HOME/.npm" ]; then
    sudo chown -R $(id -u):$(id -g) "$HOME/.npm"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "🔧 Creating .env file..."
    cp .env.example .env
    echo "✅ .env file created. Please update it with your database credentials."
else
    echo "✅ .env file already exists."
fi

# Generate Prisma Client
echo "🔨 Generating Prisma Client..."
npx prisma generate

echo ""
echo "✅ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Update the DATABASE_URL in .env with your PostgreSQL credentials"
echo "2. Run 'npx prisma migrate dev --name init' to create the database schema"
echo "3. Run 'npm run dev' to start the development server"
echo ""
echo "🌐 The app will be available at http://localhost:3000"
