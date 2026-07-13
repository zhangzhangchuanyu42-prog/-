import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Code, Trophy, Gamepad, Zap, Calendar, GraduationCap, Briefcase, Sparkles } from 'lucide-react';

const avatarImg = '/src/assets/images/profile_avatar_1783573760923.jpg';

interface AboutViewProps {
  cheerCount: number;
  triggerCheer: () => void;
}

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
  emoji: string;
}

export default function AboutView({ cheerCount, triggerCheer }: AboutViewProps) {
  const [floatingItems, setFloatingItems] = useState<FloatingHeart[]>([]);
  const emojis = ['🏸', '❤️', '🔥', '🏸', '🎮', '⭐️', '⚡'];

  const handleSupportClick = (e: MouseEvent<HTMLButtonElement>) => {
    // Trigger parent cheer state
    triggerCheer();

    // Create a floating item at the click location
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - 15;
    const y = e.clientY - rect.top - 20;
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    const newItem: FloatingHeart = {
      id: Date.now() + Math.random(),
      x,
      y,
      emoji,
    };

    setFloatingItems((prev) => [...prev, newItem]);

    // Cleanup after animation completes
    setTimeout(() => {
      setFloatingItems((prev) => prev.filter((item) => item.id !== newItem.id));
    }, 1200);
  };

  // 主线副本 (Main Quests)
  const mainQuests = [
    {
      id: 'main-1',
      period: '大一 · 基础修炼',
      title: '英语专业基本功',
      subtitle: 'Main Quest 01',
      desc: '每天背单词、练口语，打牢英语专业基本功。虽然有些枯燥，但这是探险的基础。',
      color: '#39ff14',
    },
    {
      id: 'main-2',
      period: '最近一个月',
      title: '野生 AI 自学探索',
      subtitle: 'Main Quest 02',
      desc: '大一刚接触 AI 一个月，自学提示词大模型与简单前端，默默搭建出了这个专属空间。',
      color: '#00f0ff',
    },
    {
      id: 'main-3',
      period: '大二阶段',
      title: '努力备战专四',
      subtitle: 'Main Quest 03',
      desc: '作为英语专业最重要的关卡之一，打好坚实的基本功，争取在专业四级考试（TEM-4）中取得理想的成绩！',
      color: '#a855f7',
    },
  ];

  // 支线副本 (Side Quests)
  const sideQuests = [
    {
      id: 'side-1',
      period: '课余运动',
      title: '羽毛球场 · 快乐挥拍',
      subtitle: 'Side Quest 01',
      desc: '最喜欢的解压方式！在球场上奔跑，和球友双打切磋，流一身汗超级爽快。',
      color: '#ffe600',
    },
    {
      id: 'side-2',
      period: '兴趣放松',
      title: 'Steam 游戏玩家',
      subtitle: 'Side Quest 02',
      desc: '课后打打休闲或冒险游戏，探索各种奇妙世界，给学习生活充充电。',
      color: '#ff007f',
    },
    {
      id: 'side-3',
      period: '游戏目标',
      title: '5E 冲上 A 段位',
      subtitle: 'Side Quest 03',
      desc: '在 5E 对战平台上刻苦磨炼枪法和身法，和队友们默契配合，早日打上 A 段位！',
      color: '#fdba74',
    },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pt-32 pb-16 space-y-16">
      {/* Upper Profile Section - Fusing Image 2 layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* Left Side: Profile Circle from Image 2 */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="col-span-1 md:col-span-5 flex justify-center"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80">
            {/* Outer dashed/solid neo-brutalist circle */}
            <div className="absolute inset-0 bg-[#ff007f] border-4 border-black rounded-full shadow-[6px_6px_0px_0px_#00f0ff]" />
            
            {/* Inner Content circle with computer/avatar */}
            <div className="absolute inset-2 bg-[#0c0d14] border-4 border-[#00f0ff] rounded-full overflow-hidden flex items-center justify-center">
              <img 
                src={avatarImg} 
                alt="Profile illustration" 
                className="w-full h-full object-cover transition-all duration-300 hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </motion.div>

        {/* Right Side: Achievements / Experience Counters from Image 2 */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="col-span-1 md:col-span-7 space-y-6"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-white">
            是谁躲在这些{' '}
            <span className="relative inline-block px-2">
              <span className="absolute inset-0 bg-[#00f0ff] border-2 border-black rounded transform -rotate-1 translate-y-0.5"></span>
              <span className="relative z-10 text-black font-bold">跨界创造</span>
            </span>{' '}
            的背后？
          </h2>

          <p className="text-slate-300 text-base leading-relaxed">
            我是 yukery，网络代号 <strong>“喜新恋旧”</strong>。真实身份其实是一个喜欢打羽毛球、大一刚开始接触 AI 和简单前端开发的普通二本英专生！
            这学期除了专业课背单词和口语练习，最近一个月才刚开始了解 AI 的玩法和各种模型接入。
            虽然完全没有计算机的背景，但能试着用英语来了解技术概念，也给我的大学生活多了不少有趣的跨界体验。
          </p>

          {/* Quick Stats Block with Neo-brutalist items */}
          <div className="space-y-4">
            <div className="flex gap-4 items-start p-3 bg-[#0c0d14]/80 border-2 border-[#00f0ff]/70 rounded-xl shadow-[3px_3px_0px_0px_#ff007f] hover:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all">
              <div className="bg-black border border-[#00f0ff] p-2 rounded-lg text-[#00f0ff]">
                <Code className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-white">AI 自学新星 (一个月)</h4>
                <p className="text-xs text-slate-400 mt-0.5">刚刚接触大语言模型和提示词一个月。虽然还在起步，但我正努力用简单有趣的方式，把大模型和网页交互结合起来。</p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-3 bg-[#0c0d14]/80 border-2 border-[#00f0ff]/70 rounded-xl shadow-[3px_3px_0px_0px_#ff007f] hover:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all">
              <div className="bg-black border border-[#39ff14] p-2 rounded-lg text-[#39ff14]">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-white">大一在读 & 备战专四中</h4>
                <p className="text-xs text-slate-400 mt-0.5">大一英专在读，正在积累词汇、夯实基础，积极备战专四。能利用英语背景去阅读英文技术文档，对我的自学之路很有帮助。</p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-3 bg-[#0c0d14]/80 border-2 border-[#00f0ff]/70 rounded-xl shadow-[3px_3px_0px_0px_#ff007f] hover:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all">
              <div className="bg-black border border-[#ffe600] p-2 rounded-lg text-[#ffe600]">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-white">羽毛球爱好者</h4>
                <p className="text-xs text-slate-400 mt-0.5">热爱羽毛球，空闲时最喜欢在球场上和球友们对练、双打。流一身汗是大学生活里最棒的解压方式。</p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-3 bg-[#0c0d14]/80 border-2 border-[#00f0ff]/70 rounded-xl shadow-[3px_3px_0px_0px_#ff007f] hover:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all">
              <div className="bg-black border border-[#ff007f] p-2 rounded-lg text-[#ff007f]">
                <Gamepad className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-white">Steam 休闲游戏玩家</h4>
                <p className="text-xs text-slate-400 mt-0.5">喜欢各种好玩的 Steam 游戏，是课余放松的好伙伴。在探索各种奇妙世界的同时，偶尔也能学到几个英文单词。</p>
              </div>
            </div>
          </div>

          {/* Interactive Support button - Fusing Image 3 "支持Ta" */}
          <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSupportClick}
                className="relative bg-black text-[#ff007f] border-2 border-[#ff007f] font-display font-bold text-sm px-6 py-3 rounded-full shadow-[3px_3px_0px_0px_#00f0ff] flex items-center gap-2 hover:bg-[#ff007f]/10 cursor-pointer select-none overflow-hidden"
              >
                <span>支持 Ta！(给个赞)</span>
                <span className="bg-[#ff007f] text-white text-xs px-2 py-0.5 rounded-full border border-black font-mono shadow-[0_0_4px_#ff007f]">
                  {cheerCount}
                </span>
                
                {/* Floating animated emojis */}
                <AnimatePresence>
                  {floatingItems.map((item) => (
                    <motion.span
                      key={item.id}
                      initial={{ opacity: 1, scale: 0.8, x: item.x, y: item.y }}
                      animate={{ opacity: 0, scale: 1.8, y: item.y - 120, x: item.x + (Math.random() * 40 - 20) }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.2, ease: 'easeOut' }}
                      className="absolute text-lg select-none pointer-events-none"
                    >
                      {item.emoji}
                    </motion.span>
                  ))}
                </AnimatePresence>
              </motion.button>
            </div>
            
            <p className="text-xs text-slate-400 font-mono text-center sm:text-left">
              * 点击按钮给博主充能，会随机爆出羽毛球、爱心或游戏手柄哦！
            </p>
          </div>
        </motion.div>
      </div>

      {/* Experience Path / Timeline */}
      <div className="pt-8 space-y-8">
        <div className="text-center md:text-left space-y-2">
          <h3 className="font-display text-2xl font-bold flex items-center justify-center md:justify-start gap-2 text-white">
            <Zap className="w-6 h-6 text-[#ffe600] fill-[#ffe600] animate-pulse" />
            副本挑战 & 个人历程
          </h3>
          <p className="text-sm text-[#00f0ff] font-mono">My quest logs: Main Story & Side Quests</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Main Quests Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b-2 border-[#00f0ff]/30">
              <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-ping" />
              <h4 className="font-display font-bold text-lg text-[#00f0ff] tracking-wider uppercase">⚔️ 主线副本 (Main Quests)</h4>
            </div>

            <div className="space-y-6">
              {mainQuests.map((event, idx) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-[#0c0d14]/80 border-2 border-[#00f0ff]/30 hover:border-[#00f0ff] rounded-2xl p-5 shadow-[4px_4px_0px_0px_#00f0ff] hover:shadow-[6px_6px_0px_0px_#00f0ff] hover:translate-y-[-2px] transition-all duration-200"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-mono text-[9px] font-bold bg-black text-[#00f0ff] px-2 py-0.5 rounded border border-[#00f0ff]">
                      {event.period}
                    </span>
                    <span className="font-display font-bold text-[10px] text-[#ff007f] tracking-wider uppercase">
                      {event.subtitle}
                    </span>
                  </div>

                  <h5 className="font-display font-bold text-base text-white mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: event.color }} />
                    {event.title}
                  </h5>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                    {event.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Side Quests Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b-2 border-[#ff007f]/30">
              <span className="w-2 h-2 rounded-full bg-[#ff007f] animate-ping" />
              <h4 className="font-display font-bold text-lg text-[#ff007f] tracking-wider uppercase">🔮 支线副本 (Side Quests)</h4>
            </div>

            <div className="space-y-6">
              {sideQuests.map((event, idx) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-[#0c0d14]/80 border-2 border-[#ff007f]/30 hover:border-[#ff007f] rounded-2xl p-5 shadow-[4px_4px_0px_0px_#ff007f] hover:shadow-[6px_6px_0px_0px_#ff007f] hover:translate-y-[-2px] transition-all duration-200"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-mono text-[9px] font-bold bg-black text-[#ff007f] px-2 py-0.5 rounded border border-[#ff007f]">
                      {event.period}
                    </span>
                    <span className="font-display font-bold text-[10px] text-[#00f0ff] tracking-wider uppercase">
                      {event.subtitle}
                    </span>
                  </div>

                  <h5 className="font-display font-bold text-base text-white mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: event.color }} />
                    {event.title}
                  </h5>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                    {event.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* 近期任务 (Recent Tasks) */}
        <div className="pt-10 space-y-6">
          <div className="text-center md:text-left space-y-2">
            <h3 className="font-display text-2xl font-bold flex items-center justify-center md:justify-start gap-2 text-white">
              <Sparkles className="w-6 h-6 text-[#ff007f] animate-pulse" />
              近期任务 (Recent Tasks)
            </h3>
            <p className="text-sm text-[#ffe600] font-mono">Ongoing limited-time events and goals</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Goal 1: 去北京见薛之谦 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-[#0c0d14]/80 border-2 border-[#ff007f]/30 hover:border-[#ff007f] rounded-2xl p-6 shadow-[4px_4px_0px_0px_#ff007f] hover:shadow-[6px_6px_0px_0px_#ff007f] hover:translate-y-[-2px] transition-all duration-200 flex flex-col sm:flex-row items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-[#ff007f]/10 border border-[#ff007f] flex items-center justify-center text-xl shadow-[0_0_12px_rgba(255,0,127,0.3)] shrink-0">
                🎤
              </div>
              <div className="flex-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                  <span className="font-mono text-[9px] font-bold bg-black text-[#ff007f] px-2 py-0.5 rounded border border-[#ff007f]">
                    限时挑战 (EPIC)
                  </span>
                  <span className="font-display font-bold text-[10px] text-slate-400 tracking-wider">
                    EVENT QUEST 01
                  </span>
                </div>
                <h4 className="font-display font-bold text-lg text-white mb-1">去北京见薛之谦</h4>
                <p className="text-xs text-slate-400">
                  买票、订车、出发！奔向北京去看心仪已久的薛之谦演唱会，线下大合唱走起！
                </p>
              </div>
            </motion.div>

            {/* Goal 2: 努力入门AI */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-[#0c0d14]/80 border-2 border-[#00f0ff]/30 hover:border-[#00f0ff] rounded-2xl p-6 shadow-[4px_4px_0px_0px_#00f0ff] hover:shadow-[6px_6px_0px_0px_#00f0ff] hover:translate-y-[-2px] transition-all duration-200 flex flex-col sm:flex-row items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff] flex items-center justify-center text-xl shadow-[0_0_12px_rgba(0,240,255,0.3)] shrink-0">
                🤖
              </div>
              <div className="flex-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                  <span className="font-mono text-[9px] font-bold bg-black text-[#00f0ff] px-2 py-0.5 rounded border border-[#00f0ff]">
                    进行中 (ACTIVE)
                  </span>
                  <span className="font-display font-bold text-[10px] text-slate-400 tracking-wider">
                    EVENT QUEST 02
                  </span>
                </div>
                <h4 className="font-display font-bold text-lg text-white mb-1">努力入门AI</h4>
                <p className="text-xs text-slate-400">
                  学习大语言模型、提示词工程与实用 AI 应用开发，运用人工智能为创意和日常效率强力赋能！
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
