import React, { useEffect, useState } from "react";

const Counter = ({ target, duration }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 20);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 20);

    return () => clearInterval(timer);
  }, [target, duration]);

  return <span>{count.toLocaleString()}</span>;
};

const StatsSection = () => {
  return (
    <div className="bg-gradient-to-red from-blue-900 to-blue-700 text-black py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

          <div>
            <h2 className="text-2xl md:text-3xl font-bold">
              <Counter target={10000} duration={2000} />+
            </h2>
            <p className="text-sm mt-1 text-blue-700">Happy Users</p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold">
              ₹<Counter target={50} duration={2000} />Cr+
            </h2>
            <p className="text-sm mt-1 text-blue-700">Transactions</p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold">
              <Counter target={99} duration={2000} />%
            </h2>
            <p className="text-sm mt-1 text-blue-700">Uptime</p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold">
              24/7
            </h2>
            <p className="text-sm mt-1 text-blue-700">Support</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StatsSection;