function Hero() {
  return (
    <section className="w-full bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-12">
        
        {/* Left Content */}
        <div>
          <span className="text-blue-600 font-semibold bg-blue-100 px-4 py-1 rounded-full text-sm">
            Secure & Trusted Banking
          </span>

          <h1 className="mt-6 text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Smart Banking, <br />
            Simplified & Secure
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            Manage accounts, track transactions, apply for loans, 
            and monitor your finances — all in one secure platform.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button className="px-6 py-3 bg-blue-900 text-white rounded-xl hover:bg-blue-700 transition">
              Get Started
            </button>

            <button className="px-6 py-3 border border-blue-900 text-blue-900 rounded-xl hover:bg-blue-900 hover:text-white transition">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img 
            src="https://illustrations.popsy.co/gray/web-design.svg" 
            alt="Bank Dashboard"
            className="w-full max-w-md"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;