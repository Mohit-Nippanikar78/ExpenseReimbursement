# Expense Reimbursement System

A comprehensive expense management platform built with Next.js, featuring smart expense tracking, multi-level approval workflows, OCR receipt scanning, and multi-currency support.

## 🚀 Features

- **Smart Expense Tracking**: Submit and track expenses with ease
- **Multi-Level Approval Workflows**: Configurable approval rules with percentage-based and specific approver logic
- **OCR Receipt Scanning**: Automatically extract data from receipt images using Tesseract.js
- **Multi-Currency Support**: Automatic currency conversion with real-time exchange rates
- **Role-Based Access Control**: Admin, Manager, and Employee roles with different permissions
- **Company Management**: Multi-tenant architecture supporting multiple companies
- **Real-Time Dashboard**: Visual analytics and expense insights
- **Modern UI**: Clean, responsive design with Tailwind CSS using brand colors (#F7AF2C, #F8BF56)

## 📋 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT-based auth with bcrypt
- **Styling**: Tailwind CSS
- **OCR**: Tesseract.js
- **Currency API**: exchangerate-api.com
- **Country Data**: restcountries.com

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/expense-reimbursement.git
   cd expense-reimbursement
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and configure:
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/expense_reimbursement?schema=public"
   JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
   NEXT_PUBLIC_API_URL="http://localhost:3000"
   ```

4. **Set up the database**
   ```bash
   npx prisma migrate dev --name init
   npx prisma generate
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Project Structure

```
/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── signup/page.tsx
│   ├── dashboard/page.tsx
│   ├── expenses/
│   │   ├── page.tsx
│   │   ├── submit/page.tsx
│   │   └── [id]/page.tsx
│   ├── approvals/
│   │   └── inbox/page.tsx
│   ├── company/
│   │   └── settings/page.tsx
│   ├── api/
│   │   ├── auth/
│   │   ├── expenses/
│   │   ├── approvals/
│   │   ├── dashboard/
│   │   └── ocr/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Modal.tsx
│   ├── ExpenseForm.tsx
│   ├── ExpenseList.tsx
│   ├── ApprovalStepper.tsx
│   ├── OCRScanner.tsx
│   └── CurrencyAmount.tsx
├── lib/
│   ├── auth.ts
│   ├── db.ts
│   ├── approvalEngine.ts
│   ├── ocr.ts
│   └── currency.ts
├── prisma/
│   └── schema.prisma
├── package.json
├── tailwind.config.ts
└── README.md
```

## 🎨 Design Tokens

The application uses a consistent color scheme:

- **Primary**: `#F7AF2C` (brand color)
- **Secondary**: `#F8BF56` (lighter shade)
- **Dark**: `#C58C23` (darker accent)

These colors are configured in `tailwind.config.ts` and used throughout the application.

## 🔐 User Roles

1. **Admin**
   - Full system access
   - Create and manage users
   - Configure approval rules
   - Override approvals
   - View all company expenses

2. **Manager**
   - Submit expenses
   - Approve team expenses
   - View team member expenses

3. **Employee**
   - Submit expenses
   - View own expenses
   - Track approval status

## 💼 Approval Engine

The approval engine supports multiple approval strategies:

### Percentage-Based Approval
```json
{
  "type": "PERCENTAGE",
  "value": 0.6,
  "approvers": ["user1", "user2", "user3"]
}
```
Requires 60% of approvers to approve.

### Specific Approver
```json
{
  "type": "SPECIFIC",
  "userId": "cfo_user_id"
}
```
Requires approval from a specific user (e.g., CFO).

### Hybrid Approach
```json
{
  "type": "HYBRID",
  "percentage": 0.6,
  "specificUserId": "cfo_user_id"
}
```
Approves if either the specific approver approves OR the percentage threshold is met.

## 🌍 Multi-Currency Support

- Automatic currency detection based on company country during signup
- Real-time currency conversion using exchangerate-api
- All expenses stored in both original and base currency
- Support for USD, EUR, GBP, INR, JPY, and more

## 📸 OCR Receipt Scanning

- Drag & drop receipt images
- Automatic extraction of:
  - Amount
  - Currency
  - Date
  - Merchant name
- Pre-fills expense form with extracted data
- Supports PNG, JPG, JPEG, GIF formats

## 🔒 Security

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Tenant isolation (company-level data separation)
- Input validation and sanitization

## 📊 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new company and admin user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Expenses
- `GET /api/expenses` - List expenses
- `POST /api/expenses` - Create expense
- `GET /api/expenses/:id` - Get expense details

### Approvals
- `GET /api/approvals/inbox` - Get pending approvals
- `POST /api/approvals/:id/decision` - Approve or reject

### OCR
- `POST /api/ocr/upload` - Upload and parse receipt

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

## 🚀 Deployment

### Production Build
```bash
npm run build
npm start
```

### Environment Variables (Production)
Ensure all environment variables are properly set:
- `DATABASE_URL` - Production database connection string
- `JWT_SECRET` - Strong secret key for JWT tokens
- `NEXT_PUBLIC_API_URL` - Production API URL

## 🧪 Development

### Database Operations
```bash
# Create migration
npx prisma migrate dev --name migration_name

# Reset database
npx prisma migrate reset

# Open Prisma Studio
npx prisma studio
```

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, email support@expenseteam.com or open an issue on GitHub.

---

Built with ❤️ using Next.js and TypeScript
