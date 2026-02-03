# Getting Started Guide

Welcome to the Expense Reimbursement System! Follow these steps to get your application up and running.

## Prerequisites

Before you begin, make sure you have the following installed:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **PostgreSQL** (v13 or higher) - [Download here](https://www.postgresql.org/download/)
- **npm** or **yarn** package manager
- **Git** (optional, for version control)

## Step-by-Step Setup

### 1. Fix npm Permissions (if needed)

If you encounter permission errors with npm, run:

```bash
sudo chown -R $(id -u):$(id -g) "$HOME/.npm"
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- Prisma (ORM)
- Tailwind CSS
- TypeScript
- JWT authentication libraries
- OCR libraries
- And more...

### 3. Set Up Database

#### Create PostgreSQL Database

```bash
# Login to PostgreSQL
psql postgres

# Create database
CREATE DATABASE expense_reimbursement;

# Create user (optional)
CREATE USER expense_user WITH PASSWORD 'your_password';

# Grant privileges
GRANT ALL PRIVILEGES ON DATABASE expense_reimbursement TO expense_user;

# Exit
\q
```

### 4. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and update with your database credentials:

```env
DATABASE_URL="postgresql://expense_user:your_password@localhost:5432/expense_reimbursement?schema=public"
JWT_SECRET="generate-a-strong-random-secret-key-here"
NEXT_PUBLIC_API_URL="http://localhost:3000"
```

**Important**: Generate a strong JWT secret using:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 5. Run Database Migrations

```bash
# Generate Prisma Client
npx prisma generate

# Run migrations to create database tables
npx prisma migrate dev --name init
```

This will create all necessary tables:
- Companies
- Users
- Expenses
- Approvals
- ApprovalRules

### 6. (Optional) Seed Database

To add sample data for testing, you can create a seed script or use Prisma Studio:

```bash
npx prisma studio
```

This opens a browser-based database GUI where you can manually add test data.

### 7. Start Development Server

```bash
npm run dev
```

The application will be available at **http://localhost:3000**

## First Time Usage

### Create Your First Company

1. Open http://localhost:3000
2. Click "Get Started" or "Sign Up"
3. Fill in the company signup form:
   - **Company Name**: Your company name
   - **Country**: Select your country (this determines the default currency)
   - **Admin Name**: Your full name
   - **Email**: Your email address
   - **Password**: Choose a strong password

4. After signup, you'll be automatically logged in and redirected to the dashboard

### Explore the Features

As an **Admin** user, you can:

1. **Submit Expenses**
   - Click "Submit New Expense" from the dashboard
   - Fill in expense details or use OCR to scan a receipt
   - Submit for approval

2. **Manage Users** (Coming in settings page)
   - Add employees and managers
   - Assign roles
   - Set up team hierarchies

3. **Configure Approval Rules** (Coming in settings page)
   - Set up percentage-based approval
   - Define specific approvers
   - Create hybrid approval workflows

4. **Review Approvals**
   - Go to "Approvals" tab
   - Review pending expense requests
   - Approve or reject with comments

## Common Issues and Solutions

### Issue: npm permission errors

**Solution**: Run the permission fix command:
```bash
sudo chown -R $(id -u):$(id -g) "$HOME/.npm"
```

### Issue: Database connection error

**Solution**: 
1. Make sure PostgreSQL is running: `pg_isready`
2. Check your DATABASE_URL in `.env`
3. Verify database exists: `psql -l`

### Issue: Prisma Client not generated

**Solution**: 
```bash
npx prisma generate
```

### Issue: TypeScript errors

**Solution**: TypeScript errors during development are normal until all dependencies are installed. They will resolve after running `npm install`.

### Issue: Port 3000 already in use

**Solution**: Either:
1. Stop the process using port 3000
2. Or run on a different port:
```bash
PORT=3001 npm run dev
```

## Development Tips

### Database Management

```bash
# View database in GUI
npx prisma studio

# Reset database (WARNING: Deletes all data)
npx prisma migrate reset

# Create new migration
npx prisma migrate dev --name your_migration_name
```

### Code Quality

```bash
# Run linter
npm run lint

# Build for production
npm run build

# Start production server
npm start
```

### Debugging

- Check browser console for frontend errors
- Check terminal for backend API errors
- Use Prisma Studio to inspect database state
- Review API responses in Network tab

## Production Deployment

For production deployment, see the main README.md file for detailed instructions on:
- Building the production bundle
- Setting up production database
- Configuring environment variables
- Deploying to platforms like Vercel, AWS, or DigitalOcean

## Need Help?

- Check the main README.md for detailed documentation
- Review the code comments
- Check Prisma schema in `prisma/schema.prisma`
- Open an issue on GitHub

## What's Next?

After successfully setting up the application, you can:

1. **Customize the design**: Edit Tailwind config and component styles
2. **Add more features**: Extend the API and add new pages
3. **Configure approval workflows**: Set up complex approval rules
4. **Integrate with other tools**: Add Slack notifications, email alerts, etc.
5. **Deploy to production**: Follow production deployment guide

---

Happy expense tracking! 🚀
