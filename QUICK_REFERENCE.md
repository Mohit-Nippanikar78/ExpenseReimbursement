# Expense Reimbursement System - Quick Reference

## 🎨 Design System

### Brand Colors
- **Primary**: `#F7AF2C` (Yellow/Gold)
- **Secondary**: `#F8BF56` (Light Yellow)
- **Dark Accent**: `#C58C23` (Dark Gold)

### CSS Classes (Tailwind)
- `bg-brand` - Primary background
- `bg-brand-light` - Secondary background
- `bg-brand-dark` - Dark accent background
- `text-brand` - Primary text color
- `btn-primary` - Primary button style
- `btn-secondary` - Secondary button style
- `btn-outline` - Outlined button style

## 📁 Key Files

| File | Purpose |
|------|---------|
| `app/layout.tsx` | Root layout with global styles |
| `app/page.tsx` | Landing page |
| `app/login/page.tsx` | Login page |
| `app/signup/page.tsx` | Signup page |
| `app/dashboard/page.tsx` | Main dashboard |
| `app/expenses/page.tsx` | Expenses list |
| `app/expenses/submit/page.tsx` | Submit expense form |
| `app/approvals/inbox/page.tsx` | Approval inbox |
| `lib/auth.ts` | Authentication utilities |
| `lib/db.ts` | Database connection |
| `lib/approvalEngine.ts` | Approval workflow logic |
| `lib/ocr.ts` | OCR receipt scanning |
| `lib/currency.ts` | Currency conversion |
| `prisma/schema.prisma` | Database schema |
| `tailwind.config.ts` | Tailwind configuration |

## 🗄️ Database Models

### Company
- `id`, `name`, `country`, `currency`
- Relations: users, expenses, approvalRules

### User
- `id`, `email`, `password`, `name`, `role`
- `managerId` (self-referencing for hierarchy)
- Roles: ADMIN, MANAGER, EMPLOYEE

### Expense
- `id`, `amount`, `currency`, `amountInBase`
- `category`, `description`, `date`, `status`
- Relations: submitter, approvals

### Approval
- `id`, `expenseId`, `approverId`
- `step`, `decision`, `comment`, `decidedAt`

### ApprovalRule
- `id`, `name`, `sequence`, `condition`, `hybrid`
- JSON fields for flexible configuration

## 🔐 API Routes

### Authentication
```typescript
POST /api/auth/signup
POST /api/auth/login
GET  /api/auth/me
```

### Expenses
```typescript
GET  /api/expenses
POST /api/expenses
GET  /api/expenses/:id
```

### Approvals
```typescript
GET  /api/approvals/inbox
POST /api/approvals/:id/decision
```

### Dashboard
```typescript
GET  /api/dashboard/stats
```

### OCR
```typescript
POST /api/ocr/upload
```

## 🚀 Quick Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm start                # Start production server
npm run lint             # Run ESLint

# Database
npx prisma generate      # Generate Prisma Client
npx prisma migrate dev   # Run migrations
npx prisma studio        # Open database GUI
npx prisma migrate reset # Reset database (WARNING)

# Setup
chmod +x setup.sh        # Make setup script executable
./setup.sh               # Run setup script
```

## 📊 Component Props

### Button
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  children: React.ReactNode;
  className?: string;
  // ...HTML button attributes
}
```

### Input
```typescript
interface InputProps {
  label?: string;
  error?: string;
  // ...HTML input attributes
}
```

### Modal
```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}
```

### ExpenseForm
```typescript
interface ExpenseFormData {
  amount: number;
  currency: string;
  category: string;
  description: string;
  date: string;
  receiptUrl?: string;
}
```

## 🔄 Approval Engine Logic

### Percentage Approval
```typescript
{
  type: "PERCENTAGE",
  value: 0.6,  // 60% threshold
  approvers: ["userId1", "userId2", "userId3"]
}
```

### Specific Approver
```typescript
{
  type: "SPECIFIC",
  userId: "cfo_user_id"
}
```

### Hybrid
```typescript
{
  type: "HYBRID",
  percentage: 0.6,
  specificUserId: "cfo_user_id"
}
```

## 🌍 External APIs Used

| API | Purpose | Endpoint |
|-----|---------|----------|
| RestCountries | Get country currency | `https://restcountries.com/v3.1/alpha/{code}` |
| ExchangeRate | Currency conversion | `https://api.exchangerate-api.com/v4/latest/{base}` |

## 🎯 User Workflows

### Employee Workflow
1. Login → Dashboard
2. Submit Expense (with/without OCR)
3. View expense status
4. Track approval progress

### Manager Workflow
1. Login → Dashboard
2. View pending approvals
3. Review expense details
4. Approve/Reject with comments
5. Submit own expenses

### Admin Workflow
1. Setup company during signup
2. Add users and configure roles
3. Create approval rules
4. Override approvals if needed
5. View all company expenses

## 📱 Responsive Breakpoints

```css
sm:  640px   /* Small devices */
md:  768px   /* Medium devices */
lg:  1024px  /* Large devices */
xl:  1280px  /* Extra large devices */
2xl: 1536px  /* 2X Extra large devices */
```

## 🔒 Security Checklist

- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ Role-based access control
- ✅ Tenant isolation (companyId)
- ✅ Input validation
- ✅ SQL injection prevention (Prisma)
- ⚠️ Rate limiting (to be added)
- ⚠️ CSRF protection (to be added)

## 📝 Environment Variables

```env
DATABASE_URL="postgresql://user:password@localhost:5432/expense_reimbursement"
JWT_SECRET="your-secret-key"
NEXT_PUBLIC_API_URL="http://localhost:3000"
```

## 🎨 Styling Patterns

### Card Layout
```tsx
<div className="card">
  {/* Content */}
</div>
```

### Button Variants
```tsx
<Button variant="primary">Submit</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="outline">View</Button>
<Button variant="danger">Delete</Button>
```

### Form Layout
```tsx
<form className="space-y-4">
  <Input label="Field" name="field" />
  <Button type="submit">Submit</Button>
</form>
```

---

**Pro Tip**: Keep this file handy for quick reference during development!
