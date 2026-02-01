"use client";

interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({ onStart }: Readonly<WelcomeScreenProps>) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 flex items-center justify-center p-4">
      <div className="text-center max-w-2xl">
        {/* Logo/Icon */}
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-lg">
            <span className="text-4xl">🛍️</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Smart Shopping Assistant
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-blue-100 mb-8">
          Your AI-powered guide from product discovery to checkout
        </p>

        {/* Features */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <span className="text-2xl mb-2 block">🎁</span>
            <p className="text-sm text-blue-100">Find Gifts</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <span className="text-2xl mb-2 block">🔍</span>
            <p className="text-sm text-blue-100">Discover Products</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <span className="text-2xl mb-2 block">⚖️</span>
            <p className="text-sm text-blue-100">Compare Items</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <span className="text-2xl mb-2 block">🛒</span>
            <p className="text-sm text-blue-100">Easy Checkout</p>
          </div>
        </div>

        {/* Example Conversations */}
        <div className="bg-white/10 backdrop-blur rounded-lg p-6 mb-12 text-left">
          <p className="text-blue-100 text-sm font-semibold mb-4">
            Try asking me:
          </p>
          <ul className="space-y-2 text-blue-100 text-sm">
            <li>✓ "I need a gift for my girlfriend"</li>
            <li>✓ "Show me winter jackets under $100"</li>
            <li>✓ "What's the difference between these two jackets?"</li>
            <li>✓ "Do you have this in medium?"</li>
            <li>✓ "How do I apply my discount code?"</li>
          </ul>
        </div>

        {/* CTA Button */}
        <button
          onClick={onStart}
          className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-transform"
        >
          Start Shopping Now 👉
        </button>

        {/* Footer */}
        <p className="text-blue-100 text-sm mt-8">
          Powered by Next.js + AI • Always here to help
        </p>
      </div>
    </main>
  );
}
