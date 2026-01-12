export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 text-slate-900 dark:text-white">
            Welcome to Your App
          </h1>
          
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
            This is your home page. Start building your Next.js application here.
          </p>

          <div className="flex gap-4 justify-center">
            <a
              href="/about"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              About
            </a>
            <a
              href="/contact"
              className="px-6 py-3 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors dark:bg-slate-600"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
