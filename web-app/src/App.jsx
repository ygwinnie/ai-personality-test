import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { getSampledQuestions, calculateResult } from './data';
import { RefreshCcw, Share2, ChevronRight } from 'lucide-react';

function App() {
  const [activeQuestions, setActiveQuestions] = useState([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [stage, setStage] = useState('quiz'); // 'quiz', 'name_input', 'results'
  const [username, setUsername] = useState('');

  // 初始化抽题
  useEffect(() => {
    setActiveQuestions(getSampledQuestions());
  }, []);

  const handleAnswer = (score) => {
    const qId = activeQuestions[currentQIndex].id;
    const newAnswers = { ...answers, [qId]: score };
    setAnswers(newAnswers);

    if (currentQIndex < activeQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQIndex(prev => prev + 1);
      }, 200); 
    } else {
      setTimeout(() => {
        setStage('name_input'); // 进入输入昵称阶段
      }, 200);
    }
  };

  const handleNameSubmit = (e) => {
    e.preventDefault();
    const name = e.target.elements.username.value;
    if (name.trim()) {
      setUsername(name.trim());
      setStage('results'); // 进入最终结果页
    }
  };

  const restart = () => {
    setStage('quiz');
    setUsername('');
    setCurrentQIndex(0);
    setAnswers({});
    setActiveQuestions(getSampledQuestions());
  };

  if (activeQuestions.length === 0) return null;

  if (stage === 'name_input') {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold mb-4">最后一步！</h2>
          <p className="text-xl text-gray-400 mb-8">输入你的昵称，生成专属 AI 人格卡片</p>
          <form onSubmit={handleNameSubmit} className="flex flex-col items-center gap-4">
            <input
              type="text"
              name="username"
              placeholder="请输入你的昵称..."
              required
              maxLength="10"
              className="bg-gray-800 border-2 border-gray-700 rounded-lg px-4 py-3 text-center text-xl w-72 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="px-8 py-3 bg-purple-600 hover:bg-purple-700 rounded-full font-bold text-xl transition-colors"
            >
              ✨ 生成卡片
            </motion.button>
          </form>
        </motion.div>
      </div>
    )
  }

  if (stage === 'results') {
    const { scores, result } = calculateResult(answers, activeQuestions);
    // 为了视觉美观，基础分 +1，防止数值为0时图形消失
    const chartData = [
      { subject: '探索率 (Epsilon)', A: scores.E + 1, fullMark: 4 },
      { subject: '学习率 (Alpha)', A: scores.A + 1, fullMark: 4 },
      { subject: '折扣因子 (Gamma)', A: scores.G + 1, fullMark: 4 },
    ];

    return (
      <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
        {/* 卡片容器 */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gray-800 rounded-3xl p-8 max-w-2xl w-full shadow-2xl border border-gray-700"
        >
          {/* 卡片抬头 */}
          <div className="text-center border-b-2 border-dashed border-gray-600 pb-4 mb-6">
            <h3 className="text-lg font-bold text-purple-400">RL Personality Test Report</h3>
            <h1 className="text-3xl font-bold">{username}的 AI 人格卡片</h1>
          </div>
          
          {/* 核心结果 */}
          <div className="text-center mb-8">
            <div className="text-8xl mb-4 animate-bounce">{result.icon}</div>
            <h2 className="text-3xl font-bold mb-2">你是 <span className={result.color}>{result.name}</span></h2>
            <p className="text-gray-400 italic text-lg mb-4">{result.quote}</p>
            <div className="bg-gray-700/50 p-4 rounded-xl text-left">
              <p className="mb-2"><strong>AI 评语：</strong>{result.desc}</p>
              <p className="font-mono text-sm text-green-400">Recommended Params: {result.advice}</p>
            </div>
          </div>

          <div className="h-64 w-full mb-8">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                <PolarGrid stroke="#4b5563" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 4]} tick={false} axisLine={false} />
                <Radar name="My Stats" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* 操作按钮 */}
          <div className="flex gap-4 justify-center">
            <button 
              onClick={restart}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-full font-bold transition-colors"
            >
              <RefreshCcw size={20} /> 再测一次
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const currentQ = activeQuestions[currentQIndex];
  const progress = ((currentQIndex + 1) / activeQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-indigo-950 flex flex-col overflow-hidden relative font-sans">
      {/* 进度条 */}
      <div className="w-full h-2 bg-gray-800">
        <motion.div 
          className="h-full bg-gradient-to-r from-blue-400 to-purple-500"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 relative">
        <div className="absolute top-8 left-8 text-white/50 font-mono text-xl">
          {currentQIndex + 1} / {activeQuestions.length}
        </div>

        <AnimatePresence mode='wait'>
          <motion.div
            key={currentQ.id}
            initial={{ x: 300, opacity: 0, rotate: 5 }}
            animate={{ x: 0, opacity: 1, rotate: 0 }}
            exit={{ x: -300, opacity: 0, rotate: -5 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="w-full max-w-4xl"
          >
            {/* 问题卡片 */}
            <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8 min-h-[200px] flex items-center justify-center text-center">
              <h1 className="text-2xl sm:text-4xl font-bold text-gray-800 leading-tight">
                {currentQ.question}
              </h1>
            </div>

            {/* 选项按钮区域 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {currentQ.options.map((opt, idx) => (
                <motion.button
                  key={idx}
                  whileHover={{ scale: 1.02, translateY: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleAnswer(opt.score)}
                  className={`
                    ${opt.color} text-white p-8 rounded-2xl shadow-lg 
                    flex flex-col items-center justify-center gap-4 
                    transition-shadow hover:shadow-2xl text-left sm:text-center
                    group h-64 sm:h-80
                  `}
                >
                  {/* 图标或形状装饰 (可选) */}
                  <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mb-2 font-bold text-xl">
                    {idx === 0 ? "A" : "B"}
                  </div>
                  
                  <span className="text-3xl font-bold block">{opt.label}</span>
                  <span className="text-white/90 text-lg font-medium leading-snug max-w-[80%]">
                    {opt.sub}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* 背景装饰 */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
         <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
         <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>
    </div>
  );
}

export default App;