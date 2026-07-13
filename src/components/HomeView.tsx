import { Tab } from '../types';
import { motion } from 'motion/react';
import { Trophy, Code, Gamepad2, ArrowRight, MessageSquareCode } from 'lucide-react';

const avatarImg = '/src/assets/images/profile_avatar_1783573760923.jpg';

interface HomeViewProps {
  setActiveTab: (tab: Tab) => void;
  cheerCount: number;
  triggerCheer: () => void;
}

export default function HomeView({ setActiveTab, triggerCheer }: HomeViewProps) {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 pt-32 pb-16 flex flex-col md:flex-row items-center justify-between gap-12">
      {/* Left Text Intro Section */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1 space-y-6 text-center md:text-left"
      >
        <div className="inline-flex items-center gap-2 bg-black border-2 border-[#00f0ff] text-[#00f0ff] px-3 py-1 rounded-full text-xs font-mono font-bold uppercase shadow-[2px_2px_0px_0px_#ff007f] rotate-1">
          <span className="w-2.5 h-2.5 rounded-full bg-[#00f0ff] animate-pulse shadow-[0_0_8px_#00f0ff]" />
          系统在线营业中 | SYS_ONLINE
        </div>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white">
          我是{' '}
          <span className="relative inline-block mx-1">
            <span className="absolute inset-0 bg-[#ff007f] border-2 border-black rounded-lg transform -rotate-1 translate-y-1"></span>
            <span className="relative z-10 text-white px-3 py-0.5 inline-block transform -rotate-1">
              喜新恋旧
            </span>
          </span>
          ，<br className="hidden sm:inline" />
          一个{' '}
          <span className="relative inline-block mx-1">
            <span className="absolute inset-0 bg-[#00f0ff] border-2 border-black rounded-lg transform rotate-1 translate-y-1"></span>
            <span className="relative z-10 text-black px-3 py-0.5 inline-block transform rotate-1">
              自学AI的英专生
            </span>
          </span>
        </h1>

        <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto md:mx-0 font-sans leading-relaxed border-l-4 border-[#00f0ff] pl-4 bg-[#0c0d14]/50 py-2 pr-2 rounded-r-lg">
          这里是我的专属数字太空舱！作为一名大一英专新生，平时最爱和朋友去球场打羽毛球、打打 Steam 游戏。最近刚刚接触 AI 一个月，正在跟着各种好玩的教程动手尝试，感受跨界学习的乐趣。
        </p>

        {/* Dynamic Bento Cards of Hobbies */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {/* Badminton Quick Bento */}
          <div className="bg-[#0c0d14]/80 border-2 border-[#ffe600] rounded-xl p-3 shadow-[3px_3px_0px_0px_#ffe600] text-left hover:translate-y-[-2px] transition-transform">
            <div className="flex items-center justify-between mb-1.5">
              <Trophy className="w-5 h-5 text-[#ffe600]" />
              <span className="font-mono text-[10px] bg-black border border-[#ffe600] text-[#ffe600] px-1 rounded">RACKET</span>
            </div>
            <div className="font-display font-bold text-sm text-white">羽毛球爱好者</div>
            <div className="font-mono text-xs text-slate-400 mt-0.5">挥洒汗水 / 运动快乐</div>
          </div>

          {/* Steam Quick Bento */}
          <div className="bg-[#0c0d14]/80 border-2 border-[#ff007f] rounded-xl p-3 shadow-[3px_3px_0px_0px_#ff007f] text-left hover:translate-y-[-2px] transition-transform">
            <div className="flex items-center justify-between mb-1.5">
              <Gamepad2 className="w-5 h-5 text-[#ff007f]" />
              <span className="font-mono text-[10px] bg-black border border-[#ff007f] text-[#ff007f] px-1 rounded">STEAM</span>
            </div>
            <div className="font-display font-bold text-sm text-white">休闲游戏玩家</div>
            <div className="font-mono text-xs text-slate-400 mt-0.5">Steam 游戏 / 课余放松</div>
          </div>

          {/* Dev Quick Bento */}
          <div className="bg-[#0c0d14]/80 border-2 border-[#00f0ff] rounded-xl p-3 shadow-[3px_3px_0px_0px_#00f0ff] text-left hover:translate-y-[-2px] transition-transform">
            <div className="flex items-center justify-between mb-1.5">
              <Code className="w-5 h-5 text-[#00f0ff]" />
              <span className="font-mono text-[10px] bg-black border border-[#00f0ff] text-[#00f0ff] px-1 rounded">CODE</span>
            </div>
            <div className="font-display font-bold text-sm text-white">AI 自学萌新</div>
            <div className="font-mono text-xs text-slate-400 mt-0.5">刚接触 AI 提示词一个月</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4">
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab(Tab.Hobbies)}
            className="w-full sm:w-auto bg-black text-[#ff007f] font-display font-bold px-6 py-3.5 rounded-xl border-2 border-[#ff007f] shadow-[4px_4px_0px_0px_#ffe600] flex items-center justify-center gap-2 hover:bg-[#ff007f]/10 cursor-pointer"
          >
            去看看我的爱好
            <ArrowRight className="w-4 h-4" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab(Tab.About)}
            className="w-full sm:w-auto bg-black text-[#00f0ff] font-display font-bold px-6 py-3.5 rounded-xl border-2 border-[#00f0ff] shadow-[4px_4px_0px_0px_#ff007f] flex items-center justify-center gap-2 hover:bg-[#00f0ff]/10 cursor-pointer"
          >
            <MessageSquareCode className="w-4 h-4" />
            了解关于我
          </motion.button>
        </div>
      </motion.div>

      {/* Right Avatar & Creative Sticker Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 flex-shrink-0"
      >
        {/* Shadow Card behind */}
        <div className="absolute inset-0 bg-black border-4 border-[#ff007f] rounded-3xl transform rotate-3 shadow-[8px_8px_0px_0px_#00f0ff]" />
        
        {/* Front Card with Image */}
        <div className="absolute inset-0 bg-[#0c0d14] border-4 border-[#00f0ff] rounded-3xl overflow-hidden p-3 transform -rotate-1 flex flex-col justify-between shadow-[0_0_20px_rgba(0,240,255,0.15)]">
          <div className="w-full h-[82%] border-2 border-black rounded-2xl overflow-hidden relative">
            <img 
              src={avatarImg} 
              alt="喜新恋旧 Avatar" 
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Subtext like in John Carter's card */}
          <div className="h-[15%] flex items-center justify-between px-2">
            <span className="font-display font-bold text-sm tracking-tight text-white">
              喜新恋旧 / yukery
            </span>
            <span className="font-mono text-xs font-semibold text-[#00f0ff]">
              ⚡ CYBER_SPACE 2026
            </span>
          </div>
        </div>

        {/* Outside stickers that pop around the card */}
        <motion.div 
          animate={{ rotate: [12, 18, 12] }}
          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          className="absolute -top-6 -right-6 bg-[#ff007f] text-white border-2 border-black font-display font-bold text-xs px-3 py-1.5 rounded-lg shadow-[3px_3px_0px_0px_#00f0ff] rotate-12 cursor-pointer select-none hover:bg-pink-600"
          onClick={triggerCheer}
        >
          🏸 扣杀 +1!
        </motion.div>

        <motion.div 
          animate={{ rotate: [-8, -14, -8] }}
          transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
          className="absolute -bottom-4 -left-6 bg-[#39ff14] text-black border-2 border-black font-mono font-bold text-xs px-3 py-1 rounded-lg shadow-[3px_3px_0px_0px_#ff007f] -rotate-12 select-none"
        >
          🎮 STEAM GEEK
        </motion.div>
      </motion.div>
    </div>
  );
}
