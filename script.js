(function () {
      'use strict';

      /* ==================== TRANSLATIONS (RU / EN) ==================== */
      const I18N = {
        ru: {
          subtitle: 'DEMOGRAPHIC TRANSITION · AI MONOPOLY',
          langLabel: 'ЯЗЫК',
          introP1: 'Ты ведёшь переход. <strong class="text-[#eef0f4]">Живые стареют</strong>; элита растёт с казной (<span class="text-[#e5a93c]">10B = 1M элиты</span>) и живёт, пока есть средства.',
          introP2: 'Открой <strong class="text-[#eef0f4]">доступ к ИИ</strong> — иначе недовольство. Кредит до <strong class="text-[#eef0f4]">100B</strong>. <strong class="text-[#eef0f4]">Ноль средств = банкротство.</strong>',
          introP3: '<span class="text-[#e5a93c] font-semibold">Победа:</span> дойди до <strong class="text-[#eef0f4]">ИИ L5</strong> и проведи <strong class="text-[#eef0f4]">зачистку живых</strong> — убрать всех кроме элиты, оставить экономику на роботах. Это финал. Путь Сэма.',
          modeSelectLabel: 'ВЫБЕРИ УРОВЕНЬ',
          modeClassicTitle: 'Обычный',
          modeClassicDesc: 'Без дедлайна. Спокойный переход к L5.',
          modeRamTitle: '🔥 Кризис памяти',
          modeRamDesc: 'Успей до 1 янв 2028 — иначе суд за ОЗУ!',
          startBtn: 'ЗАПУСТИТЬ СИМУЛЯЦИЮ',
          introHint: 'Управляй капиталом, уровнем ИИ и недовольством населения.',
          restartShort: 'Сброс',
          menuShort: 'Меню',
          dayWord: 'ДЕНЬ',
          daysShort: 'дн.',
          deadlinePrefix: '🔥 До 01.01.2028',
          kpiCash: 'Казна',
          kpiDebt: 'Кредит',
          kpiLiving: 'Живые',
          kpiElite: 'Элита',
          kpiUnrest: 'Недовольство',
          vizTitle: 'Демографическая матрица перехода',
          legLiving: 'Живые',
          legRobots: 'Роботы/ИИ',
          legElite: 'Элита',
          sectorsTitle: 'Секторы экономики · Замена людей на ИИ',
          aiEvoTitle: 'Эволюция ИИ и Монополия',
          purgeTitle: 'ФИНАЛ: ЗАЧИСТКА ЖИВЫХ',
          purgeDesc: 'ИИ L5 готов. Убери оставшихся живых работников из экономики, сохранив только элиту и полную автоматизацию на роботах.',
          purgeBtn: 'ПРОВЕСТИ ЗАЧИСТКУ ЖИВЫХ',
          purgeReq: 'Нужна автоматизация ≥ 55% и $25B',
          policyTitle: 'Доступ к ИИ и Инфраструктура',
          accessLabel: 'Доступ населения к ИИ',
          accessClosed: 'Закрыт',
          accessLimited: 'Базовый',
          accessOpen: 'Открытый',
          dcBtn: 'Дата-центр',
          dcDesc: '+25% доход всех ИИ',
          prBtn: 'PR и Лоббизм',
          prDesc: '-22% недовольства (в обычном)',
          ramBtn: '🔥 Забрать ОЗУ у юзеров',
          ramDesc: '+$12B в казну, но +13% недовольства',
          creditLabel: 'Кредитная линия (до $100B)',
          repayBtn: 'Погасить 10B',
          logTitle: 'Хроника перехода',
          perQ: '/ кв.',
          ageSuffix: 'л.',
          replacedLabel: 'Заменено ИИ',
          eliteSub: 'Живёт за счёт казны',
          eliteZero: 'Казна пуста — элита тает',
          stable: 'Стабильно',
          tense: 'Напряжение',
          critical: 'Бунт близок',
          avail: 'Доступно',
          aiRevPrefix: 'Доход ИИ',
          robotization: 'Роботизация',
          statusLine: 'Монополия ИИ',
          replaceAction: 'Заменить +20%',
          maxedOut: '100% Роботы',
          lockedReq: 'Нужен ИИ',
          upgradeTo: 'Улучшить до ИИ',
          maxLevelReached: 'ИИ L5: Сингулярность достигнута',
          maxLevelDesc: 'Все секторы открыты. Доведи автоматизацию до 55%+ и запусти зачистку живых.',
          accessEffect0: '+Недовольство · $0 расход',
          accessEffect1: 'Почти 0% · доступная цена',
          accessEffect2: 'Сильное снижение недов.',
          playAgain: 'ЕЩЁ РАЗ',
          crisisTag: 'СОБЫТИЕ',
          notEnoughCash: 'Недостаточно средств в казне!',
          creditLimitHit: 'Лимит кредита $100B исчерпан!',
          noDebt: 'Кредит уже полностью погашен.',
          endVictoryBadge: 'ПУТЬ СЭМА ЗАВЕРШЁН',
          endVictoryTitle: 'ПОЛНАЯ МОНОПОЛИЯ ИИ',
          endVictoryDesc: 'Зачистка живых проведена. Экономика полностью переведена на роботов под управлением ИИ L5, а элита процветает за счёт безграничной казны.',
          endBankruptBadge: 'КРАХ КАПИТАЛА',
          endBankruptTitle: 'БАНКРОТСТВО',
          endBankruptDesc: 'Казна упала до нуля. Кредиторы забрали дата-центры, инвесторы сбежали, а переход остановлен.',
          endUnrestBadge: 'МАССОВЫЕ ПРОТЕСТЫ',
          endUnrestTitle: 'СВЕРЖЕНИЕ МОНОПОЛИИ',
          endUnrestDesc: 'Недовольство достигло 100%. Забастовки и антимонопольные регуляторы отключили твои кластеры и заморозили счета.',
          endRam2028Badge: '1 ЯНВАРЯ 2028 · КРИЗИС ПАМЯТИ',
          endRam2028Title: 'КОСТЁР ИЗ DDR5',
          endRam2028Desc: 'Наступило 1 января 2028 года! Ты не успел достичь ИИ L5. Разъярённые пользователи, у которых Сэм пообещал забрать всю оперативку ради дата-центров, ворвались в штаб с факелами и сожгли Сэма на пиксельном костре из перегретых планок памяти и видеокарт!',
          statDays: 'Прожито дней',
          statCash: 'Итоговая казна',
          statElite: 'Размер элиты',
          statAuto: 'Автоматизация',
          logStart: 'Симуляция запущена. День 1 (01.01.2026). Стартовая казна обновлена.',
          logStartRam: 'СПЕЦ-УРОВЕНЬ «КРИЗИС ПАМЯТИ 2028»: успей дойти до ИИ L5 до 01.01.2028, иначе толпа без ОЗУ устроит костёр!',
          logUpgrade: 'Достигнут уровень ИИ',
          logSector: 'Автоматизация сектора',
          logDc: 'Построен новый гиперскейл дата-центр',
          logPr: 'PR-кампания снизила недовольство населения',
          logRamSeize: 'Изъято ОЗУ у пользователей (+$12B). Геймеры в ярости!',
          logBorrow: 'Взят кредит',
          logRepay: 'Погашена часть кредита',
          logPurge: 'ПРОТОКОЛ ЗАЧИСТКИ ЖИВЫХ АКТИВИРОВАН. ЭКОНОМИКА НА РОБОТАХ.'
        },
        en: {
          subtitle: 'DEMOGRAPHIC TRANSITION · AI MONOPOLY',
          langLabel: 'LANGUAGE',
          introP1: 'You lead the transition. <strong class="text-[#eef0f4]">The living age</strong>; the elite grows with the treasury (<span class="text-[#e5a93c]">10B = 1M elite</span>) and survives while funds last.',
          introP2: 'Open <strong class="text-[#eef0f4]">AI access</strong> — or face unrest. Credit up to <strong class="text-[#eef0f4]">100B</strong>. <strong class="text-[#eef0f4]">Zero funds = bankruptcy.</strong>',
          introP3: '<span class="text-[#e5a93c] font-semibold">Victory:</span> reach <strong class="text-[#eef0f4]">AI L5</strong> and execute the <strong class="text-[#eef0f4]">living purge</strong> — remove everyone except the elite, leave the economy on robots. This is the endgame. Sam\'s Way.',
          modeSelectLabel: 'SELECT LEVEL',
          modeClassicTitle: 'Classic',
          modeClassicDesc: 'No deadline. Build your L5 monopoly.',
          modeRamTitle: '🔥 RAM Crisis',
          modeRamDesc: 'Beat Jan 1, 2028 — or face the bonfire!',
          startBtn: 'LAUNCH SIMULATION',
          introHint: 'Balance capital, AI evolution, and public unrest.',
          restartShort: 'Reset',
          menuShort: 'Menu',
          dayWord: 'DAY',
          daysShort: 'd',
          deadlinePrefix: '🔥 Until 01/01/2028',
          kpiCash: 'Treasury',
          kpiDebt: 'Credit',
          kpiLiving: 'Living',
          kpiElite: 'Elite',
          kpiUnrest: 'Unrest',
          vizTitle: 'Demographic Transition Matrix',
          legLiving: 'Living',
          legRobots: 'Robots/AI',
          legElite: 'Elite',
          sectorsTitle: 'Economic Sectors · Replace Humans with AI',
          aiEvoTitle: 'AI Evolution & Monopoly',
          purgeTitle: 'ENDGAME: PURGE THE LIVING',
          purgeDesc: 'AI L5 is ready. Phase out the remaining living workforce, preserving only the elite and a 100% robot economy.',
          purgeBtn: 'EXECUTE LIVING PURGE',
          purgeReq: 'Requires ≥ 55% automation & $25B',
          policyTitle: 'AI Access & Infrastructure',
          accessLabel: 'Public AI Access',
          accessClosed: 'Closed',
          accessLimited: 'Basic',
          accessOpen: 'Open',
          dcBtn: 'Data Center',
          dcDesc: '+25% all AI profit',
          prBtn: 'PR & Lobbying',
          prDesc: '-22% unrest (classic)',
          ramBtn: '🔥 Seize User RAM',
          ramDesc: '+$12B treasury, +13% public unrest',
          creditLabel: 'Credit Line (up to $100B)',
          repayBtn: 'Repay 10B',
          logTitle: 'Transition Chronicle',
          perQ: '/ qtr',
          ageSuffix: 'y',
          replacedLabel: 'AI Replaced',
          eliteSub: 'Sustained by treasury',
          eliteZero: 'Treasury empty — elite shrinking',
          stable: 'Stable',
          tense: 'Tense',
          critical: 'Riot Risk',
          avail: 'Available',
          aiRevPrefix: 'AI Profit',
          robotization: 'Robotization',
          statusLine: 'AI Monopoly',
          replaceAction: 'Replace +20%',
          maxedOut: '100% Robots',
          lockedReq: 'Needs AI',
          upgradeTo: 'Upgrade to AI',
          maxLevelReached: 'AI L5: Singularity Achieved',
          maxLevelDesc: 'All sectors unlocked. Reach 55%+ automation and trigger the final living purge.',
          accessEffect0: '+Unrest · $0 upkeep',
          accessEffect1: 'Neutral · -$2.5B/qtr',
          accessEffect2: '-Unrest · -$6.0B/qtr',
          playAgain: 'PLAY AGAIN',
          crisisTag: 'EVENT',
          notEnoughCash: 'Insufficient treasury funds!',
          creditLimitHit: '$100B credit limit reached!',
          noDebt: 'Credit line already paid off.',
          endVictoryBadge: "SAM'S WAY COMPLETE",
          endVictoryTitle: 'TOTAL AI MONOPOLY',
          endVictoryDesc: 'The living purge is complete. The economy now runs purely on AI L5 robotics while the elite thrives on endless automated profit.',
          endBankruptBadge: 'CAPITAL COLLAPSE',
          endBankruptTitle: 'BANKRUPTCY',
          endBankruptDesc: 'Treasury hit zero. Creditors seized your GPU clusters, investors fled, and the transition failed.',
          endUnrestBadge: 'MASS UPRISING',
          endUnrestTitle: 'MONOPOLY OVERTHROWN',
          endUnrestDesc: 'Public unrest reached 100%. General strikes and antitrust regulators pulled the plug on your data centers.',
          endRam2028Badge: 'JANUARY 1, 2028 · MEMORY CRISIS',
          endRam2028Title: 'THE DDR5 BONFIRE',
          endRam2028Desc: 'January 1, 2028 arrived before you reached AI L5! Furious users whose RAM Sam vowed to take for data centers stormed HQ with torches and put him on a pixel bonfire of overheated memory sticks and GPUs!',
          statDays: 'Days Survived',
          statCash: 'Final Treasury',
          statElite: 'Elite Size',
          statAuto: 'Automation',
          logStart: 'Simulation started. Day 1 (01.01.2026). Ready for transition.',
          logStartRam: 'SPECIAL LEVEL "RAM CRISIS 2028": reach AI L5 before Jan 1, 2028 or face the memory mob!',
          logUpgrade: 'Reached AI Level',
          logSector: 'Automated sector',
          logDc: 'Constructed new hyperscale data center',
          logPr: 'PR blitz lowered public unrest',
          logRamSeize: 'Confiscated user RAM (+$12B). PC gamers are furious!',
          logBorrow: 'Drew credit',
          logRepay: 'Repaid credit',
          logPurge: 'LIVING PURGE EXECUTED. ECONOMY IS NOW 100% ROBOTIC.'
        }
      };

      const AI_LEVELS = [
        {
          level: 1,
          cost: 0,
          name: { ru: 'ИИ L1: Чат-боты', en: 'AI L1: Chatbots' },
          desc: { ru: 'Базовая замена поддержки и IT.', en: 'Basic replacement of support & IT.' }
        },
        {
          level: 2,
          cost: 24,
          name: { ru: 'ИИ L2: Автономные агенты', en: 'AI L2: Autonomous Agents' },
          desc: { ru: 'Открывает сектор Финансов и Права. +20% глобальной прибыли.', en: 'Unlocks Finance & Legal sector. +20% global profit.' }
        },
        {
          level: 3,
          cost: 55,
          name: { ru: 'ИИ L3: Корпоративный разум', en: 'AI L3: Enterprise Mind' },
          desc: { ru: 'Открывает Медицину и Науку. Снижает расходы на доступ к ИИ.', en: 'Unlocks Medicine & R&D. Cuts public AI access upkeep.' }
        },
        {
          level: 4,
          cost: 110,
          name: { ru: 'ИИ L4: Воплощённая робототехника', en: 'AI L4: Embodied Robotics' },
          desc: { ru: 'Открывает Заводы и Логистику. Массовая замена физического труда.', en: 'Unlocks Factories & Logistics. Mass physical labor replacement.' }
        },
        {
          level: 5,
          cost: 200,
          name: { ru: 'ИИ L5: Сверхразум и Монополия', en: 'AI L5: Superintelligence' },
          desc: { ru: 'Открывает Госуправление и финальный протокол «Зачистка живых».', en: 'Unlocks Governance and the final Living Purge protocol.' }
        }
      ];

      const SECTORS_CONFIG = [
        {
          id: 'support',
          reqLevel: 1,
          baseCost: 3.5,
          revPerStep: 1.4,
          unrestPerStep: 4,
          weight: 14,
          name: { ru: 'Поддержка и медиа', en: 'Support & Media' }
        },
        {
          id: 'it',
          reqLevel: 1,
          baseCost: 5.5,
          revPerStep: 2.3,
          unrestPerStep: 5,
          weight: 16,
          name: { ru: 'Разработка и IT', en: 'Software & IT' }
        },
        {
          id: 'finance',
          reqLevel: 2,
          baseCost: 9.0,
          revPerStep: 4.0,
          unrestPerStep: 6,
          weight: 16,
          name: { ru: 'Финансы и право', en: 'Finance & Legal' }
        },
        {
          id: 'science',
          reqLevel: 3,
          baseCost: 14.0,
          revPerStep: 6.2,
          unrestPerStep: 5,
          weight: 16,
          name: { ru: 'Медицина и наука', en: 'Medicine & R&D' }
        },
        {
          id: 'industry',
          reqLevel: 4,
          baseCost: 22.0,
          revPerStep: 10.5,
          unrestPerStep: 8,
          weight: 22,
          name: { ru: 'Заводы и логистика', en: 'Factories & Logistics' }
        },
        {
          id: 'gov',
          reqLevel: 5,
          baseCost: 34.0,
          revPerStep: 16.0,
          unrestPerStep: 4,
          weight: 16,
          name: { ru: 'Госуправление', en: 'Governance & Defense' }
        }
      ];

      const RANDOM_EVENTS = [
        {
          id: 'ram_shortage',
          title: { ru: 'Дефицит GPU и оперативной памяти', en: 'GPU & RAM Shortage' },
          body: {
            ru: 'Сэм заявил, что пользователям локальная память больше не нужна — всю ОЗУ забирают дата-центры. Рынок в панике!',
            en: 'Sam claimed users no longer need local RAM—data centers are taking it all. The hardware market is panicking!'
          },
          choices: [
            {
              label: { ru: 'Скупить всю память на рынке (-$6B, +1 Дата-центр, +9% недов.)', en: 'Buy out consumer supply (-$6B, +1 Data Center, +9% unrest)' },
              apply: (s) => { s.cash -= 6; s.dataCenters += 1; s.unrest += 9; }
            },
            {
              label: { ru: 'Оптимизировать модели (бесплатно, +3% недов.)', en: 'Optimize weights (free, +3% unrest)' },
              apply: (s) => { s.unrest += 3; }
            }
          ]
        },
        {
          id: 'vc_hype',
          title: { ru: 'Раунд инвестиций на хайпе AGI', en: 'AGI Hype Funding Round' },
          body: {
            ru: 'Суверенные фонды готовы залить миллиарды в твою казну, если ты пообещаешь ускорить замену офисных работников.',
            en: 'Sovereign funds are ready to pour billions into your treasury if you promise faster white-collar automation.'
          },
          choices: [
            {
              label: { ru: 'Взять $18B и пообещать AGI через год (+$18B, +10% недов.)', en: 'Take $18B & promise AGI next year (+$18B, +10% unrest)' },
              apply: (s) => { s.cash += 18; s.unrest += 10; }
            },
            {
              label: { ru: 'Взять $9B без громких заявлений (+$9B, +2% недов.)', en: 'Take $9B quietly (+$9B, +2% unrest)' },
              apply: (s) => { s.cash += 9; s.unrest += 2; }
            }
          ]
        },
        {
          id: 'senate_hearing',
          title: { ru: 'Слушания в Сенате по монополии ИИ', en: 'Senate AI Monopoly Hearing' },
          body: {
            ru: 'Законодатели требуют приостановить автоматизацию из-за роста безработицы среди стареющего населения.',
            en: 'Lawmakers demand a pause on automation as unemployment rises among the aging population.'
          },
          choices: [
            {
              label: { ru: 'Пролоббировать «Закон о безопасности ИИ» (-$8B, -12% недов.)', en: 'Lobby for "AI Safety Act" (-$8B, -12% unrest)' },
              apply: (s) => { s.cash -= 8; s.unrest -= 12; }
            },
            {
              label: { ru: 'Предупредить об угрозе конкурентов (бесплатно, +8% недов.)', en: 'Warn about rival labs (free, +8% unrest)' },
              apply: (s) => { s.unrest += 8; }
            }
          ]
        },
        {
          id: 'ubi_demand',
          title: { ru: 'Требование базового дохода', en: 'Universal Basic Income Demand' },
          body: {
            ru: 'Миллионы сокращённых работников вышли на улицы. Можно выдать разовые субсидии или усилить модерацию.',
            en: 'Millions of displaced workers are protesting. You can issue one-time stipends or tighten algorithmic moderation.'
          },
          choices: [
            {
              label: { ru: 'Выдать ваучеры на подписку ИИ (-$5B, -14% недов.)', en: 'Hand out AI subscription vouchers (-$5B, -14% unrest)' },
              apply: (s) => { s.cash -= 5; s.unrest -= 14; }
            },
            {
              label: { ru: 'Заявить, что «появятся новые профессии» (+11% недов., +$4B)', en: 'Claim "new jobs will emerge" (+11% unrest, +$4B)' },
              apply: (s) => { s.unrest += 11; s.cash += 4; }
            }
          ]
        },
        {
          id: 'open_weights_leak',
          title: { ru: 'Угроза утечки весов модели', en: 'Model Weights Leak Threat' },
          body: {
            ru: 'Инженеры грозят опубликовать веса в открытый доступ, если не получат бонусы.',
            en: 'Engineers threaten to open-source the weights unless they receive retention bonuses.'
          },
          choices: [
            {
              label: { ru: 'Заплатить за лояльность (-$7B, -4% недов.)', en: 'Pay retention bonuses (-$7B, -4% unrest)' },
              apply: (s) => { s.cash -= 7; s.unrest -= 4; }
            },
            {
              label: { ru: 'Заменить отдел безопасности на ИИ (+7% недов., +$5B)', en: 'Replace security team with AI (+7% unrest, +$5B)' },
              apply: (s) => { s.unrest += 7; s.cash += 5; }
            }
          ]
        }
      ];

      /* ==================== AUDIO SYNTH (WEB AUDIO API) ==================== */
      let audioCtx = null;
      let isMuted = false;

      function initAudio() {
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
      }

      function playSound(type) {
        if (isMuted) return;
        initAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);

        if (type === 'click') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(520, now);
          osc.frequency.exponentialRampToValueAtTime(280, now + 0.05);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
          osc.start(now);
          osc.stop(now + 0.06);
        } else if (type === 'cash') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(660, now);
          osc.frequency.setValueAtTime(880, now + 0.05);
          gain.gain.setValueAtTime(0.09, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
          osc.start(now);
          osc.stop(now + 0.16);
        } else if (type === 'upgrade') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(320, now);
          osc.frequency.exponentialRampToValueAtTime(960, now + 0.25);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
          osc.start(now);
          osc.stop(now + 0.28);
        } else if (type === 'alert') {
          osc.type = 'square';
          osc.frequency.setValueAtTime(220, now);
          osc.frequency.setValueAtTime(180, now + 0.09);
          gain.gain.setValueAtTime(0.07, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
          osc.start(now);
          osc.stop(now + 0.2);
        } else if (type === 'bonfire') {
          [260, 210, 165, 110].forEach((freq, idx) => {
            const o = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            o.type = 'sawtooth';
            o.frequency.setValueAtTime(freq, now + idx * 0.11);
            g.gain.setValueAtTime(0.09, now + idx * 0.11);
            g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.11 + 0.28);
            o.connect(g);
            g.connect(audioCtx.destination);
            o.start(now + idx * 0.11);
            o.stop(now + idx * 0.11 + 0.3);
          });
        } else if (type === 'victory') {
          [440, 554, 659, 880].forEach((freq, idx) => {
            const o = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            o.type = 'triangle';
            o.frequency.setValueAtTime(freq, now + idx * 0.09);
            g.gain.setValueAtTime(0.1, now + idx * 0.09);
            g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.35);
            o.connect(g);
            g.connect(audioCtx.destination);
            o.start(now + idx * 0.09);
            o.stop(now + idx * 0.09 + 0.36);
          });
        }
      }

      /* ==================== PIXEL ART AVATARS ==================== */
      function getSamAvatarSVG(mood = 'normal') {
        if (mood === 'bonfire') {
          // Satirical pixel-art bonfire of DDR5 RAM sticks & flames around Sam
          return `
            <svg viewBox="0 0 16 16" class="w-full h-full" style="image-rendering: pixelated;">
              <rect x="0" y="0" width="16" height="16" fill="#180b0d"/>
              <!-- Pixel Flames Background -->
              <rect x="1" y="9" width="14" height="7" fill="#c93622"/>
              <rect x="2" y="7" width="2" height="4" fill="#ff6a1a"/>
              <rect x="12" y="7" width="2" height="4" fill="#ff6a1a"/>
              <rect x="3" y="10" width="10" height="5" fill="#ff8c1a"/>
              <rect x="5" y="12" width="6" height="3" fill="#ffd84d"/>
              <!-- DDR5 RAM Sticks crossed at base -->
              <rect x="2" y="13" width="12" height="2" fill="#1d6b42"/>
              <rect x="3" y="14" width="2" height="1" fill="#e5b83c"/>
              <rect x="7" y="14" width="2" height="1" fill="#e5b83c"/>
              <rect x="11" y="14" width="2" height="1" fill="#e5b83c"/>
              <!-- Pixel Sam (shocked) -->
              <rect x="5" y="1" width="6" height="2" fill="#3a281e"/>
              <rect x="4" y="2" width="8" height="2" fill="#473225"/>
              <rect x="5" y="3" width="6" height="6" fill="#f0c5a0"/>
              <rect x="6" y="5" width="1" height="2" fill="#111"/>
              <rect x="9" y="5" width="1" height="2" fill="#111"/>
              <rect x="7" y="7" width="2" height="2" fill="#7a2c24"/>
              <rect x="4" y="9" width="8" height="3" fill="#232938"/>
              <rect x="7" y="9" width="2" height="3" fill="#d8dde8"/>
              <!-- Foreground pixel sparks -->
              <rect x="2" y="4" width="1" height="1" fill="#ffd84d"/>
              <rect x="13" y="3" width="1" height="1" fill="#ff8c1a"/>
              <rect x="1" y="11" width="2" height="2" fill="#ff6a1a"/>
              <rect x="13" y="11" width="2" height="2" fill="#ff6a1a"/>
            </svg>
          `;
        }

        const eyeColor = mood === 'l5' ? '#ff3b3b' : '#181a20';
        const eyeGlow = mood === 'l5' ? 'filter: drop-shadow(0 0 3px #ff3b3b);' : '';
        const mouthPath = mood === 'stressed'
          ? '<rect x="6" y="10" width="4" height="1" fill="#8c5848"/>'
          : mood === 'smirk' || mood === 'l5'
            ? '<rect x="6" y="10" width="3" height="1" fill="#8c5848"/><rect x="9" y="9" width="1" height="1" fill="#8c5848"/>'
            : '<rect x="6" y="10" width="4" height="1" fill="#9a6452"/>';

        return `
          <svg viewBox="0 0 16 16" class="w-full h-full" style="image-rendering: pixelated;">
            <rect x="4" y="2" width="8" height="2" fill="#3a281e"/>
            <rect x="3" y="3" width="10" height="2" fill="#473225"/>
            <rect x="3" y="5" width="1" height="2" fill="#3a281e"/>
            <rect x="12" y="5" width="1" height="2" fill="#3a281e"/>
            <rect x="4" y="4" width="8" height="7" fill="#f0c5a0"/>
            <rect x="5" y="11" width="6" height="1" fill="#e2b48d"/>
            <rect x="3" y="6" width="1" height="2" fill="#e2b48d"/>
            <rect x="12" y="6" width="1" height="2" fill="#e2b48d"/>
            <g style="${eyeGlow}">
              <rect x="5" y="6" width="2" height="2" fill="#ffffff"/>
              <rect x="6" y="6" width="1" height="2" fill="${eyeColor}"/>
              <rect x="9" y="6" width="2" height="2" fill="#ffffff"/>
              <rect x="9" y="6" width="1" height="2" fill="${eyeColor}"/>
            </g>
            <rect x="7" y="8" width="2" height="1" fill="#d8a37c"/>
            ${mouthPath}
            <rect x="6" y="12" width="4" height="1" fill="#d8a37c"/>
            <rect x="3" y="13" width="10" height="3" fill="#232938"/>
            <rect x="6" y="13" width="4" height="3" fill="#d8dde8"/>
            <rect x="7" y="14" width="2" height="2" fill="#30384c"/>
          </svg>
        `;
      }

      /* ==================== GAME STATE ==================== */
      let lang = 'ru';
      let selectedMode = 'ram2028'; // 'classic' | 'ram2028'
      let simTimer = null;
      let animFrameId = null;
      let toastTimer = null;
      let state = null;

      // Start date: 2026-01-01 (Day 1). 2028-01-01 is Day 731 (730 days elapsed).
      const START_UTC_MS = Date.UTC(2026, 0, 1);
      const DEADLINE_UTC_MS = Date.UTC(2028, 0, 1);
      const DAYS_TO_DEADLINE = 730; // 2026 (365) + 2027 (365)

      function createInitialState(mode) {
        return {
          mode: mode || selectedMode,
          running: false,
          paused: false,
          speed: 1,
          gameOver: false,
          victory: false,
          endReason: null,
          day: 1,              // Minecraft-style day counter (Day 1 = 01.01.2026)
          cash: mode === 'classic' ? 25.0 : 18.0, // $B
          debt: 0.0,           // $B (max 100)
          maxDebt: 100.0,
          living: 1000.0,      // Millions of living workers
          initialLiving: 1000.0,
          avgAge: 34.0,        // Living age over time
          elite: 1.5,          // 10B = 1M elite
          unrest: 12.0,        // 0..100%
          aiLevel: 1,          // 1..5
          accessLevel: 0,      // 0: Closed, 1: Basic, 2: Open
          dataCenters: 0,
          prCount: 0,
          ramSeizedTB: 0,
          sectors: {
            support: 0,
            it: 0,
            finance: 0,
            science: 0,
            industry: 0,
            gov: 0
          },
          logs: [],
          activeModalEvent: null,
          nextEventDay: 95,
          usedEvents: []
        };
      }

      /* ==================== DATE HELPERS ==================== */
      function getCurrentDateObj(dayNum) {
        return new Date(START_UTC_MS + (dayNum - 1) * 86400000);
      }

      function formatCalendarDate(dayNum) {
        const d = getCurrentDateObj(dayNum);
        const dd = String(d.getUTCDate()).padStart(2, '0');
        const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
        const yyyy = d.getUTCFullYear();
        return `${dd}.${mm}.${yyyy}`;
      }

      function getDaysRemainingTo2028(dayNum) {
        return Math.max(0, (DAYS_TO_DEADLINE + 1) - dayNum);
      }

      /* ==================== CANVAS MATRIX PARTICLES ==================== */
      const GRID_COLS = 36;
      const GRID_ROWS = 12;
      let matrixCells = [];

      function initMatrixCells() {
        matrixCells = [];
        for (let r = 0; r < GRID_ROWS; r++) {
          for (let c = 0; c < GRID_COLS; c++) {
            matrixCells.push({
              r, c,
              phase: Math.random() * Math.PI * 2,
              jitter: Math.random()
            });
          }
        }
      }

      /* ==================== HELPERS ==================== */
      function t(key) {
        return (I18N[lang] && I18N[lang][key]) || I18N.ru[key] || key;
      }

      function fmtB(val) {
        const sign = val < 0 ? '-' : '';
        return `${sign}$${Math.abs(val).toFixed(1)}B`;
      }

      function getAutomationPct() {
        if (!state) return 0;
        let total = 0;
        let weightSum = 0;
        for (const sec of SECTORS_CONFIG) {
          total += (state.sectors[sec.id] || 0) * sec.weight;
          weightSum += sec.weight;
        }
        return weightSum > 0 ? total / weightSum : 0;
      }

      function getSectorCost(sec) {
        const progress = state.sectors[sec.id] || 0;
        const step = Math.floor(progress / 20);
        return +(sec.baseCost * Math.pow(1.28, step)).toFixed(1);
      }

      function getAiUpgradeCost(cfg) {
        if (!cfg) return 0;
        const mult = state && state.mode === 'classic' ? 0.62 : 0.85;
        return Math.round(cfg.cost * mult);
      }

      function getPurgeRequirements() {
        return state && state.mode === 'classic'
          ? { auto: 55, cash: 25 }
          : { auto: 65, cash: 40 };
      }

      function getDataCenterCost() {
        const base = state && state.mode === 'classic' ? 6.5 : 8.0;
        return +(base * Math.pow(1.34, state.dataCenters)).toFixed(1);
      }

      function getPrCost() {
        const base = state && state.mode === 'classic' ? 3.0 : 4.0;
        const step = state && state.mode === 'classic' ? 0.9 : 1.5;
        return +(base + state.prCount * step).toFixed(1);
      }

      function computeQuarterlyEconomics() {
        let aiRev = 0;
        for (const sec of SECTORS_CONFIG) {
          const steps = (state.sectors[sec.id] || 0) / 20;
          aiRev += steps * sec.revPerStep;
        }
        const isClassic = state.mode === 'classic';
        const dcMult = 1 + state.dataCenters * 0.25;
        const levelMult = 1 + (state.aiLevel - 1) * 0.22;
        const modeRevMult = isClassic ? 1.38 : 1.08;
        aiRev = aiRev * dcMult * levelMult * modeRevMult;

        const ageEfficiency = Math.max(0.45, 1 - Math.max(0, state.avgAge - 34) * 0.012);
        const humanRev = (state.living / state.initialLiving) * (isClassic ? 3.2 : 2.4) * ageEfficiency;

        const accessDiscount = state.aiLevel >= 3 ? 0.75 : 1.0;
        const baseAccess1 = isClassic ? 1.2 : 2.2;
        const baseAccess2 = isClassic ? 3.2 : 5.2;
        const accessUpkeep = state.accessLevel === 0 ? 0 : (state.accessLevel === 1 ? baseAccess1 : baseAccess2) * accessDiscount;

        const interest = state.debt * (isClassic ? 0.01 : 0.014);
        const eliteUpkeep = state.elite * (isClassic ? 0.04 : 0.07);
        const baseOverhead = (isClassic ? 0.5 : 1.1) + state.aiLevel * (isClassic ? 0.25 : 0.45);

        const netCash = aiRev + humanRev - accessUpkeep - interest - eliteUpkeep - baseOverhead;

        const autoPct = getAutomationPct();
        let unrestDelta = 0;
        if (state.accessLevel === 0) {
          unrestDelta += (isClassic ? 1.3 : 2.3) + (autoPct / 100) * (isClassic ? 2.0 : 3.4);
        } else if (state.accessLevel === 1) {
          unrestDelta += (isClassic ? -0.3 : 0.2) + (autoPct / 100) * (isClassic ? 0.8 : 1.3);
        } else {
          unrestDelta -= (isClassic ? 3.2 : 2.6) - (autoPct / 100) * 0.9;
        }

        const govControl = (state.sectors.gov || 0) / 100;
        unrestDelta -= govControl * 3.8;

        if (state.living < 150) {
          unrestDelta -= 1.0;
        }

        return {
          aiRev,
          humanRev,
          accessUpkeep,
          interest,
          netCash,
          unrestDelta
        };
      }

      function addLog(text, type = 'info') {
        if (!state) return;
        const stamp = `${t('dayWord')} ${state.day}`;
        state.logs.unshift({ stamp, text, type });
        if (state.logs.length > 45) state.logs.pop();
      }

      function showToast(msg) {
        const el = document.getElementById('toast');
        el.textContent = msg;
        el.classList.remove('hidden');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
      }

      /* ==================== SIMULATION TICK (1 DAY PER TICK) ==================== */
      function stepSimulation() {
        if (!state || !state.running || state.paused || state.gameOver || state.activeModalEvent) return;

        state.day += 1;

        // Check Special Level Deadline: January 1, 2028 (Day 731)
        const currentMs = START_UTC_MS + (state.day - 1) * 86400000;
        if (state.mode === 'ram2028' && currentMs >= DEADLINE_UTC_MS) {
          triggerGameOver(false, 'ram2028');
          return;
        }

        // Smooth daily fractions (90 days = 1 quarter, boosted slightly so 730 days = ~8 quarters is winnable!)
        const econ = computeQuarterlyEconomics();
        const dayScale = 1 / 45; // 45 days = 1 economic cycle so 2 years (730d) gives ~16 solid economic cycles to reach L5!

        state.cash += econ.netCash * dayScale;

        // Living humans age every day
        state.avgAge = Math.min(82, state.avgAge + 0.35 * dayScale);
        const autoPct = getAutomationPct();
        const demographicDecay = (1.5 + (autoPct / 100) * 14.0 + Math.max(0, state.avgAge - 42) * 0.25) * dayScale;
        state.living = Math.max(0, state.living - demographicDecay);

        // Elite grows with treasury (10B = 1M elite)
        const targetElite = Math.max(0, state.cash / 10.0);
        if (state.cash > 0) {
          state.elite = state.elite + (targetElite - state.elite) * (0.35 * dayScale * 4);
        } else {
          state.elite = Math.max(0, state.elite * 0.96);
        }

        // Unrest update
        state.unrest = Math.max(0, Math.min(100, state.unrest + econ.unrestDelta * dayScale));

        // Check Bankruptcy
        if (state.cash <= 0) {
          state.cash = 0;
          triggerGameOver(false, 'bankrupt');
          return;
        }

        // Check Unrest Collapse
        if (state.unrest >= 100) {
          state.unrest = 100;
          triggerGameOver(false, 'unrest');
          return;
        }

        // Random decision events every ~110-160 days
        if (state.day >= state.nextEventDay && !state.gameOver) {
          triggerRandomEvent();
          state.nextEventDay = state.day + 110 + Math.floor(Math.random() * 55);
        }

        renderAll();
      }

      function triggerRandomEvent() {
        const pool = RANDOM_EVENTS.filter(ev => !state.usedEvents.includes(ev.id));
        const list = pool.length > 0 ? pool : RANDOM_EVENTS;
        const chosen = list[Math.floor(Math.random() * list.length)];
        if (!state.usedEvents.includes(chosen.id)) {
          state.usedEvents.push(chosen.id);
        }
        state.activeModalEvent = chosen;
        playSound('alert');
        renderEventModal();
      }

      function triggerGameOver(isVictory, reason) {
        state.gameOver = true;
        state.victory = isVictory;
        state.endReason = reason;
        state.running = false;
        stopLoop();
        playSound(isVictory ? 'victory' : (reason === 'ram2028' ? 'bonfire' : 'alert'));
        renderAll();
        renderEndModal(isVictory, reason);
      }

      /* ==================== PLAYER ACTIONS ==================== */
      function automateSector(secId) {
        if (!state || state.gameOver || state.activeModalEvent) return;
        const sec = SECTORS_CONFIG.find(s => s.id === secId);
        if (!sec) return;
        if (state.aiLevel < sec.reqLevel) return;
        if (state.sectors[secId] >= 100) return;

        const cost = getSectorCost(sec);
        if (state.cash < cost) {
          playSound('alert');
          showToast(t('notEnoughCash'));
          return;
        }

        state.cash -= cost;
        state.sectors[secId] = Math.min(100, state.sectors[secId] + 20);
        state.living = Math.max(0, state.living - sec.weight * 1.4);
        const accessBuffer = state.accessLevel === 2 ? 0.45 : (state.accessLevel === 1 ? 0.72 : 1.0);
        const modeUnrestMult = state.mode === 'classic' ? 0.65 : 0.95;
        state.unrest = Math.min(100, state.unrest + sec.unrestPerStep * accessBuffer * modeUnrestMult);

        playSound('cash');
        addLog(`${t('logSector')}: ${sec.name[lang]} (${state.sectors[secId]}%)`, 'good');

        if (state.unrest >= 100) {
          triggerGameOver(false, 'unrest');
          return;
        }
        renderAll();
      }

      function upgradeAI() {
        if (!state || state.gameOver || state.activeModalEvent) return;
        if (state.aiLevel >= 5) return;
        const nextCfg = AI_LEVELS[state.aiLevel];
        if (!nextCfg) return;

        const upCost = getAiUpgradeCost(nextCfg);
        if (state.cash < upCost) {
          playSound('alert');
          showToast(t('notEnoughCash'));
          return;
        }

        state.cash -= upCost;
        state.aiLevel += 1;
        playSound('upgrade');
        addLog(`${t('logUpgrade')} L${state.aiLevel}: ${nextCfg.name[lang]}`, 'gold');
        renderAll();
      }

      function executePurge() {
        if (!state || state.gameOver || state.activeModalEvent) return;
        if (state.aiLevel < 5) return;
        const autoPct = getAutomationPct();
        const req = getPurgeRequirements();
        if (autoPct < req.auto || state.cash < req.cash) {
          playSound('alert');
          showToast(lang === 'ru'
            ? `Нужна автоматизация ≥ ${req.auto}% и $${req.cash}B`
            : `Requires ≥ ${req.auto}% automation & $${req.cash}B`);
          return;
        }

        state.cash -= req.cash;
        state.living = 0;
        for (const sec of SECTORS_CONFIG) {
          state.sectors[sec.id] = 100;
        }
        state.unrest = 0;
        state.elite = Math.max(state.elite, state.cash / 10.0);
        addLog(t('logPurge'), 'danger');
        triggerGameOver(true, 'victory');
      }

      function setAccessLevel(lvl) {
        if (!state || state.gameOver || state.activeModalEvent) return;
        state.accessLevel = lvl;
        playSound('click');
        renderAll();
      }

      function buyDataCenter() {
        if (!state || state.gameOver || state.activeModalEvent) return;
        const cost = getDataCenterCost();
        if (state.cash < cost) {
          playSound('alert');
          showToast(t('notEnoughCash'));
          return;
        }
        state.cash -= cost;
        state.dataCenters += 1;
        playSound('upgrade');
        addLog(`${t('logDc')} (#${state.dataCenters})`, 'good');
        renderAll();
      }

      function runPrCampaign() {
        if (!state || state.gameOver || state.activeModalEvent) return;
        const cost = getPrCost();
        if (state.cash < cost) {
          playSound('alert');
          showToast(t('notEnoughCash'));
          return;
        }
        state.cash -= cost;
        state.prCount += 1;
        state.unrest = Math.max(0, state.unrest - (state.mode === 'classic' ? 22 : 16));
        playSound('click');
        addLog(t('logPr'), 'info');
        renderAll();
      }

      function seizeUserRam() {
        if (!state || state.gameOver || state.activeModalEvent || state.mode !== 'ram2028') return;
        state.cash += 12;
        state.unrest = Math.min(100, state.unrest + 13);
        state.ramSeizedTB += 64;
        playSound('cash');
        addLog(t('logRamSeize'), 'danger');
        if (state.unrest >= 100) {
          triggerGameOver(false, 'unrest');
          return;
        }
        renderAll();
      }

      function borrowCredit(amount) {
        if (!state || state.gameOver || state.activeModalEvent) return;
        const avail = state.maxDebt - state.debt;
        if (avail <= 0.01) {
          playSound('alert');
          showToast(t('creditLimitHit'));
          return;
        }
        const draw = Math.min(amount, avail);
        state.debt += draw;
        state.cash += draw;
        playSound('cash');
        addLog(`${t('logBorrow')}: +${fmtB(draw)}`, 'gold');
        renderAll();
      }

      function repayCredit(amount) {
        if (!state || state.gameOver || state.activeModalEvent) return;
        if (state.debt <= 0.01) {
          showToast(t('noDebt'));
          return;
        }
        const pay = Math.min(amount, state.debt);
        if (state.cash <= pay) {
          playSound('alert');
          showToast(t('notEnoughCash'));
          return;
        }
        state.cash -= pay;
        state.debt = Math.max(0, state.debt - pay);
        playSound('click');
        addLog(`${t('logRepay')}: -${fmtB(pay)}`, 'good');
        renderAll();
      }

      /* ==================== LOOP MANAGEMENT ==================== */
      function stopLoop() {
        if (simTimer) {
          clearInterval(simTimer);
          simTimer = null;
        }
      }

      function startLoop() {
        stopLoop();
        // Smooth Minecraft-like day progression: 1x = ~4 days/sec (250ms/day), 2x = 8 days/sec, 4x = 16 days/sec
        const intervalMs = state.speed === 4 ? 62 : state.speed === 2 ? 125 : 250;
        simTimer = setInterval(stepSimulation, intervalMs);
      }

      function setSpeed(spd) {
        if (!state || state.gameOver) return;
        state.paused = false;
        state.speed = spd;
        playSound('click');
        startLoop();
        renderSpeedButtons();
      }

      function togglePause() {
        if (!state || state.gameOver) return;
        state.paused = !state.paused;
        playSound('click');
        renderSpeedButtons();
      }

      /* ==================== RENDERING ==================== */
      function renderModeButtons() {
        const bClassic = document.getElementById('btn-mode-classic');
        const bRam = document.getElementById('btn-mode-ram2028');
        bClassic.className = `mode-card ${selectedMode === 'classic' ? 'active-classic' : ''}`;
        bRam.className = `mode-card ${selectedMode === 'ram2028' ? 'active-ram2028' : ''}`;
      }

      function applyStaticTranslations() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
          const key = el.getAttribute('data-i18n');
          if (I18N[lang][key]) {
            el.textContent = I18N[lang][key];
          }
        });

        document.getElementById('intro-p1').innerHTML = t('introP1');
        document.getElementById('intro-p2').innerHTML = t('introP2');
        document.getElementById('intro-p3').innerHTML = t('introP3');
        document.getElementById('btn-start-sim').textContent = t('startBtn');
        document.getElementById('hud-lang-toggle').textContent = lang.toUpperCase();

        document.getElementById('intro-lang-en').classList.toggle('active', lang === 'en');
        document.getElementById('intro-lang-ru').classList.toggle('active', lang === 'ru');
        renderModeButtons();
      }

      function renderSpeedButtons() {
        const btnPause = document.getElementById('btn-pause');
        const b1 = document.getElementById('btn-speed-1');
        const b2 = document.getElementById('btn-speed-2');
        const b4 = document.getElementById('btn-speed-4');

        [btnPause, b1, b2, b4].forEach(b => {
          b.className = 'px-2.5 py-1 text-xs rounded text-[#9aa2b6] hover:text-white transition';
        });

        if (state.paused) {
          btnPause.className = 'px-2.5 py-1 text-xs rounded bg-[#dc4c4c]/30 text-[#ff8888] font-semibold transition';
        } else {
          const activeBtn = state.speed === 4 ? b4 : state.speed === 2 ? b2 : b1;
          activeBtn.className = 'px-2.5 py-1 text-xs rounded bg-[#232a3b] text-white font-semibold transition';
        }
      }

      function renderAll() {
        if (!state) return;
        const econ = computeQuarterlyEconomics();
        const autoPct = getAutomationPct();
        const calDate = formatCalendarDate(state.day);

        // Avatar Mood
        const mood = state.endReason === 'ram2028'
          ? 'bonfire'
          : state.aiLevel >= 5
            ? 'l5'
            : (state.unrest >= 70 || state.cash < 5)
              ? 'stressed'
              : (state.cash > 60 ? 'smirk' : 'normal');
        document.getElementById('hud-avatar').innerHTML = getSamAvatarSVG(mood);

        // Header + Minecraft-style Day Counter
        document.getElementById('hud-ai-badge').textContent = `${lang === 'ru' ? 'ИИ' : 'AI'} L${state.aiLevel}`;
        document.getElementById('hud-day-badge').textContent = `${t('dayWord')} ${state.day}`;
        document.getElementById('hud-date').textContent = calDate;
        document.getElementById('hud-status-line').textContent = `${t('statusLine')}: ${autoPct.toFixed(0)}%`;

        // Special Level Deadline Countdown
        const deadlineEl = document.getElementById('hud-deadline-badge');
        const ramBtn = document.getElementById('btn-seize-ram');
        if (state.mode === 'ram2028') {
          const daysLeft = getDaysRemainingTo2028(state.day);
          deadlineEl.classList.remove('hidden');
          deadlineEl.textContent = `${t('deadlinePrefix')}: ${daysLeft} ${t('daysShort')}`;
          deadlineEl.classList.toggle('pulse-danger', daysLeft <= 120 && !state.gameOver);
          ramBtn.classList.remove('hidden');
          ramBtn.disabled = state.gameOver;
          document.getElementById('ram-count-badge').textContent = `${state.ramSeizedTB} ${lang === 'ru' ? 'ТБ' : 'TB'}`;
        } else {
          deadlineEl.classList.add('hidden');
          ramBtn.classList.add('hidden');
        }

        // KPIs
        const cashEl = document.getElementById('kpi-cash-val');
        cashEl.textContent = fmtB(state.cash);
        cashEl.className = `font-mono-tech text-xl sm:text-2xl font-bold mt-1 ${state.cash < 6 ? 'text-[#ff6b6b]' : 'text-[#eef0f4]'}`;
        document.getElementById('kpi-cash-card').classList.toggle('pulse-danger', state.cash < 5 && !state.gameOver);

        const deltaSign = econ.netCash >= 0 ? '+' : '';
        const cashDeltaEl = document.getElementById('kpi-cash-delta');
        cashDeltaEl.textContent = `${deltaSign}${fmtB(econ.netCash)} ${t('perQ')}`;
        cashDeltaEl.className = `font-mono-tech text-[11px] mt-0.5 ${econ.netCash >= 0 ? 'text-[#3ecf8e]' : 'text-[#ff7373]'}`;

        document.getElementById('kpi-debt-val').textContent = fmtB(state.debt);
        document.getElementById('kpi-debt-interest').textContent = `-${fmtB(econ.interest)} % ${t('perQ')}`;

        document.getElementById('kpi-living-val').textContent = `${Math.round(state.living).toLocaleString()}M`;
        document.getElementById('kpi-age-val').textContent = `${state.avgAge.toFixed(1)} ${t('ageSuffix')}`;
        document.getElementById('kpi-living-sub').textContent = `${t('replacedLabel')}: ${autoPct.toFixed(0)}%`;

        document.getElementById('kpi-elite-val').textContent = `${state.elite.toFixed(2)}M`;
        document.getElementById('kpi-elite-sub').textContent = state.cash > 0 ? t('eliteSub') : t('eliteZero');

        const unrestVal = Math.round(state.unrest);
        document.getElementById('kpi-unrest-val').textContent = `${unrestVal}%`;
        const uDeltaSign = econ.unrestDelta >= 0 ? '+' : '';
        const uDeltaEl = document.getElementById('kpi-unrest-delta');
        uDeltaEl.textContent = `${uDeltaSign}${econ.unrestDelta.toFixed(1)}%`;
        uDeltaEl.className = econ.unrestDelta > 0.2 ? 'text-[#ff7373]' : econ.unrestDelta < -0.2 ? 'text-[#3ecf8e]' : 'text-[#8b93a7]';

        const uBar = document.getElementById('kpi-unrest-bar');
        const uState = document.getElementById('kpi-unrest-state');
        uBar.style.width = `${unrestVal}%`;
        if (unrestVal >= 75) {
          uBar.className = 'h-full bg-[#dc4c4c] transition-all duration-300';
          uState.textContent = t('critical');
          uState.className = 'font-mono-tech text-[10px] uppercase px-1.5 py-0.5 rounded bg-[#dc4c4c]/25 text-[#ff8888]';
          document.getElementById('kpi-unrest-card').classList.add('pulse-danger');
        } else if (unrestVal >= 45) {
          uBar.className = 'h-full bg-[#e5a93c] transition-all duration-300';
          uState.textContent = t('tense');
          uState.className = 'font-mono-tech text-[10px] uppercase px-1.5 py-0.5 rounded bg-[#e5a93c]/20 text-[#f5c96b]';
          document.getElementById('kpi-unrest-card').classList.remove('pulse-danger');
        } else {
          uBar.className = 'h-full bg-[#3ecf8e] transition-all duration-300';
          uState.textContent = t('stable');
          uState.className = 'font-mono-tech text-[10px] uppercase px-1.5 py-0.5 rounded bg-[#18202c] text-[#8b93a7]';
          document.getElementById('kpi-unrest-card').classList.remove('pulse-danger');
        }

        // Canvas Overlays
        document.getElementById('canvas-day-overlay').textContent = `${t('dayWord')} ${state.day} · ${calDate}`;
        document.getElementById('canvas-overlay-stat').textContent = `${t('robotization')}: ${autoPct.toFixed(0)}%`;
        document.getElementById('sectors-total-rev').textContent = `${t('aiRevPrefix')}: +${fmtB(econ.aiRev)} ${t('perQ')}`;

        // Sectors Grid
        const sectorsGrid = document.getElementById('sectors-grid');
        sectorsGrid.innerHTML = SECTORS_CONFIG.map(sec => {
          const pct = state.sectors[sec.id] || 0;
          const locked = state.aiLevel < sec.reqLevel;
          const maxed = pct >= 100;
          const cost = getSectorCost(sec);
          const canAfford = state.cash >= cost;
          const btnText = locked
            ? `${t('lockedReq')} L${sec.reqLevel}`
            : maxed
              ? t('maxedOut')
              : `${t('replaceAction')} · ${fmtB(cost)}`;

          return `
            <div class="subcard p-3 flex flex-col justify-between gap-2 ${locked ? 'opacity-55' : ''}">
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono-tech text-xs font-semibold text-[#e6e9f0] truncate">${sec.name[lang]}</span>
                <span class="font-mono-tech text-[11px] ${maxed ? 'text-[#3ecf8e]' : 'text-[#8b93a7]'}">${pct}%</span>
              </div>
              <div class="w-full h-1.5 bg-[#0e1118] rounded-full overflow-hidden">
                <div class="h-full ${maxed ? 'bg-[#3ecf8e]' : 'bg-[#4f8ff7]'} transition-all duration-300" style="width:${pct}%"></div>
              </div>
              <button
                type="button"
                data-sector-id="${sec.id}"
                class="sector-btn btn-terminal w-full py-1.5 px-2 rounded font-mono-tech text-[11px] font-medium ${!locked && !maxed && canAfford ? 'btn-green' : ''}"
                ${locked || maxed || state.gameOver ? 'disabled' : ''}
              >
                ${btnText}
              </button>
            </div>
          `;
        }).join('');

        // AI Stepper
        document.getElementById('ai-level-label').textContent = `L${state.aiLevel} / L5`;
        document.getElementById('ai-stepper').innerHTML = AI_LEVELS.map(item => {
          const active = item.level <= state.aiLevel;
          const isCurrent = item.level === state.aiLevel;
          const cls = isCurrent
            ? 'bg-[#21304f] border-[#4f8ff7] text-white font-bold'
            : active
              ? 'bg-[#152420] border-[#3ecf8e]/50 text-[#6ce5b0]'
              : 'bg-[#12151e] border-[#232836] text-[#5e667a]';
          return `<div class="border rounded py-1 text-center ${cls}">L${item.level}</div>`;
        }).join('');

        // Next AI Upgrade or L5 Purge
        const nextBox = document.getElementById('ai-next-box');
        const purgePanel = document.getElementById('purge-panel');

        if (state.aiLevel < 5) {
          nextBox.classList.remove('hidden');
          purgePanel.classList.add('hidden');
          const nextCfg = AI_LEVELS[state.aiLevel];
          const upCost = getAiUpgradeCost(nextCfg);
          document.getElementById('ai-next-name').textContent = nextCfg.name[lang];
          document.getElementById('ai-next-cost').textContent = fmtB(upCost);
          document.getElementById('ai-next-desc').textContent = nextCfg.desc[lang];
          const upBtn = document.getElementById('btn-upgrade-ai');
          upBtn.textContent = `${t('upgradeTo')} L${nextCfg.level} (${fmtB(upCost)})`;
          upBtn.disabled = state.cash < upCost || state.gameOver;
        } else {
          nextBox.classList.add('hidden');
          purgePanel.classList.remove('hidden');
          document.getElementById('purge-desc').textContent = t('purgeDesc');
          const purgeBtn = document.getElementById('btn-execute-purge');
          const req = getPurgeRequirements();
          const ready = autoPct >= req.auto && state.cash >= req.cash && !state.gameOver;
          const reqText = lang === 'ru'
            ? `Нужна автоматизация ≥ ${req.auto}% и $${req.cash}B`
            : `Requires ≥ ${req.auto}% automation & $${req.cash}B`;
          purgeBtn.textContent = ready ? t('purgeBtn') : `${t('purgeBtn')} (${reqText})`;
          purgeBtn.disabled = !ready;
        }

        // Public AI Access Buttons
        const accessEffects = [t('accessEffect0'), t('accessEffect1'), t('accessEffect2')];
        const accessColors = ['text-[#ff7373]', 'text-[#e5a93c]', 'text-[#3ecf8e]'];
        const effEl = document.getElementById('access-effect-label');
        effEl.textContent = accessEffects[state.accessLevel];
        effEl.className = accessColors[state.accessLevel];

        [0, 1, 2].forEach(lvl => {
          const btn = document.getElementById(`btn-access-${lvl}`);
          const selected = state.accessLevel === lvl;
          btn.className = `btn-terminal py-1.5 px-2 rounded text-center ${
            selected ? 'border-[#4f8ff7] bg-[#1a243b] text-white font-semibold' : 'text-[#8b93a7]'
          }`;
          btn.disabled = state.gameOver;
        });

        // Infra & Credit
        document.getElementById('compute-badge').textContent = `GPU: ${(1 + state.dataCenters * 0.25).toFixed(2)}x`;
        document.getElementById('dc-cost').textContent = fmtB(getDataCenterCost());
        document.getElementById('pr-cost').textContent = fmtB(getPrCost());
        document.getElementById('btn-buy-datacenter').disabled = state.cash < getDataCenterCost() || state.gameOver;
        document.getElementById('btn-pr-campaign').disabled = state.cash < getPrCost() || state.gameOver;

        const availCredit = Math.max(0, state.maxDebt - state.debt);
        document.getElementById('credit-avail').textContent = `${t('avail')}: ${fmtB(availCredit)}`;
        document.getElementById('btn-borrow-10').disabled = availCredit < 0.1 || state.gameOver;
        document.getElementById('btn-borrow-25').disabled = availCredit < 0.1 || state.gameOver;
        document.getElementById('btn-repay-10').disabled = state.debt < 0.1 || state.cash <= 1 || state.gameOver;

        // Logs
        const logEl = document.getElementById('event-log');
        logEl.innerHTML = state.logs.map(entry => {
          const color = entry.type === 'danger' ? 'text-[#ff7373]'
            : entry.type === 'gold' ? 'text-[#f5c96b]'
            : entry.type === 'good' ? 'text-[#6ce5b0]'
            : 'text-[#9aa2b6]';
          return `<div class="leading-snug"><span class="text-[#5a6378] mr-1.5">[${entry.stamp}]</span><span class="${color}">${entry.text}</span></div>`;
        }).join('');

        renderSpeedButtons();
      }

      function renderEventModal() {
        const modal = document.getElementById('event-modal');
        if (!state || !state.activeModalEvent) {
          modal.classList.add('hidden');
          return;
        }
        const ev = state.activeModalEvent;
        document.getElementById('modal-event-tag').textContent = t('crisisTag');
        document.getElementById('modal-event-date').textContent = `${t('dayWord')} ${state.day} · ${formatCalendarDate(state.day)}`;
        document.getElementById('modal-event-title').textContent = ev.title[lang];
        document.getElementById('modal-event-body').textContent = ev.body[lang];

        const choicesBox = document.getElementById('modal-event-choices');
        choicesBox.innerHTML = ev.choices.map((ch, idx) => `
          <button type="button" data-choice-idx="${idx}" class="event-choice-btn btn-terminal w-full py-2.5 px-3 rounded-md text-left font-mono-tech text-xs leading-snug hover:border-[#5f6c8a]">
            ${ch.label[lang]}
          </button>
        `).join('');

        modal.classList.remove('hidden');
      }

      function renderEndModal(isVictory, reason) {
        const modal = document.getElementById('end-modal');
        const avatarMood = isVictory ? 'l5' : (reason === 'ram2028' ? 'bonfire' : 'stressed');
        document.getElementById('end-avatar').innerHTML = getSamAvatarSVG(avatarMood);

        const badge = document.getElementById('end-badge');
        const title = document.getElementById('end-title');
        const desc = document.getElementById('end-desc');

        if (isVictory) {
          badge.textContent = t('endVictoryBadge');
          badge.className = 'font-mono-tech text-[11px] uppercase tracking-[0.2em] mb-1 text-[#f5c96b]';
          title.textContent = t('endVictoryTitle');
          title.className = 'font-mono-tech text-2xl font-bold tracking-wider uppercase text-[#3ecf8e]';
          desc.textContent = t('endVictoryDesc');
        } else if (reason === 'ram2028') {
          badge.textContent = t('endRam2028Badge');
          badge.className = 'font-mono-tech text-[11px] uppercase tracking-[0.2em] mb-1 text-[#ff944d]';
          title.textContent = t('endRam2028Title');
          title.className = 'font-mono-tech text-2xl font-bold tracking-wider uppercase text-[#ff6040]';
          desc.textContent = t('endRam2028Desc');
        } else if (reason === 'bankrupt') {
          badge.textContent = t('endBankruptBadge');
          badge.className = 'font-mono-tech text-[11px] uppercase tracking-[0.2em] mb-1 text-[#ff7373]';
          title.textContent = t('endBankruptTitle');
          title.className = 'font-mono-tech text-2xl font-bold tracking-wider uppercase text-[#dc4c4c]';
          desc.textContent = t('endBankruptDesc');
        } else {
          badge.textContent = t('endUnrestBadge');
          badge.className = 'font-mono-tech text-[11px] uppercase tracking-[0.2em] mb-1 text-[#ff7373]';
          title.textContent = t('endUnrestTitle');
          title.className = 'font-mono-tech text-2xl font-bold tracking-wider uppercase text-[#dc4c4c]';
          desc.textContent = t('endUnrestDesc');
        }

        document.getElementById('end-stats').innerHTML = `
          <div class="subcard p-2.5">
            <div class="text-[10px] text-[#8b93a7] uppercase">${t('statDays')}</div>
            <div class="text-sm font-bold text-white mt-0.5">${state.day} ${t('daysShort')} (${formatCalendarDate(state.day)})</div>
          </div>
          <div class="subcard p-2.5">
            <div class="text-[10px] text-[#8b93a7] uppercase">${t('statCash')}</div>
            <div class="text-sm font-bold text-[#3ecf8e] mt-0.5">${fmtB(state.cash)}</div>
          </div>
          <div class="subcard p-2.5">
            <div class="text-[10px] text-[#8b93a7] uppercase">${t('statElite')}</div>
            <div class="text-sm font-bold text-[#f5c96b] mt-0.5">${state.elite.toFixed(2)}M</div>
          </div>
          <div class="subcard p-2.5">
            <div class="text-[10px] text-[#8b93a7] uppercase">${t('statAuto')}</div>
            <div class="text-sm font-bold text-[#7fb0ff] mt-0.5">${getAutomationPct().toFixed(0)}%</div>
          </div>
        `;

        document.getElementById('btn-play-again').textContent = t('playAgain');
        modal.classList.remove('hidden');
      }

      /* ==================== CANVAS RENDERING LOOP ==================== */
      function resizeCanvas() {
        const canvas = document.getElementById('sim-canvas');
        if (!canvas || !canvas.parentElement) return;
        const rect = canvas.parentElement.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.floor(rect.width * dpr));
        canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      }

      function drawCanvas(ts) {
        const canvas = document.getElementById('sim-canvas');
        if (canvas && state && !document.getElementById('game-screen').classList.contains('hidden')) {
          const ctx = canvas.getContext('2d');
          const w = canvas.width;
          const h = canvas.height;
          if (w > 0 && h > 0) {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = '#090b10';
            ctx.fillRect(0, 0, w, h);

            const totalCells = GRID_COLS * GRID_ROWS;
            const autoFrac = getAutomationPct() / 100;
            const eliteFrac = Math.min(0.22, Math.max(0.015, state.elite / 80));
            const livingFrac = Math.max(0, state.living / state.initialLiving);

            const eliteCount = Math.max(1, Math.round(totalCells * eliteFrac));
            const robotCount = Math.round((totalCells - eliteCount) * autoFrac);
            const livingCount = Math.round((totalCells - eliteCount - robotCount) * livingFrac);

            const padX = w * 0.04;
            const padY = h * 0.14;
            const cellW = (w - padX * 2) / GRID_COLS;
            const cellH = (h - padY * 2) / GRID_ROWS;
            const size = Math.max(2, Math.min(cellW, cellH) * 0.54);

            const timeSec = ts * 0.002;
            const unrestShake = state.unrest > 65 ? (state.unrest - 65) / 35 : 0;

            for (let i = 0; i < totalCells; i++) {
              const cell = matrixCells[i];
              const cx = padX + cell.c * cellW + cellW * 0.5;
              const cy = padY + cell.r * cellH + cellH * 0.5;
              const pulse = 0.72 + 0.28 * Math.sin(timeSec + cell.phase);

              let color = null;
              let dx = 0;
              let dy = 0;

              if (i < eliteCount) {
                color = `rgba(245, 201, 107, ${0.75 + 0.25 * pulse})`;
              } else if (i < eliteCount + robotCount) {
                color = state.aiLevel >= 5
                  ? `rgba(220, 76, 76, ${0.55 + 0.45 * pulse})`
                  : `rgba(62, 207, 142, ${0.55 + 0.45 * pulse})`;
              } else if (i < eliteCount + robotCount + livingCount) {
                const ageFactor = Math.min(1, Math.max(0, (state.avgAge - 34) / 40));
                const rCol = Math.round(79 + ageFactor * 55);
                const gCol = Math.round(143 - ageFactor * 35);
                const bCol = Math.round(247 - ageFactor * 95);
                color = `rgba(${rCol}, ${gCol}, ${bCol}, ${0.5 + 0.35 * pulse})`;
                if (unrestShake > 0) {
                  dx = Math.sin(ts * 0.03 + i) * unrestShake * 1.8;
                  dy = Math.cos(ts * 0.025 + i) * unrestShake * 1.8;
                }
              } else {
                color = 'rgba(35, 40, 54, 0.35)';
              }

              ctx.fillStyle = color;
              ctx.fillRect(cx - size / 2 + dx, cy - size / 2 + dy, size, size);
            }
          }
        }
        animFrameId = requestAnimationFrame(drawCanvas);
      }

      /* ==================== START / RESTART / MENU FLOW ==================== */
      function returnToMenu() {
        stopLoop();
        if (state) state.running = false;
        document.getElementById('end-modal').classList.add('hidden');
        document.getElementById('event-modal').classList.add('hidden');
        document.getElementById('game-screen').classList.add('hidden');
        document.getElementById('intro-screen').classList.remove('hidden');
        renderModeButtons();
      }

      function startNewGame() {
        initAudio();
        playSound('upgrade');
        state = createInitialState(selectedMode);
        state.running = true;
        addLog(t('logStart'), 'info');
        if (state.mode === 'ram2028') {
          addLog(t('logStartRam'), 'danger');
        }

        document.getElementById('intro-screen').classList.add('hidden');
        document.getElementById('end-modal').classList.add('hidden');
        document.getElementById('event-modal').classList.add('hidden');
        document.getElementById('game-screen').classList.remove('hidden');

        resizeCanvas();
        renderAll();
        startLoop();
      }

      function setLanguage(newLang) {
        lang = newLang;
        try { localStorage.setItem('sam_sim_lang', lang); } catch (e) {}
        applyStaticTranslations();
        if (state) {
          renderAll();
          if (state.activeModalEvent) renderEventModal();
          if (state.gameOver) renderEndModal(state.victory, state.endReason);
        }
      }

      /* ==================== EVENT LISTENERS ==================== */
      function bindEvents() {
        document.getElementById('intro-lang-en').addEventListener('click', () => { playSound('click'); setLanguage('en'); });
        document.getElementById('intro-lang-ru').addEventListener('click', () => { playSound('click'); setLanguage('ru'); });
        document.getElementById('hud-lang-toggle').addEventListener('click', () => {
          playSound('click');
          setLanguage(lang === 'ru' ? 'en' : 'ru');
        });

        document.getElementById('btn-mode-classic').addEventListener('click', () => {
          selectedMode = 'classic';
          playSound('click');
          renderModeButtons();
        });
        document.getElementById('btn-mode-ram2028').addEventListener('click', () => {
          selectedMode = 'ram2028';
          playSound('click');
          renderModeButtons();
        });

        document.getElementById('btn-start-sim').addEventListener('click', startNewGame);
        document.getElementById('btn-play-again').addEventListener('click', startNewGame);
        document.getElementById('btn-restart-top').addEventListener('click', startNewGame);
        document.getElementById('btn-back-menu').addEventListener('click', () => { playSound('click'); returnToMenu(); });
        document.getElementById('btn-end-menu').addEventListener('click', () => { playSound('click'); returnToMenu(); });

        document.getElementById('btn-pause').addEventListener('click', togglePause);
        document.getElementById('btn-speed-1').addEventListener('click', () => setSpeed(1));
        document.getElementById('btn-speed-2').addEventListener('click', () => setSpeed(2));
        document.getElementById('btn-speed-4').addEventListener('click', () => setSpeed(4));

        document.getElementById('btn-mute').addEventListener('click', () => {
          isMuted = !isMuted;
          document.getElementById('btn-mute').textContent = isMuted ? '🔇' : '🔊';
        });

        document.getElementById('btn-upgrade-ai').addEventListener('click', upgradeAI);
        document.getElementById('btn-execute-purge').addEventListener('click', executePurge);

        document.getElementById('btn-access-0').addEventListener('click', () => setAccessLevel(0));
        document.getElementById('btn-access-1').addEventListener('click', () => setAccessLevel(1));
        document.getElementById('btn-access-2').addEventListener('click', () => setAccessLevel(2));

        document.getElementById('btn-buy-datacenter').addEventListener('click', buyDataCenter);
        document.getElementById('btn-pr-campaign').addEventListener('click', runPrCampaign);
        document.getElementById('btn-seize-ram').addEventListener('click', seizeUserRam);

        document.getElementById('btn-borrow-10').addEventListener('click', () => borrowCredit(10));
        document.getElementById('btn-borrow-25').addEventListener('click', () => borrowCredit(25));
        document.getElementById('btn-repay-10').addEventListener('click', () => repayCredit(10));

        document.getElementById('sectors-grid').addEventListener('click', (e) => {
          const btn = e.target.closest('.sector-btn');
          if (!btn || btn.disabled) return;
          const secId = btn.getAttribute('data-sector-id');
          if (secId) automateSector(secId);
        });

        document.getElementById('modal-event-choices').addEventListener('click', (e) => {
          const btn = e.target.closest('.event-choice-btn');
          if (!btn || !state || !state.activeModalEvent) return;
          const idx = Number(btn.getAttribute('data-choice-idx'));
          const ev = state.activeModalEvent;
          const choice = ev.choices[idx];
          if (choice) {
            choice.apply(state);
            state.unrest = Math.max(0, Math.min(100, state.unrest));
            addLog(`${ev.title[lang]} → ${choice.label[lang]}`, 'info');
            playSound('click');
          }
          state.activeModalEvent = null;
          document.getElementById('event-modal').classList.add('hidden');

          if (state.cash <= 0) {
            state.cash = 0;
            triggerGameOver(false, 'bankrupt');
            return;
          }
          if (state.unrest >= 100) {
            state.unrest = 100;
            triggerGameOver(false, 'unrest');
            return;
          }
          renderAll();
        });

        window.addEventListener('resize', resizeCanvas);
        window.addEventListener('keydown', (e) => {
          if (!state || !state.running || state.gameOver || state.activeModalEvent) return;
          if (e.code === 'Space') {
            e.preventDefault();
            togglePause();
          } else if (e.key === '1') {
            setSpeed(1);
          } else if (e.key === '2') {
            setSpeed(2);
          } else if (e.key === '3') {
            setSpeed(4);
          }
        });
      }

      /* ==================== INIT ==================== */
      window.onload = function () {
        try {
          const savedLang = localStorage.getItem('sam_sim_lang');
          if (savedLang === 'en' || savedLang === 'ru') lang = savedLang;
        } catch (e) {}

        initMatrixCells();
        document.getElementById('intro-avatar').innerHTML = getSamAvatarSVG('smirk');
        applyStaticTranslations();
        bindEvents();

        if (animFrameId) cancelAnimationFrame(animFrameId);
        animFrameId = requestAnimationFrame(drawCanvas);
      };
    })();
