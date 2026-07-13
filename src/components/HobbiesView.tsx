import { useState, useEffect, FormEvent, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HobbySubTab, GearItem, BadmintonRival, SteamGame } from '../types';
import { 
  Flame, ShieldAlert, Award, ChevronRight, ShoppingBag, Swords, UserPlus, 
  Gamepad2, ListMusic, MessageSquare, Plus, Trash2, Trophy, Clock, Medal, Sparkles
} from 'lucide-react';

const avatarImg = '/src/assets/images/profile_avatar_1783573760923.jpg';

interface HobbiesViewProps {
  cheerCount: number;
  triggerCheer: () => void;
}

export default function HobbiesView({ cheerCount, triggerCheer }: HobbiesViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<HobbySubTab>(HobbySubTab.Badminton);
  
  // Local storage state for user's guestbook / steam comments
  const [comments, setComments] = useState<{ id: string; author: string; text: string; date: string }[]>([]);
  const [newCommentAuthor, setNewCommentAuthor] = useState('');
  const [newCommentText, setNewCommentText] = useState('');

  // Local storage state for support index (increases Badminton score)
  const [badmintonSupport, setBadmintonSupport] = useState(7983);

  // Active gear item detail modal state
  const [selectedGear, setSelectedGear] = useState<GearItem | null>(null);

  // Seed initial comments if none exist
  useEffect(() => {
    const savedComments = localStorage.getItem('steam_comments');
    if (savedComments) {
      setComments(JSON.parse(savedComments));
    } else {
      const defaultComments = [
        { id: '1', author: '老王 (羽球双打搭档)', text: '上次那个双打配合绝了，网前雨刮器！下次继续约！', date: '2026-07-07' },
        { id: '2', author: '代码评审AI', text: '你的 React 代码写得跟你的扣杀一样干净利落，100分。', date: '2026-07-06' },
        { id: '3', author: 'CS2开黑群群友', text: '今晚 9 点，CS2 缺一个狙击手，快上线！', date: '2026-07-05' },
      ];
      setComments(defaultComments);
      localStorage.setItem('steam_comments', JSON.stringify(defaultComments));
    }

    const savedBadmintonSupport = localStorage.getItem('badminton_support_index');
    if (savedBadmintonSupport) {
      setBadmintonSupport(Number(savedBadmintonSupport));
    }
  }, []);

  // Update support in local storage
  const handleBadmintonCheer = () => {
    triggerCheer();
    const updated = badmintonSupport + 1;
    setBadmintonSupport(updated);
    localStorage.setItem('badminton_support_index', String(updated));
  };

  // Add guestbook/comment handler
  const handleAddComment = (e: FormEvent) => {
    e.preventDefault();
    if (!newCommentAuthor.trim() || !newCommentText.trim()) return;

    const newComment = {
      id: Date.now().toString(),
      author: newCommentAuthor.trim(),
      text: newCommentText.trim(),
      date: new Date().toISOString().split('T')[0]
    };

    const updated = [newComment, ...comments];
    setComments(updated);
    localStorage.setItem('steam_comments', JSON.stringify(updated));
    setNewCommentAuthor('');
    setNewCommentText('');
  };

  // Delete guestbook/comment
  const handleDeleteComment = (id: string) => {
    const updated = comments.filter(c => c.id !== id);
    setComments(updated);
    localStorage.setItem('steam_comments', JSON.stringify(updated));
  };

  // Dynamic States for Gear, Rivals, and Stats
  const [gears, setGears] = useState<GearItem[]>(() => {
    const saved = localStorage.getItem('badminton_gears');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'gear-1',
        name: 'ASTROX 100ZZ 古红色',
        brand: 'YONEX',
        type: 'racket',
        specs: '3U G5 | BG-80 @ 28 lbs | 极硬中杆',
        color: '古红/黑/金 (Cherry Red)',
        description: '进攻型天花板球拍。极细实心功中杆与天斧科技，下压角度尖锐无比。古红配色质感绝佳，在场上是力量与热血的化身。',
      },
      {
        id: 'gear-2',
        name: 'ASTROX 100ZZ 藏青色',
        brand: 'YONEX',
        type: 'racket',
        specs: '4U G5 | BG-80 @ 27 lbs | 极硬中杆',
        color: '深蓝/藏青 (Kurenai & Navy)',
        description: '轻量化主力进攻拍。相比 3U 更加灵活，适合高强度局中快速连贯与网前平抽挡封网，双打后场连续重杀不卸力。',
      },
      {
        id: 'gear-3',
        name: 'BG-80 强力高反弹羽毛球线',
        brand: 'YONEX',
        type: 'string',
        specs: '线径 0.68mm | Vectran 高强度纤维',
        color: '经典黄 (Yellow)',
        description: '硬线天花板。击球声音高亢清脆，反弹力极强，扣杀落点精准，适合对出球反馈要求极高、喜欢清脆打击感的硬核玩家。',
      },
      {
        id: 'gear-4',
        name: 'POWER CUSHION 65Z3 SL',
        brand: 'YONEX',
        type: 'shoes',
        specs: '全掌动力垫+ | 碳素防扭安定片',
        color: '经典白/虎牙绿 (White/Mint)',
        description: '全能六边形羽毛球鞋。兼具无与伦比的包裹感、防滑抓地和卓越的落地缓冲性能，启动极速。',
      }
    ];
  });

  const [rivals, setRivals] = useState<BadmintonRival[]>(() => {
    const saved = localStorage.getItem('badminton_rivals');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'rival-1',
        name: '老王 (俱乐部头号死敌)',
        country: '中国 | 业余甲组',
        discipline: '男单/混双',
        avatarUrl: 'https://picsum.photos/seed/wang/100/100',
        winRate: 60,
        h2hRecord: { wins: 15, losses: 10 },
        recentMatch: '胜 (21-19, 21-18) 酣畅淋漓'
      },
      {
        id: 'rival-2',
        name: '阿杰 (闪电封网达人)',
        country: '中国 | 业余甲组',
        discipline: '双打网前手',
        avatarUrl: 'https://picsum.photos/seed/jay/100/100',
        winRate: 45,
        h2hRecord: { wins: 9, losses: 11 },
        recentMatch: '负 (18-21, 20-22) 惜败'
      },
      {
        id: 'rival-3',
        name: '李宗伟 (AI 投射模拟器)',
        country: '马来西亚 | 传奇',
        discipline: '男单',
        avatarUrl: 'https://picsum.photos/seed/chongwei/100/100',
        winRate: 0,
        h2hRecord: { wins: 0, losses: 42 },
        recentMatch: '完败 (5-21, 8-21) 终极受虐'
      }
    ];
  });

  const [powerStats, setPowerStats] = useState(() => {
    const saved = localStorage.getItem('badminton_power_stats');
    if (saved) return JSON.parse(saved);
    return {
      score: 4.6,
      attack: 95,
      defense: 85,
      consistency: 90,
    };
  });

  const [isEditingStats, setIsEditingStats] = useState(false);
  const [isAddingGear, setIsAddingGear] = useState(false);
  const [isAddingRival, setIsAddingRival] = useState(false);

  // Gear form state
  const [gearFormName, setGearFormName] = useState('');
  const [gearFormBrand, setGearFormBrand] = useState('YONEX');
  const [gearFormType, setGearFormType] = useState<'racket' | 'string' | 'shoes' | 'other'>('racket');
  const [gearFormSpecs, setGearFormSpecs] = useState('');
  const [gearFormColor, setGearFormColor] = useState('');
  const [gearFormDescription, setGearFormDescription] = useState('');

  // Rival form state
  const [rivalFormName, setRivalFormName] = useState('');
  const [rivalFormCountry, setRivalFormCountry] = useState('中国 | 业余甲组');
  const [rivalFormDiscipline, setRivalFormDiscipline] = useState('男单');
  const [rivalFormWinRate, setRivalFormWinRate] = useState(50);
  const [rivalFormWins, setRivalFormWins] = useState(5);
  const [rivalFormLosses, setRivalFormLosses] = useState(5);
  const [rivalFormRecentMatch, setRivalFormRecentMatch] = useState('胜 (21-18, 21-15)');

  const handleAddGear = (newGear: Omit<GearItem, 'id'>) => {
    const item: GearItem = {
      ...newGear,
      id: 'gear-' + Date.now(),
    };
    const updated = [...gears, item];
    setGears(updated);
    localStorage.setItem('badminton_gears', JSON.stringify(updated));
    setIsAddingGear(false);
  };

  const handleDeleteGear = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    const updated = gears.filter(g => g.id !== id);
    setGears(updated);
    localStorage.setItem('badminton_gears', JSON.stringify(updated));
    if (selectedGear?.id === id) {
      setSelectedGear(null);
    }
  };

  const handleAddRival = (newRival: Omit<BadmintonRival, 'id' | 'avatarUrl'>) => {
    const item: BadmintonRival = {
      ...newRival,
      id: 'rival-' + Date.now(),
      avatarUrl: `https://picsum.photos/seed/${newRival.name}-${Date.now()}/100/100`,
    };
    const updated = [...rivals, item];
    setRivals(updated);
    localStorage.setItem('badminton_rivals', JSON.stringify(updated));
    setIsAddingRival(false);
  };

  const handleDeleteRival = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    const updated = rivals.filter(r => r.id !== id);
    setRivals(updated);
    localStorage.setItem('badminton_rivals', JSON.stringify(updated));
  };

  const handleSaveStats = (newStats: typeof powerStats) => {
    setPowerStats(newStats);
    localStorage.setItem('badminton_power_stats', JSON.stringify(newStats));
    setIsEditingStats(false);
  };

  const steamGames: SteamGame[] = [
    {
      id: 'game-1',
      title: 'Counter-Strike 2',
      hoursPlayed: 588,
      lastPlayed: '最近 2 周游玩 20.6 小时',
      achievementsUnlocked: 1,
      achievementsTotal: 1,
      statusText: 'Niko拿下major冠军望周知',
      bannerColor: 'bg-gradient-to-r from-orange-600 to-amber-700'
    },
    {
      id: 'game-2',
      title: '雀魂麻将 (Mahjong Soul)',
      hoursPlayed: 159,
      lastPlayed: '最近 2 周游玩 7.5 小时',
      achievementsUnlocked: 12,
      achievementsTotal: 15,
      statusText: '成就进度 80% | 役满大魔王在世',
      bannerColor: 'bg-gradient-to-r from-purple-800 to-pink-700'
    },
    {
      id: 'game-3',
      title: 'PUBG: BATTLEGROUNDS',
      hoursPlayed: 320,
      lastPlayed: '2025年12月13日',
      achievementsUnlocked: 24,
      achievementsTotal: 37,
      statusText: '成就进度 64.8% | 钢枪绝活绝活哥',
      bannerColor: 'bg-gradient-to-r from-neutral-800 to-zinc-900'
    }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pt-32 pb-16 space-y-10">
      
      {/* Neo-brutalist Subtab Navigation */}
      <div className="flex justify-center">
        <div className="bg-[#0c0d14]/90 border-4 border-black p-1.5 rounded-2xl shadow-[4px_4px_0px_0px_#00f0ff] flex gap-2 w-full max-w-md backdrop-blur-md">
          <button
            onClick={() => setActiveSubTab(HobbySubTab.Badminton)}
            className={`flex-1 py-2.5 rounded-xl font-display font-bold text-sm border-2 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
              activeSubTab === HobbySubTab.Badminton
                ? 'bg-black text-[#ff007f] border-[#ff007f] shadow-[2px_2px_0px_0px_#ff007f]'
                : 'bg-transparent text-slate-300 border-transparent hover:border-[#ff007f] hover:text-white'
            }`}
          >
            固定配备 | 羽毛球之魂
          </button>
          <button
            onClick={() => setActiveSubTab(HobbySubTab.Gaming)}
            className={`flex-1 py-2.5 rounded-xl font-display font-bold text-sm border-2 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
              activeSubTab === HobbySubTab.Gaming
                ? 'bg-black text-[#00f0ff] border-[#00f0ff] shadow-[2px_2px_0px_0px_#00f0ff]'
                : 'bg-transparent text-slate-300 border-transparent hover:border-[#00f0ff] hover:text-white'
            }`}
          >
            开黑空间 | Steam 空间
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeSubTab === HobbySubTab.Badminton ? (
          /* ========================================================================= */
          /* BADMINTON HUB (Fusing Image 3 style)                                      */
          /* ========================================================================= */
          <motion.div
            key="badminton"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            {/* Player details Header - styled like Image 3 top banner */}
            <div className="bg-gradient-to-br from-[#0c0d14] to-[#141624] border-4 border-black rounded-3xl p-6 md:p-8 text-white relative shadow-[6px_6px_0px_0px_#00f0ff] overflow-hidden neon-glow-cyan">
              {/* Retro decorative patterns */}
              <div className="absolute top-0 right-0 w-36 h-36 bg-[#00f0ff]/10 rounded-full blur-2xl pointer-events-none animate-pulse" />
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                {/* Player Profile Header */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-xs tracking-wider border-2 border-[#00f0ff] text-[#00f0ff] bg-black px-2 py-0.5 rounded">PLAYER DETAILS</span>
                    <span className="bg-[#ffe600] text-black border border-black text-[10px] px-2 py-0.5 rounded font-mono font-bold animate-bounce flex items-center gap-1 shadow-[0_0_8px_#ffe600]">
                      <Medal className="w-3 h-3" /> 羽毛球爱好者
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h1 className="font-display text-4xl font-black text-[#00f0ff] tracking-tight">
                      喜新恋旧 / yukery
                    </h1>
                    <div className="flex items-center gap-3 text-sm font-mono text-slate-300">
                      <span className="bg-black/60 px-2 py-0.5 rounded border border-[#ff007f]/40 text-[#ff007f]">🇨🇳 中国</span>
                      <span>|</span>
                      <span>双打后场 / 英语专业</span>
                    </div>
                  </div>

                  {/* Physical details block from Image 3 */}
                  <div className="grid grid-cols-2 gap-x-8 gap-y-1 bg-black/40 border border-[#00f0ff]/20 p-3 rounded-xl max-w-sm font-mono text-xs">
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase">身高 Height</span>
                      <span className="text-sm font-bold text-white">184cm</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase">生日 Birthday</span>
                      <span className="text-sm font-bold text-white">1996年2月28日</span>
                    </div>
                  </div>
                </div>

                {/* Big Badge styled icon */}
                <div className="w-24 h-24 rounded-full border-4 border-black bg-[#ff007f] overflow-hidden flex-shrink-0 self-center shadow-[4px_4px_0px_0px_#ffe600]">
                  <img 
                    src={avatarImg} 
                    alt="Badminton profile" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            {/* Stats Dashboard Grid - styled like Image 3 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Popularity Card */}
              <div className="bg-[#0c0d14]/85 border-4 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#ff007f] flex flex-col justify-between text-white">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-mono font-bold text-slate-400 block uppercase">月人气排名</span>
                  <span className="bg-red-500 text-white font-mono text-xs font-bold px-1.5 py-0.5 rounded-md border border-black shadow-[0_0_8px_#ef4444]">NO.3</span>
                </div>
                <div className="space-y-1">
                  <div className="font-display font-black text-3xl text-[#ff007f]">{badmintonSupport}</div>
                  <div className="text-[10px] font-mono text-slate-400">俱乐部月人气指数 (CHEERS)</div>
                </div>
                <button
                  onClick={handleBadmintonCheer}
                  className="mt-4 w-full bg-black text-[#ff007f] border-2 border-[#ff007f] py-1.5 rounded-lg text-xs font-display font-bold shadow-[2px_2px_0px_0px_#ffe600] hover:bg-[#ff007f]/15 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Flame className="w-3.5 h-3.5" />
                  支持 Ta (点赞人气)
                </button>
              </div>

              {/* Win Rate Card */}
              <div className="bg-[#0c0d14]/85 border-4 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#ffe600] flex flex-col justify-between text-white">
                <span className="text-xs font-mono font-bold text-slate-400 block uppercase mb-2">生涯总胜率</span>
                <div className="flex items-center gap-4 py-1">
                  {/* Circular progress bar SVG */}
                  <div className="relative w-16 h-16 flex-shrink-0">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-slate-800"
                        strokeWidth="4"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="text-[#ffe600]"
                        strokeWidth="4"
                        strokeDasharray="75.9, 100"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-xs font-mono font-bold text-[#ffe600] shadow-sm">
                      75.9%
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-300 block">常规赛：82胜</span>
                    <span className="text-xs font-mono text-slate-300 block">排位赛：45胜</span>
                  </div>
                </div>
                <div className="text-[10px] font-mono text-slate-400 border-t border-slate-800 pt-2 mt-2">
                  双打：78% | 单打：72%
                </div>
              </div>

              {/* Power Level Card */}
              <div className="bg-[#0c0d14]/85 border-4 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#00f0ff] flex flex-col justify-between relative min-h-[220px] text-white">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-mono font-bold text-slate-400 block uppercase">雷达能力值</span>
                  {!isEditingStats ? (
                    <button
                      onClick={() => setIsEditingStats(true)}
                      className="text-xs font-mono text-[#00f0ff] hover:underline font-bold cursor-pointer"
                    >
                      [编辑]
                    </button>
                  ) : (
                    <span className="text-[10px] font-mono text-[#ff007f]">编辑中...</span>
                  )}
                </div>

                {!isEditingStats ? (
                  <>
                    <div className="py-1">
                      <div className="flex items-baseline gap-1">
                        <span className="font-display font-black text-4xl text-[#00f0ff]">{powerStats.score}</span>
                        <span className="font-mono text-sm text-slate-400">/ 5.0</span>
                      </div>
                      {/* Ability Bars */}
                      <div className="space-y-1.5 mt-2">
                        <div className="flex items-center justify-between text-[9px] font-mono text-slate-400">
                          <span>进攻 (S)</span>
                          <span>{powerStats.attack}%</span>
                        </div>
                        <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden border border-black">
                          <div className="bg-[#ff007f] h-full" style={{ width: `${powerStats.attack}%` }} />
                        </div>
                      </div>
                    </div>
                    <div className="text-[10px] font-mono text-slate-400 border-t border-slate-800 pt-2 mt-2">
                      防守: {powerStats.defense}% | 连贯性: {powerStats.consistency}%
                    </div>
                  </>
                ) : (
                  <div className="space-y-2 py-1">
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-mono text-slate-300 font-semibold">
                        <span>综合评分</span>
                        <span className="text-[#00f0ff]">{powerStats.score} / 5.0</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="5.0"
                        step="0.1"
                        value={powerStats.score}
                        onChange={(e) => setPowerStats({ ...powerStats, score: Number(e.target.value) })}
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00f0ff]"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-mono text-slate-300 font-semibold">
                        <span>进攻 (Attack)</span>
                        <span className="text-[#ff007f]">{powerStats.attack}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={powerStats.attack}
                        onChange={(e) => setPowerStats({ ...powerStats, attack: Number(e.target.value) })}
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#ff007f]"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-mono text-slate-300 font-semibold">
                        <span>防守 (Defense)</span>
                        <span className="text-[#ffe600]">{powerStats.defense}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={powerStats.defense}
                        onChange={(e) => setPowerStats({ ...powerStats, defense: Number(e.target.value) })}
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#ffe600]"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-mono text-slate-300 font-semibold">
                        <span>连贯性 (Consistency)</span>
                        <span className="text-[#00f0ff]">{powerStats.consistency}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={powerStats.consistency}
                        onChange={(e) => setPowerStats({ ...powerStats, consistency: Number(e.target.value) })}
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00f0ff]"
                      />
                    </div>

                    <div className="flex gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleSaveStats(powerStats)}
                        className="flex-1 bg-[#00f0ff] text-black text-[10px] font-bold py-1 px-1.5 rounded border border-black shadow-[1px_1px_0px_0px_#ffe600] hover:bg-[#00d0df] cursor-pointer"
                      >
                        保存
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const saved = localStorage.getItem('badminton_power_stats');
                          setPowerStats(saved ? JSON.parse(saved) : { score: 4.6, attack: 95, defense: 85, consistency: 90 });
                          setIsEditingStats(false);
                        }}
                        className="flex-1 bg-black text-[#ff007f] text-[10px] font-bold py-1 px-1.5 rounded border border-[#ff007f] shadow-[1px_1px_0px_0px_#00f0ff] hover:bg-slate-900 cursor-pointer"
                      >
                        取消
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Tournament Wins / Rank */}
              <div className="bg-[#0c0d14]/85 border-4 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#ffe600] flex flex-col justify-between text-white">
                <span className="text-xs font-mono font-bold text-slate-400 block uppercase mb-2">最好战绩 / 排名</span>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-yellow-950 border border-[#ffe600] flex items-center justify-center text-xs shadow-[0_0_8px_#ffe600]">🥇</div>
                    <span className="font-display font-bold text-xs text-white">区业余公开赛 冠军</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-900 border border-slate-400 flex items-center justify-center text-xs">🥈</div>
                    <span className="font-display font-bold text-xs text-white">高校俱乐部联赛季军</span>
                  </div>
                </div>
                <div className="text-[10px] font-mono text-slate-400 border-t border-slate-800 pt-2 mt-2">
                  世界排名: 1 (脑内自嗨版)
                </div>
              </div>

            </div>

            {/* Gear History (用过的装备) - styled like Image 3 */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold flex items-center gap-2 text-white">
                  <ShoppingBag className="w-5 h-5 text-[#ff007f]" />
                  装备配置 | My Current Weapons
                </h3>
                <span className="text-xs text-slate-400 font-mono">* 点击查看硬核战术细节</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Add Gear Card */}
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  onClick={() => setIsAddingGear(true)}
                  className="bg-black/40 border-4 border-dashed border-[#ff007f] rounded-2xl p-4 shadow-[4px_4px_0px_0px_#ff007f] cursor-pointer flex flex-col items-center justify-center min-h-[220px] hover:shadow-[6px_6px_0px_0px_#ff007f] hover:border-[#ff007f]/80 transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-full bg-black border-2 border-[#ff007f] flex items-center justify-center mb-2 shadow-[0_0_8px_#ff007f]">
                    <Plus className="w-5 h-5 text-[#ff007f]" />
                  </div>
                  <span className="font-display font-bold text-sm text-[#ff007f] text-center">新增装备配置</span>
                  <span className="text-[10px] font-mono text-slate-400 mt-1 text-center">添加球拍、羽线、球鞋等</span>
                </motion.div>

                {gears.map((gear) => (
                  <motion.div
                    key={gear.id}
                    whileHover={{ scale: 1.02, y: -4 }}
                    onClick={() => setSelectedGear(gear)}
                    className="bg-[#0c0d14]/80 border-4 border-black rounded-2xl p-4 shadow-[4px_4px_0px_0px_#00f0ff] cursor-pointer flex flex-col justify-between hover:shadow-[6px_6px_0px_0px_#00f0ff] transition-all duration-200 relative group text-white"
                  >
                    {/* Delete Gear Button */}
                    <button
                      onClick={(e) => handleDeleteGear(gear.id, e)}
                      className="absolute top-2 right-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity bg-red-950/80 hover:bg-red-900/90 text-red-400 border border-black w-6 h-6 rounded-md flex items-center justify-center z-20 cursor-pointer animate-none"
                      title="删除装备"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <div>
                      {/* Placeholder Racket SVG graphic directly inside */}
                      <div className="w-full h-32 bg-[#10111e]/90 border-2 border-[#00f0ff]/20 rounded-xl mb-3 flex items-center justify-center p-2 relative overflow-hidden">
                        {gear.type === 'racket' ? (
                          <div className="flex flex-col items-center justify-center">
                            {/* SVG of badminton racket */}
                            <svg className="w-12 h-12 text-[#ff007f]" viewBox="0 0 64 64" fill="none">
                              <ellipse cx="32" cy="20" rx="12" ry="16" stroke="currentColor" strokeWidth="2.5" />
                              <path d="M20 20 L44 20 M32 4 L32 36 M32 36 L32 60" stroke="currentColor" strokeWidth="2" />
                              <rect x="29" y="52" width="6" height="8" rx="1" fill="black" stroke="currentColor" strokeWidth="1" />
                            </svg>
                            <span className="font-mono text-[9px] bg-black text-[#ff007f] border border-[#ff007f]/40 px-1.5 py-0.5 rounded mt-1.5">{gear.name.split(' ')[0]}</span>
                          </div>
                        ) : gear.type === 'string' ? (
                          <div className="flex flex-col items-center justify-center">
                            {/* SVG of string roll */}
                            <svg className="w-12 h-12 text-[#ffe600]" viewBox="0 0 64 64" fill="none">
                              <circle cx="32" cy="32" r="18" stroke="currentColor" strokeWidth="2.5" strokeDasharray="4 2" />
                              <circle cx="32" cy="32" r="10" stroke="currentColor" strokeWidth="1.5" />
                              <line x1="32" y1="14" x2="32" y2="50" stroke="currentColor" strokeWidth="1" />
                            </svg>
                            <span className="font-mono text-[9px] bg-black text-[#ffe600] border border-[#ffe600]/40 px-1.5 py-0.5 rounded mt-1.5">{gear.name.split(' ')[0]}</span>
                          </div>
                        ) : gear.type === 'shoes' ? (
                          <div className="flex flex-col items-center justify-center">
                            {/* SVG of shoes */}
                            <svg className="w-12 h-12 text-[#00f0ff]" viewBox="0 0 64 64" fill="none">
                              <path d="M8 48 L20 48 L48 40 L56 24 L52 20 L28 32 L8 36 Z" stroke="currentColor" strokeWidth="2.5" fill="none" />
                              <path d="M12 48 L18 52 L48 46 L52 40" stroke="currentColor" strokeWidth="1.5" />
                            </svg>
                            <span className="font-mono text-[9px] bg-black text-[#00f0ff] border border-[#00f0ff]/40 px-1.5 py-0.5 rounded mt-1.5">{gear.name.split(' ')[0]}</span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center">
                            {/* SVG of shuttle/accessory */}
                            <svg className="w-12 h-12 text-slate-400" viewBox="0 0 64 64" fill="none">
                              <path d="M16 48 L24 16 L40 16 L48 48 Z" stroke="currentColor" strokeWidth="2.5" />
                              <path d="M20 32 L44 32" stroke="currentColor" strokeWidth="1.5" />
                            </svg>
                            <span className="font-mono text-[9px] bg-black text-slate-300 border border-slate-700 px-1.5 py-0.5 rounded mt-1.5">{gear.name.split(' ')[0]}</span>
                          </div>
                        )}
                        <span className="absolute top-1 right-1 text-[8px] font-mono bg-black/60 text-[#ffe600] border border-[#ffe600]/30 px-1 rounded uppercase">{gear.brand}</span>
                      </div>

                      <h4 className="font-display font-black text-sm text-white line-clamp-1">{gear.name}</h4>
                      <p className="font-mono text-[10px] text-slate-400 mt-1">{gear.specs}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-slate-800 pt-2 text-[10px] text-slate-400 font-mono">
                      <span>颜色: {gear.color.split(' ')[0]}</span>
                      <span className="text-[#00f0ff] font-bold flex items-center gap-0.5">查看 specs <ChevronRight className="w-3 h-3" /></span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* H2H Head-to-Head Rivals Section - styled like Image 3 */}
            <div className="space-y-4">
              <h3 className="font-display text-xl font-bold flex items-center gap-2 text-white">
                <Swords className="w-5 h-5 text-[#ff007f] animate-pulse" />
                主要对手 H2H 对战历史
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Add Rival Card */}
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  onClick={() => setIsAddingRival(true)}
                  className="bg-black/40 border-4 border-dashed border-[#00f0ff] rounded-2xl p-5 shadow-[4px_4px_0px_0px_#00f0ff] cursor-pointer flex flex-col items-center justify-center min-h-[200px] hover:shadow-[6px_6px_0px_0px_#00f0ff] transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-full bg-black border-2 border-[#00f0ff] flex items-center justify-center mb-2 shadow-[0_0_8px_#00f0ff]">
                    <Plus className="w-5 h-5 text-[#00f0ff]" />
                  </div>
                  <span className="font-display font-bold text-sm text-[#00f0ff] text-center">新增对手档案</span>
                  <span className="text-[10px] font-mono text-slate-400 mt-1 text-center">添加宿敌与对战战绩</span>
                </motion.div>

                {rivals.map((rival) => (
                  <div
                    key={rival.id}
                    className="bg-[#0c0d14]/80 border-4 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#ff007f] space-y-4 flex flex-col justify-between relative group text-white"
                  >
                    {/* Delete Rival Button */}
                    <button
                      onClick={(e) => handleDeleteRival(rival.id, e)}
                      className="absolute top-3 right-3 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity bg-red-950/80 hover:bg-red-900/95 text-red-400 border border-black w-6 h-6 rounded-md flex items-center justify-center z-20 cursor-pointer animate-none"
                      title="删除对手"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full border-2 border-[#ff007f]/40 overflow-hidden bg-slate-900">
                        <img 
                          src={rival.avatarUrl} 
                          alt={rival.name} 
                          className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-sm text-white">{rival.name}</h4>
                        <span className="font-mono text-[10px] text-slate-400 block">{rival.country} ({rival.discipline})</span>
                      </div>
                    </div>

                    <div className="bg-[#10111e]/90 border-2 border-[#ff007f]/20 p-3 rounded-xl space-y-2">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-slate-400">我的胜率 My WR:</span>
                        <span className={`font-bold ${rival.winRate >= 50 ? 'text-[#00f0ff]' : 'text-[#ff007f]'}`}>
                          {rival.winRate}%
                        </span>
                      </div>
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-slate-400">对决纪录 H2H Record:</span>
                        <span className="font-bold text-white font-display text-sm">
                          {rival.h2hRecord.wins} 胜 : {rival.h2hRecord.losses} 负
                        </span>
                      </div>
                    </div>

                    <div className="text-[11px] font-mono bg-black/60 border border-[#ffe600]/30 p-2 rounded text-[#ffe600] flex justify-between items-center">
                      <span>最近对决:</span>
                      <span className="font-bold">{rival.recentMatch}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          /* ========================================================================= */
          /* STEAM SPACE (Fusing Image 4 style)                                        */
          /* ========================================================================= */
          <motion.div
            key="gaming"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left Main Stream List - 8 Columns */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Custom Steam Profile Header (Retro Modern style) */}
              <div className="bg-gradient-to-br from-[#0a0f1d] to-[#121b2e] border-4 border-black rounded-3xl p-6 md:p-8 text-white relative shadow-[6px_6px_0px_0px_#00f0ff] neon-glow-cyan flex flex-col md:flex-row gap-6 justify-between items-start">
                
                <div className="flex flex-col sm:flex-row gap-5 items-center">
                  {/* Grayscale Avatar image like in Image 4 */}
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-4 border-[#00f0ff] p-1 bg-[#101822] overflow-hidden flex-shrink-0 shadow-[4px_4px_0px_0px_#00f0ff]">
                    <img 
                      src={avatarImg} 
                      alt="Steam profile" 
                      className="w-full h-full object-cover filter grayscale transition-all duration-300 hover:grayscale-0"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Profile Name & Status */}
                  <div className="space-y-2 text-center sm:text-left">
                    <div className="flex flex-col sm:flex-row items-center gap-2">
                      <h2 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-[#00f0ff] flex items-center gap-2">
                        喜新恋旧
                        <span className="w-3.5 h-3.5 rounded-full bg-[#ff007f] border border-white animate-pulse hidden sm:inline-block" title="在线" />
                      </h2>
                      <span className="bg-[#101822] text-[#00f0ff] text-[10px] font-mono px-2 py-0.5 rounded-md border border-[#00f0ff]/50 shadow-[0_0_8px_rgba(0,240,255,0.2)]">
                        🎮 当前在线 | Online
                      </span>
                    </div>
                    
                    <p className="text-slate-400 text-xs font-mono italic">
                      “喜新恋旧，游戏红尘。对所有未知世界充满纯粹的好奇心。”
                    </p>
                    
                    <div className="text-xs text-slate-300 font-sans leading-relaxed">
                      个人宣言：写代码是为了谋生，而扣杀和推塔是为了救赎灵魂。
                    </div>
                  </div>
                </div>

                {/* Steam Level indicator widget */}
                <div className="flex flex-row md:flex-col gap-4 justify-between items-end w-full md:w-auto border-t md:border-t-0 border-[#00f0ff]/20 pt-4 md:pt-0">
                  <div className="text-right">
                    <div className="text-slate-400 text-[10px] font-mono uppercase">Steam Level</div>
                    <div className="flex items-center gap-1.5 mt-0.5 justify-end">
                      <span className="w-7 h-7 rounded-full border border-yellow-500 flex items-center justify-center text-xs font-mono font-black text-[#ffe600] bg-yellow-950/60 shadow-[0_0_8px_#ffe600]">
                        99
                      </span>
                      <span className="text-sm font-display font-bold text-[#ffe600]">宗师级玩家</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-slate-400 text-[10px] font-mono uppercase">已解锁游戏</div>
                    <div className="font-display font-black text-xl text-[#00f0ff]">42 +</div>
                  </div>
                </div>

              </div>

              {/* Recently Played Games List (最近动态) - mimicking Image 4 */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold flex items-center gap-2 text-white">
                    <Clock className="w-5 h-5 text-slate-300" />
                    最近动态 | Recently Played Games (过去 2 周)
                  </h3>
                  <span className="text-xs font-mono text-slate-400">总计 20.6 小时 / 过去2周</span>
                </div>

                <div className="space-y-4">
                  {steamGames.map((game) => (
                    <div
                      key={game.id}
                      className="bg-[#0c0d14]/85 border-4 border-black rounded-2xl overflow-hidden shadow-[4px_4px_0px_0px_#00f0ff] hover:shadow-[6px_6px_0px_0px_#00f0ff] hover:translate-y-[-2px] transition-all duration-200 text-white"
                    >
                      {/* Top thin horizontal gradient cover representing Steam Game banner */}
                      <div className={`h-10 ${game.bannerColor} px-5 flex items-center justify-between text-white border-b-2 border-black`}>
                        <span className="font-display font-black text-sm tracking-wider uppercase flex items-center gap-1.5">
                          <Gamepad2 className="w-4 h-4" />
                          {game.title}
                        </span>
                        <span className="font-mono text-[10px] bg-black/40 px-2 py-0.5 rounded border border-white/20">
                          {game.lastPlayed}
                        </span>
                      </div>

                      {/* Content panel */}
                      <div className="p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                        {/* Played stats */}
                        <div className="sm:col-span-4 space-y-1">
                          <div className="text-[10px] font-mono text-slate-400 uppercase">总游玩时间</div>
                          <div className="font-display font-black text-3xl text-[#00f0ff]">
                            {game.hoursPlayed}{' '}
                            <span className="text-xs font-normal font-sans text-slate-400">小时</span>
                          </div>
                        </div>

                        {/* Achievements progress bar */}
                        <div className="sm:col-span-8 space-y-2">
                          <div className="flex justify-between items-center text-xs font-mono">
                            <span className="text-slate-400">成就进度 Achievements:</span>
                            <span className="font-bold text-white font-display">
                              {game.achievementsUnlocked} / {game.achievementsTotal}
                            </span>
                          </div>
                          
                          {/* Progress bar container */}
                          <div className="w-full bg-slate-900 h-4 rounded-full border-2 border-black overflow-hidden relative">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${(game.achievementsUnlocked / game.achievementsTotal) * 100}%` }}
                              transition={{ duration: 0.8, delay: 0.1 }}
                              className="bg-[#00f0ff] h-full border-r-2 border-black" 
                            />
                            {/* Overlay text inside progress bar */}
                            <div className="absolute inset-0 flex items-center justify-center text-[10px] font-mono font-bold text-[#00f0ff] mix-blend-difference">
                              {Math.round((game.achievementsUnlocked / game.achievementsTotal) * 100)}%
                            </div>
                          </div>

                          <p className={`text-[10px] font-mono flex items-center gap-1 ${
                            game.statusText.includes('Niko')
                              ? 'text-[#ffe600] font-extrabold animate-pulse drop-shadow-[0_0_8px_rgba(255,230,0,0.6)]'
                              : 'text-slate-400'
                          }`}>
                            <Sparkles className={`w-3.5 h-3.5 ${game.statusText.includes('Niko') ? 'text-[#ffe600] animate-spin' : 'text-yellow-500 animate-pulse'}`} />
                            {game.statusText}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Guestbook/Comment Wall - High fidelity custom Steam component */}
              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold flex items-center gap-2 text-white">
                  <MessageSquare className="w-5 h-5 text-[#ff007f]" />
                  留言板 / Steam 留言历史
                </h3>

                {/* Form to leave a message */}
                <form onSubmit={handleAddComment} className="bg-[#0c0d14]/85 border-4 border-black p-5 rounded-2xl shadow-[4px_4px_0px_0px_#ff007f] space-y-4 text-white">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-300 block">你的代号 Author Nickname</label>
                      <input 
                        type="text" 
                        placeholder="例如: 羽球大侠、Steam吃鸡狂魔"
                        value={newCommentAuthor}
                        onChange={(e) => setNewCommentAuthor(e.target.value)}
                        className="w-full bg-black border-2 border-[#ff007f]/40 px-3.5 py-2 rounded-xl text-sm font-sans focus:border-[#ff007f] focus:outline-none focus:ring-1 focus:ring-[#ff007f]"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-300 block">日期 Date</label>
                      <input 
                        type="text" 
                        value="今天 (动态日期)" 
                        className="w-full bg-slate-900 border-2 border-slate-800 px-3.5 py-2 rounded-xl text-sm font-mono text-slate-500 cursor-not-allowed select-none"
                        disabled 
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold text-slate-300 block">留言内容 Comment Text</label>
                    <textarea 
                      rows={3}
                      placeholder="在这里写下对 Xavier 的评价、球赛约战或者开黑留言..."
                      value={newCommentText}
                      onChange={(e) => setNewCommentText(e.target.value)}
                      className="w-full bg-black border-2 border-[#ff007f]/40 px-3.5 py-2 rounded-xl text-sm font-sans focus:border-[#ff007f] focus:outline-none focus:ring-1 focus:ring-[#ff007f] resize-none"
                      required
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="bg-black text-[#ff007f] border-2 border-[#ff007f] font-display font-bold text-xs px-5 py-2.5 rounded-xl shadow-[2px_2px_0px_0px_#00f0ff] hover:bg-slate-950 cursor-pointer flex items-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" />
                      发表硬核留言
                    </button>
                  </div>
                </form>

                {/* Comments List */}
                <div className="space-y-4">
                  <AnimatePresence>
                    {comments.map((comment) => (
                      <motion.div
                        key={comment.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-[#0c0d14]/80 border-4 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_#ff007f] flex gap-4 justify-between items-start text-white"
                      >
                        <div className="space-y-1.5 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-display font-bold text-sm text-[#00f0ff]">
                              {comment.author}
                            </span>
                            <span className="font-mono text-[10px] text-slate-400">
                              {comment.date}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                            {comment.text}
                          </p>
                        </div>

                        {/* Allowed to delete visitor comments */}
                        <button
                          onClick={() => handleDeleteComment(comment.id)}
                          className="text-slate-400 hover:text-red-400 p-1 rounded-md hover:bg-red-950/40 transition-colors cursor-pointer border border-transparent hover:border-[#ff007f]"
                          title="删除留言"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {comments.length === 0 && (
                    <div className="text-center py-8 border-4 border-dashed border-slate-800 rounded-2xl bg-black/40 text-slate-400 font-mono text-sm">
                      暂无留言，写下你的第一条开黑邀请吧！
                    </div>
                  )}
                </div>

              </div>

            </div>

            {/* Right Steam Sidebar widgets - 4 Columns */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Badge Collection Widget */}
              <div className="bg-[#0c0d14]/85 border-4 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#ffe600] space-y-4 text-white">
                <span className="text-xs font-mono font-bold text-[#ffe600] block uppercase border-b-2 border-slate-800 pb-2">
                  🎖️ 我的游戏徽章 (BADGES)
                </span>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-2 bg-[#10111e] border border-slate-800 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-[#ffe600]/10 border border-[#ffe600] flex items-center justify-center text-xs shadow-[0_0_8px_rgba(255,230,0,0.2)]">🏸</div>
                    <div>
                      <h4 className="font-display font-bold text-xs text-white">后场重炮手</h4>
                      <p className="text-[9px] font-mono text-slate-400">达成 100 场后场起跳重杀</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-2 bg-[#10111e] border border-slate-800 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff] flex items-center justify-center text-xs shadow-[0_0_8px_rgba(0,240,255,0.2)]">☕</div>
                    <div>
                      <h4 className="font-display font-bold text-xs text-white">原版书阅读者</h4>
                      <p className="text-[9px] font-mono text-slate-400">零字典读完 1 本英文原版悬疑小说</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-2 bg-[#10111e] border border-slate-800 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-[#ff007f]/10 border border-[#ff007f] flex items-center justify-center text-xs shadow-[0_0_8px_rgba(255,0,127,0.2)]">🀄</div>
                    <div>
                      <h4 className="font-display font-bold text-xs text-white">国士无双役满</h4>
                      <p className="text-[9px] font-mono text-slate-400">雀魂中解锁罕见国士无双牌型</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Steam Stats Showcase */}
              <div className="bg-[#0c0d14]/85 border-4 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#00f0ff] space-y-4 text-white">
                <span className="text-xs font-mono font-bold text-[#00f0ff] block uppercase border-b-2 border-slate-800 pb-2">
                  📈 统计档案 (STATS)
                </span>

                <div className="space-y-2 font-mono text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span>游戏库总游戏:</span>
                    <span className="font-bold text-white font-display">128</span>
                  </div>
                  <div className="flex justify-between">
                    <span>徽章数量:</span>
                    <span className="font-bold text-white font-display">14</span>
                  </div>
                  <div className="flex justify-between">
                    <span>评测发表数:</span>
                    <span className="font-bold text-white font-display">25</span>
                  </div>
                  <div className="flex justify-between">
                    <span>好友数量:</span>
                    <span className="font-bold text-white font-display">89</span>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Racket Spec Detail Modal (Surgical overlay popup) */}
      <AnimatePresence>
        {selectedGear && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0c0d14] border-4 border-black rounded-3xl p-6 max-w-md w-full shadow-[8px_8px_0px_0px_#00f0ff] space-y-4 relative text-white"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="font-mono text-[9px] uppercase bg-black text-[#00f0ff] border border-[#00f0ff]/40 px-2 py-0.5 rounded">
                    {selectedGear.brand} / {selectedGear.type}
                  </span>
                  <h3 className="font-display font-black text-xl text-white">{selectedGear.name}</h3>
                </div>
                <button
                  onClick={() => setSelectedGear(null)}
                  className="bg-black hover:bg-slate-900 border-2 border-[#00f0ff] text-[#00f0ff] w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="bg-[#10111e]/90 border-2 border-[#00f0ff]/20 p-4 rounded-2xl space-y-2.5 text-xs font-mono text-slate-300">
                <div>
                  <span className="text-slate-500 block text-[9px]">型号及参数 SPECIFICATIONS</span>
                  <span className="text-white font-bold text-sm">{selectedGear.specs}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[9px]">配色 COLORWAY</span>
                  <span className="text-white font-semibold">{selectedGear.color}</span>
                </div>
              </div>

              <div className="text-sm text-slate-300 font-sans leading-relaxed border-l-4 border-[#ffe600] pl-3">
                {selectedGear.description}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setSelectedGear(null)}
                  className="w-full bg-[#00f0ff] text-black border-2 border-black font-display font-bold text-xs py-2.5 rounded-xl shadow-[3px_3px_0px_0px_#ffe600] hover:bg-[#00d0df] cursor-pointer"
                >
                  确认并关闭档案
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Gear Overlay Modal */}
      <AnimatePresence>
        {isAddingGear && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0c0d14] border-4 border-black rounded-3xl p-6 max-w-md w-full shadow-[8px_8px_0px_0px_#ff007f] space-y-4 relative overflow-y-auto max-h-[90vh] text-white"
            >
              <div className="flex justify-between items-center pb-2 border-b-2 border-[#ff007f]/20">
                <h3 className="font-display font-black text-lg text-[#ff007f]">🚀 新增装备配置</h3>
                <button
                  onClick={() => setIsAddingGear(false)}
                  className="bg-black text-[#ff007f] hover:bg-slate-950 border-2 border-[#ff007f] w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAddGear({
                    name: gearFormName,
                    brand: gearFormBrand,
                    type: gearFormType,
                    specs: gearFormSpecs,
                    color: gearFormColor,
                    description: gearFormDescription,
                  });
                  // Reset form
                  setGearFormName('');
                  setGearFormBrand('YONEX');
                  setGearFormType('racket');
                  setGearFormSpecs('');
                  setGearFormColor('');
                  setGearFormDescription('');
                }}
                className="space-y-3.5 text-xs text-slate-300"
              >
                <div>
                  <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">装备类型 TYPE</label>
                  <div className="grid grid-cols-4 gap-2">
                    {(['racket', 'string', 'shoes', 'other'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setGearFormType(t)}
                        className={`py-1.5 px-2 rounded-lg border-2 font-display font-bold text-[10px] text-center capitalize cursor-pointer transition-all ${
                          gearFormType === t
                            ? 'bg-[#ff007f] text-black border-black shadow-[1px_1px_0px_0px_#00f0ff]'
                            : 'bg-black text-slate-300 border-[#ff007f]/40 hover:border-[#ff007f]'
                        }`}
                      >
                        {t === 'racket' ? '球拍' : t === 'string' ? '羽线' : t === 'shoes' ? '球鞋' : '其他'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">装备名称 NAME</label>
                  <input
                    type="text"
                    required
                    placeholder="如: ASTROX 100ZZ"
                    value={gearFormName}
                    onChange={(e) => setGearFormName(e.target.value)}
                    className="w-full bg-black border-2 border-[#ff007f]/40 px-3 py-2 rounded-xl text-xs font-sans text-white focus:border-[#ff007f] focus:outline-none focus:ring-1 focus:ring-[#ff007f]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">品牌 BRAND</label>
                    <input
                      type="text"
                      required
                      placeholder="如: YONEX / LI-NING"
                      value={gearFormBrand}
                      onChange={(e) => setGearFormBrand(e.target.value)}
                      className="w-full bg-black border-2 border-[#ff007f]/40 px-3 py-2 rounded-xl text-xs font-sans text-white focus:border-[#ff007f] focus:outline-none focus:ring-1 focus:ring-[#ff007f]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">配色 COLORWAY</label>
                    <input
                      type="text"
                      required
                      placeholder="如: 古红/黑/金 (Cherry Red)"
                      value={gearFormColor}
                      onChange={(e) => setGearFormColor(e.target.value)}
                      className="w-full bg-black border-2 border-[#ff007f]/40 px-3 py-2 rounded-xl text-xs font-sans text-white focus:border-[#ff007f] focus:outline-none focus:ring-1 focus:ring-[#ff007f]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">技术参数 / 磅数 SPECS</label>
                  <input
                    type="text"
                    required
                    placeholder="如: 3U G5 | BG-80 @ 28 lbs"
                    value={gearFormSpecs}
                    onChange={(e) => setGearFormSpecs(e.target.value)}
                    className="w-full bg-black border-2 border-[#ff007f]/40 px-3 py-2 rounded-xl text-xs font-mono text-white focus:border-[#ff007f] focus:outline-none focus:ring-1 focus:ring-[#ff007f]"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">实战评测 / 亮点亮点 FEATURES</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="写一些实战体验，如: 极细实心功中杆，下压角度尖锐..."
                    value={gearFormDescription}
                    onChange={(e) => setGearFormDescription(e.target.value)}
                    className="w-full bg-black border-2 border-[#ff007f]/40 px-3 py-2 rounded-xl text-xs font-sans text-white focus:border-[#ff007f] focus:outline-none focus:ring-1 focus:ring-[#ff007f] resize-none"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-[#ff007f] text-black border-2 border-black font-display font-bold text-xs py-2.5 rounded-xl shadow-[3px_3px_0px_0px_#00f0ff] hover:bg-[#df006f] cursor-pointer"
                  >
                    保存配置
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAddingGear(false)}
                    className="flex-1 bg-black text-[#ff007f] border-2 border-[#ff007f]/60 font-display font-bold text-xs py-2.5 rounded-xl shadow-[3px_3px_0px_0px_#00f0ff] hover:bg-slate-950 cursor-pointer"
                  >
                    取消
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Rival Overlay Modal */}
      <AnimatePresence>
        {isAddingRival && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0c0d14] border-4 border-black rounded-3xl p-6 max-w-md w-full shadow-[8px_8px_0px_0px_#00f0ff] space-y-4 relative overflow-y-auto max-h-[90vh] text-white"
            >
              <div className="flex justify-between items-center pb-2 border-b-2 border-[#00f0ff]/20">
                <h3 className="font-display font-black text-lg text-[#00f0ff]">⚔️ 新增对手档案</h3>
                <button
                  onClick={() => setIsAddingRival(false)}
                  className="bg-black text-[#00f0ff] hover:bg-slate-950 border-2 border-[#00f0ff] w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAddRival({
                    name: rivalFormName,
                    country: rivalFormCountry,
                    discipline: rivalFormDiscipline,
                    winRate: Number(rivalFormWinRate),
                    h2hRecord: {
                      wins: Number(rivalFormWins),
                      losses: Number(rivalFormLosses),
                    },
                    recentMatch: rivalFormRecentMatch,
                  });
                  // Reset form
                  setRivalFormName('');
                  setRivalFormCountry('中国 | 业余甲组');
                  setRivalFormDiscipline('男单');
                  setRivalFormWinRate(50);
                  setRivalFormWins(5);
                  setRivalFormLosses(5);
                  setRivalFormRecentMatch('胜 (21-18, 21-15)');
                }}
                className="space-y-3.5 text-xs text-slate-300"
              >
                <div>
                  <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">对手姓名 NAME / NICKNAME</label>
                  <input
                    type="text"
                    required
                    placeholder="如: 阿伟 (大力重杀王)"
                    value={rivalFormName}
                    onChange={(e) => setRivalFormName(e.target.value)}
                    className="w-full bg-black border-2 border-[#00f0ff]/40 px-3 py-2 rounded-xl text-xs font-sans text-white focus:border-[#00f0ff] focus:outline-none focus:ring-1 focus:ring-[#00f0ff]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">地区/水平 COUNTRY / LEVEL</label>
                    <input
                      type="text"
                      required
                      placeholder="如: 中国 | 业余甲组"
                      value={rivalFormCountry}
                      onChange={(e) => setRivalFormCountry(e.target.value)}
                      className="w-full bg-black border-2 border-[#00f0ff]/40 px-3 py-2 rounded-xl text-xs font-sans text-white focus:border-[#00f0ff] focus:outline-none focus:ring-1 focus:ring-[#00f0ff]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">擅长单双项 DISCIPLINE</label>
                    <input
                      type="text"
                      required
                      placeholder="如: 男单/男双"
                      value={rivalFormDiscipline}
                      onChange={(e) => setRivalFormDiscipline(e.target.value)}
                      className="w-full bg-black border-2 border-[#00f0ff]/40 px-3 py-2 rounded-xl text-xs font-sans text-white focus:border-[#00f0ff] focus:outline-none focus:ring-1 focus:ring-[#00f0ff]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">我的胜率 WR %</label>
                    <input
                      type="number"
                      required
                      min="0"
                      max="100"
                      value={rivalFormWinRate}
                      onChange={(e) => setRivalFormWinRate(Number(e.target.value))}
                      className="w-full bg-black border-2 border-[#00f0ff]/40 px-3 py-2 rounded-xl text-xs font-mono text-white focus:border-[#00f0ff] focus:outline-none focus:ring-1 focus:ring-[#00f0ff]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">我胜场 WINS</label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={rivalFormWins}
                      onChange={(e) => setRivalFormWins(Number(e.target.value))}
                      className="w-full bg-black border-2 border-[#00f0ff]/40 px-3 py-2 rounded-xl text-xs font-mono text-white focus:border-[#00f0ff] focus:outline-none focus:ring-1 focus:ring-[#00f0ff]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">我负场 LOSSES</label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={rivalFormLosses}
                      onChange={(e) => setRivalFormLosses(Number(e.target.value))}
                      className="w-full bg-black border-2 border-[#00f0ff]/40 px-3 py-2 rounded-xl text-xs font-mono text-white focus:border-[#00f0ff] focus:outline-none focus:ring-1 focus:ring-[#00f0ff]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">最近对决比分 RECENT MATCH</label>
                  <input
                    type="text"
                    required
                    placeholder="如: 胜 (21-19, 21-18) 惜败 / 完败"
                    value={rivalFormRecentMatch}
                    onChange={(e) => setRivalFormRecentMatch(e.target.value)}
                    className="w-full bg-black border-2 border-[#00f0ff]/40 px-3 py-2 rounded-xl text-xs font-mono text-white focus:border-[#00f0ff] focus:outline-none focus:ring-1 focus:ring-[#00f0ff]"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-[#00f0ff] text-black border-2 border-black font-display font-bold text-xs py-2.5 rounded-xl shadow-[3px_3px_0px_0px_#ff007f] hover:bg-[#00d0df] cursor-pointer"
                  >
                    保存对手
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAddingRival(false)}
                    className="flex-1 bg-black text-[#00f0ff] border-2 border-[#00f0ff]/60 font-display font-bold text-xs py-2.5 rounded-xl shadow-[3px_3px_0px_0px_#ff007f] hover:bg-slate-950 cursor-pointer"
                  >
                    取消
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
