"use client";

export default function AITrainer() {
  return (
    <div className="min-h-screen bg-linear-to-tr from-indigo-900 via-purple-800 to-pink-700 text-white px-6 py-12">

      {/* Heading */}
      <div className="text-center mb-14 animate-fadeIn">
        <h1 className="text-4xl font-extrabold tracking-wide">
          🤖 AI Trainer
        </h1>
        <p className="mt-4 text-white/90 text-lg">
          Shaping intelligent systems with human guidance
        </p>
      </div>

      {/* Main Card */}
      <div className="max-w-5xl mx-auto bg-white/10 backdrop-blur-2xl rounded-3xl p-10 shadow-2xl animate-slideUp">

        {/* Intro */}
        <h2 className="text-2xl font-bold text-yellow-300 mb-4">
          What Does an AI Trainer Do?
        </h2>

        <p className="text-white/90 leading-relaxed mb-8">
          An <span className="text-pink-300 font-semibold">AI Trainer</span> works
          between humans and machines. They train AI models using labeled data,
          evaluate responses, fix errors, and ensure that AI behaves ethically,
          accurately, and helpfully in real-world situations.
        </p>

        {/* Core Responsibilities */}
        <h3 className="text-xl font-semibold text-cyan-300 mb-4">
          Core Responsibilities
        </h3>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="feature-card from-orange-400 to-yellow-500">
            <h4>🧠 Data Labeling</h4>
            <p>Annotating text, images, and audio for AI learning.</p>
          </div>

          <div className="feature-card from-green-400 to-emerald-500">
            <h4>🎯 Model Evaluation</h4>
            <p>Testing AI responses and improving accuracy.</p>
          </div>

          <div className="feature-card from-cyan-400 to-blue-500">
            <h4>🛡 Ethical Training</h4>
            <p>Reducing bias and ensuring safe AI behavior.</p>
          </div>
        </div>

        {/* Skills */}
        <h3 className="text-xl font-semibold text-pink-300 mb-4">
          Required Skills
        </h3>

        <ul className="grid md:grid-cols-2 gap-4 text-white/90 mb-10">
          <li>✔ Strong communication & language understanding</li>
          <li>✔ Basic knowledge of AI & Machine Learning</li>
          <li>✔ Attention to detail</li>
          <li>✔ Critical thinking & problem solving</li>
          <li>✔ Understanding of human behavior</li>
          <li>✔ Data analysis mindset</li>
        </ul>

        {/* Tools */}
        <h3 className="text-xl font-semibold text-yellow-300 mb-4">
          Tools & Platforms
        </h3>

        <div className="flex flex-wrap gap-3 mb-10">
          {["ChatGPT", "Labeling Tools", "Python", "Spreadsheets", "AI Dashboards", "Annotation Platforms"].map(tool => (
            <span
              key={tool}
              className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-sm"
            >
              {tool}
            </span>
          ))}
        </div>

        {/* Use Cases */}
        <h3 className="text-xl font-semibold text-green-300 mb-4">
          Where AI Trainers Work
        </h3>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="feature-card from-purple-400 to-pink-500">
            <h4>💬 Chatbots</h4>
            <p>Training conversational AI systems.</p>
          </div>

          <div className="feature-card from-indigo-400 to-blue-500">
            <h4>🖼 Computer Vision</h4>
            <p>Teaching AI to recognize images & videos.</p>
          </div>

          <div className="feature-card from-teal-400 to-cyan-500">
            <h4>🗣 Voice Assistants</h4>
            <p>Improving speech & voice recognition.</p>
          </div>
        </div>
      </div>

      <p className="text-center mt-14 text-sm text-white/70">
        Designed for a next-gen AI Portfolio ✨
      </p>

      {/* Styles */}
      <style jsx>{`
        .feature-card {
          background: linear-gradient(to bottom right, var(--tw-gradient-stops));
          border-radius: 1.5rem;
          padding: 1.5rem;
          color: #000;
          box-shadow: 0 15px 30px rgba(0,0,0,0.25);
          transition: all 0.4s ease;
        }
        .feature-card:hover {
          transform: translateY(-10px) scale(1.03);
          box-shadow: 0 25px 45px rgba(0,0,0,0.35);
        }
        .animate-fadeIn {
          animation: fadeIn 1.2s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 1.3s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

    </div>
  );
}
