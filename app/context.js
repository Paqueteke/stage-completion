const training = {
  sources: {
    burton: 'https://www.burton.com/en-us/blogs/the-burton-blog/snowboarders-workout',
    maintenance: 'https://www.burton.com/en-us/blogs/the-burton-blog/rider-maintenance-workout',
    rei: 'https://www.rei.com/learn/expert-advice/how-to-train-for-snowboarding.html',
    sportmaster: 'https://www.sportmaster.ru/media/articles/kak-podgotovitsya-k-gornym-lyzham-i-snoubordu/'
  },
  exercises: {
    warmup: ['Лёгкая разминка', 'Начни со спокойной ходьбы на месте.', 'rei'],
    squat: ['Приседание', 'Опускайся в удобной амплитуде, направляя колени по линии носков.', 'burton'],
    bridge: ['Ягодичный мост', 'Лёжа на спине, поставь стопы на пол и плавно поднимай таз.', 'maintenance'],
    plank: ['Планка', 'Удерживай корпус ровно и дыши спокойно.', 'burton'],
    balance: ['Стойка на одной ноге', 'Меняй опорную ногу. Держи устойчивую опору рядом.', 'sportmaster'],
    hinge: ['Наклон на одной ноге', 'Плавно отводи свободную ногу назад. При необходимости держись за опору.', 'burton'],
    lunge: ['Выпад', 'Делай шаг в удобной амплитуде и чередуй стороны.', 'burton']
  },
  focuses: {
    balanced: {
      title: 'Выносливость и баланс',
      base: ['warmup', 'squat', 'balance'],
      regular: ['warmup', 'squat', 'lunge', 'hinge']
    },
    endurance: {
      title: 'Выносливость ног',
      base: ['warmup', 'squat', 'bridge'],
      regular: ['warmup', 'squat', 'lunge', 'bridge']
    },
    balance: {
      title: 'Баланс и устойчивость',
      base: ['warmup', 'balance', 'bridge'],
      regular: ['warmup', 'balance', 'hinge', 'plank']
    }
  },
  levels: {
    base: { title: 'Базовый вариант', minutes: 15 },
    regular: { title: 'Стандартный вариант', minutes: 20 }
  },
  diagrams: {
    warmup: { head: [49, 18], pose: 'M49 25v20l-14 17H22 M49 45l17 9 10 16 M49 31l-13 9-9-5 M49 31l15 5 6-7' },
    squat: { head: [69, 20], pose: 'M66 27 52 47 71 52 64 69h14 M62 33l20 5 9-2' },
    bridge: { head: [24, 59], pose: 'M32 64h12l23-18 17 3 9 20h13 M43 62l18 7h12' },
    plank: { head: [31, 32], pose: 'M36 40l55 8 8 20h10 M46 42l-12 24H19' },
    balance: { head: [49, 17], pose: 'M49 25v21l-4 23h12 M49 46l17 4-9 12 M49 31 27 38 M49 31l22 7' },
    hinge: { head: [79, 32], pose: 'M73 40l-27 4-25-10-10 3 M46 44l4 24h13 M65 41l6 17' },
    lunge: { head: [55, 17], pose: 'M55 25v19l18 8v17h14 M55 44 43 63l-22 6h-8 M55 30l12 10' }
  },
  restIntervalDays: 3,
  preparationSeconds: 10,
  previewSeconds: 15
};
