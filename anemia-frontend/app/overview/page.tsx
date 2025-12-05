"use client";
export default function OverviewPage() {
  return (
    <div className="relative scroll-smooth bg-gradient-to-b from-white to-gray-100 text-gray-800 overflow-x-hidden min-h-screen">
      {/* Decorative background blue glow */}
      <div className="fixed inset-0 -z-10 bg-blue-100/20 blur-3xl animate-pulse-slow"></div>

      <div className="max-w-4xl mx-auto px-6 py-16 space-y-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-blue-600 animate-fadeIn">
          Understanding Anemia
        </h1>

        {[ 
          `Anemia is a medical condition characterized by a deficiency of red blood cells or hemoglobin in the blood. 
          Hemoglobin is the crucial protein responsible for carrying oxygen from the lungs to various tissues throughout 
          the body. When its levels fall below normal, the body's organs and muscles receive less oxygen, resulting in 
          fatigue, weakness, shortness of breath, and a variety of other symptoms. Anemia is not a disease itself but a 
          sign of an underlying health problem that needs proper investigation.`,

          `The causes of anemia can be diverse, ranging from nutritional deficiencies to chronic diseases. Iron deficiency 
          remains the most common cause, often resulting from inadequate dietary intake, poor absorption, or blood loss. 
          Other forms of anemia may arise due to vitamin B12 or folate deficiency, bone marrow disorders, genetic 
          conditions like thalassemia, chronic infections, or autoimmune diseases that affect red blood cell production. 
          Identifying the specific cause is essential as each type requires a different treatment approach.`,

          `In many cases, anemia develops gradually and may go unnoticed until it becomes severe. Common symptoms include 
          dizziness, pale skin, rapid heartbeat, headaches, and difficulty concentrating. Early detection through blood 
          tests plays a vital role in preventing complications such as organ damage or reduced physical performance. A 
          comprehensive evaluation typically includes hemoglobin levels, red blood cell count, hematocrit values, and 
          additional biochemical markers that help pinpoint the exact cause.`,

          `With advancements in healthcare and machine learning, predicting anemia risk has become more efficient. Modern 
          predictive models analyze patterns in a patient's blood data to quickly determine the likelihood of anemia. This 
          tool helps individuals monitor their health, seek early medical intervention, and make lifestyle or dietary 
          adjustments. Below, you can proceed to check your own risk level using the Anemia Prediction Tool.`,
        ].map((text, i) => (
          <p
            key={i}
            className={`text-lg md:text-xl px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors duration-300 animate-fadeIn`}
            style={{ animationDelay: `${i * 0.2}s` }}
          >
            {text}
          </p>
        ))}

        {/* Predict Button with animated multicolor gradient */}
        <div className="flex items-center justify-center gap-4 mt-6 relative">
          <a
            href="/predictions"
            className="relative inline-block px-8 py-3 font-semibold text-white rounded-full overflow-hidden text-lg shadow-lg"
          >
            {/* Animated Gradient Background */}
            <span className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-gradient-x blur-md opacity-70"></span>
            <span className="relative z-10 transform transition duration-300 hover:scale-105">
              Predict My Anemia
            </span>
          </a>

          {/* Animated Arrow */}
          <span className="text-blue-600 text-3xl font-bold animated-arrow">
            ➜
          </span>
        </div>
      </div>

      <style jsx>{`
        /* Arrow Animation (left-right) */
        @keyframes arrowMove {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(10px); }
        }
        .animated-arrow {
          display: inline-block;
          animation: arrowMove 1s infinite ease-in-out;
        }

        /* Fade in animation */
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease forwards;
        }

        /* Slow pulse background */
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.05); opacity: 0.7; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s infinite;
        }

        /* Gradient Animation for button */
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 4s ease infinite;
        }
      `}</style>
    </div>
  );
}
