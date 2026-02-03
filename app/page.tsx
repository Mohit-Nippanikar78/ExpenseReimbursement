import Link from 'next/link';
import Button from '@/components/Button';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex justify-between items-center">
          <div className="text-2xl font-bold text-gray-800">💰 ExpenseTeam</div>
          <div className="flex gap-4">
            <Link href="/login">
              <Button variant="outline">Login</Button>
            </Link>
            <Link href="/signup">
              <Button variant="primary">Get Started</Button>
            </Link>
          </div>
        </nav>
      </header>

      <main className="container mx-auto px-4 py-16">
        {/* Hero Content */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Smart Expense Tracking,<br />
            <span className="text-brand">Simplified</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Empower your team with seamless, cloud-based tools designed
            to streamline expense management and efficiently
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/signup">
              <Button variant="primary" className="text-lg px-8 py-3">
                Get Started
              </Button>
            </Link>
            <Link href="/learn-more">
              <Button variant="outline" className="text-lg px-8 py-3">
                Learn More
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="text-4xl font-bold text-brand mb-2">24/7</div>
            <div className="text-gray-600">Companies Trusted</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-brand mb-2">10k+</div>
            <div className="text-gray-600">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-brand mb-2">200+</div>
            <div className="text-gray-600">Supported Countries</div>
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose Our Expense Management Solution?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-brand rounded-lg flex items-center justify-center text-2xl">
                💼
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Manage Investments Across Markets</h3>
                <p className="text-gray-600">
                  Track expenses across multiple currencies with real-time conversion rates
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-brand rounded-lg flex items-center justify-center text-2xl">
                📊
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Subscriptions in One Place</h3>
                <p className="text-gray-600">
                  Centralized platform for all your expense management needs
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-brand rounded-lg flex items-center justify-center text-2xl">
                🎯
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Advanced Market Insights</h3>
                <p className="text-gray-600">
                  Get detailed analytics and insights on your expense patterns
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-brand rounded-lg flex items-center justify-center text-2xl">
                ⚡
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Detailed Analytics</h3>
                <p className="text-gray-600">
                  Comprehensive reporting and data visualization tools
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tools Section */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-xl p-8 md:p-12 text-white mb-16">
          <div className="text-center mb-8">
            <div className="inline-block bg-brand text-black px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Integration
            </div>
            <h2 className="text-3xl font-bold mb-4">
              Workflow Integration with Popular Tools
            </h2>
            <p className="text-gray-300">
              Seamlessly connect with your favorite business tools
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            {['Slack', 'Jira', 'LinkedIn', 'Teams', 'Gmail', 'Notion', 'Drive', 'Zoom'].map((tool) => (
              <div key={tool} className="bg-white/10 rounded-lg p-6 text-center hover:bg-white/20 transition-colors">
                <div className="text-2xl mb-2">📱</div>
                <div className="font-medium">{tool}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <Link href="/signup">
            <Button variant="primary" className="text-lg px-8 py-3">
              Create Your Account
            </Button>
          </Link>
        </div>
      </main>

      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2025 ExpenseTeam. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
