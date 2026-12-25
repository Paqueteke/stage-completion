const training = {
  sources: {
    coreGuide: 'https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/core-strength/art-20546851',
    inclineGuide: 'https://www.uhcw.nhs.uk/download/clientfiles/files/Patient%20Information%20Leaflets/Medicine/Cardiology/Cardiac%20Rehabilitation%20Upper%20Body%20Programme%20.pdf#page=6',
    pushupGuide: 'https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/modified-pushup/vid-20084674',
    wallGuide: 'https://newsnetwork.mayoclinic.org/discussion/isometric-exercise-using-body-weight-to-lower-blood-pressure/',
    jumpGuide: 'https://www.acefitness.org/resources/everyone/exercise-library/222/squat-jump/',
    lungeGuide: 'https://www.acefitness.org/resources/everyone/exercise-library/50/side-lunge/',
    rotationGuide: 'https://www.skimble.com/exercises/48687-right-side-plank-reach-throughs-how-to-do-exercise',
    balanceGuide: 'https://www.nhs.uk/live-well/exercise/balance-exercises/',
    strengthGuide: 'https://www.nhs.uk/live-well/exercise/strength-exercises/',
    warmupGuide: 'https://www.nhs.uk/live-well/exercise/how-to-warm-up-before-exercising/',
    neckGuide: 'https://www.nhs.uk/live-well/exercise/sitting-exercises/',
    burton: 'https://www.burton.com/en-us/blogs/the-burton-blog/snowboarders-workout',
    maintenance: 'https://www.burton.com/en-us/blogs/the-burton-blog/rider-maintenance-workout',
    rei: 'https://www.rei.com/learn/expert-advice/how-to-train-for-snowboarding.html',
    sportmaster: 'https://www.sportmaster.ru/media/articles/kak-podgotovitsya-k-gornym-lyzham-i-snoubordu/'
  },
  exercises: {
    supportedSquat: ['Приседания с опорой', 'Держись за спинку устойчивого стула. Слегка согни колени и плавно выпрямись.', 'strengthGuide'],
    pausedSquat: ['Приседания с паузой', 'Задержись в удобном приседе и плавно встань. Если уже знакомы прыжки, можно слегка выпрыгнуть и мягко приземлиться.', 'jumpGuide'],
    wallSit: ['Стульчик у стены', 'Спиной к стене плавно опустись в комфортный присед и задержись. Дыши ровно. При необходимости выпрямись раньше.', 'wallGuide'],
    kneeLeft: ['Боковая планка с колен · слева', 'Опирайся на левое предплечье и согнутые колени. Подними таз, удерживая плечо над локтем, затем плавно опусти.', 'coreGuide'],
    kneeRight: ['Боковая планка с колен · справа', 'Опирайся на правое предплечье и согнутые колени. Подними таз, удерживая плечо над локтем, затем плавно опусти.', 'coreGuide'],
    kneePlank: ['Планка с колен', 'Обопрись на предплечья и колени. Держи плечи, таз и колени на одной линии. Дыши спокойно.', 'coreGuide'],
    inclinePush: ['Отжимания от опоры', 'Поставь ладони на край устойчивой столешницы. Сохраняй прямую линию корпуса, плавно сгибай и выпрямляй руки.', 'inclineGuide'],
    toeTap: ['Баланс с касанием пола', 'Держись за устойчивую опору. Перенеси вес на одну ногу и коснись пола носком другой. Меняй стороны.', 'rei'],
    reach: ['Баланс с движением ноги', 'Перенеси вес на одну ногу. Медленно отведи другую в сторону и верни в центр. Чередуй стороны. Опора рядом.', 'rei'],
    squat: ['Обычные приседания', 'Поставь стопы на ширине плеч. Плавно согни колени до комфортной глубины и выпрямись, оставляя пятки на полу.', 'strengthGuide'],
    prepare: ['Подготовка', 'Освободи место вокруг себя. Начни со спокойной ходьбы, когда отсчёт закончится.', 'warmupGuide'],
    chair: ['Стульчик у стены', 'Спина у стены, стопы чуть впереди. Слегка согни колени. Чередуй короткие удержания с отдыхом.', 'wallGuide'],
    sideLunge: ['Боковые выпады', 'Шагни в сторону, отведи таз назад и согни колено по линии стопы. Вернись в центр. Чередуй стороны.', 'lungeGuide'],
    sideLeft: ['Боковая планка с поворотом · левая сторона', 'Опора на левое предплечье, локоть под плечом. Проведи правую руку под корпусом и раскройся. Можно опереться на колени.', 'rotationGuide'],
    sideRight: ['Боковая планка с поворотом · правая сторона', 'Опора на правое предплечье, локоть под плечом. Проведи левую руку под корпусом и раскройся. Можно опереться на колени.', 'rotationGuide'],
    pushup: ['Отжимания', 'Плавно сгибай и выпрямляй руки, сохраняя корпус ровным. Можно отжиматься с колен.', 'pushupGuide'],
    wallPush: ['Отжимания от стены', 'Поставь ладони на стену на уровне груди. Сгибай руки и плавно отталкивайся от стены.', 'strengthGuide'],
    rest: ['Отдых', 'Переведи дыхание. Если нужно больше времени, нажми паузу.', 'warmupGuide'],
    calves: ['Подъёмы на носки', 'Держись за устойчивую опору. Плавно поднимай пятки и медленно опускай их.', 'strengthGuide'],
    sideSteps: ['Приставные шаги', 'Слегка согни колени. Шагни в сторону, приставь вторую ногу. Сделай несколько шагов и смени направление.', 'balanceGuide'],
    lineWalk: ['Ходьба по линии', 'Рядом со стеной ставь пятку перед носком другой ноги. Если сложно, оставь между стопами зазор.', 'balanceGuide'],
    march: ['Ходьба на месте', 'Шагай спокойно, слегка сгибая руки в локтях.', 'warmupGuide'],
    neck: ['Повороты головы', 'Медленно поверни голову влево, вернись в центр и повтори вправо. Двигайся без усилия и боли.', 'neckGuide'],
    shoulders: ['Круги плечами', 'Расслабь руки. Сделай несколько плавных кругов плечами вперёд, затем назад.', 'warmupGuide'],
    heels: ['Шаги на пятку', 'Поочерёдно ставь пятку перед собой, направляя носок вверх. Слегка сгибай опорную ногу.', 'warmupGuide'],
    knees: ['Подъёмы коленей', 'По очереди поднимай колени к противоположной ладони. Держи спину ровно.', 'warmupGuide'],
    steps: ['Шаги с движением рук', 'Шагай на месте. Мягко двигай согнутыми руками в такт шагам.', 'warmupGuide'],
    bridge: ['Ягодичный мост', 'Лёжа на спине, поставь стопы на пол и плавно поднимай таз.', 'maintenance'],
    plank: ['Планка на предплечьях', 'Обопрись на предплечья и носки. Держи корпус ровно и дыши спокойно.', 'coreGuide'],
    balance: ['Стойка на одной ноге', 'Меняй опорную ногу. Держи устойчивую опору рядом.', 'sportmaster'],
    hinge: ['Наклон на одной ноге', 'Плавно отводи свободную ногу назад. При необходимости держись за опору.', 'burton'],
  },
  circuits: {
    warmup: { title: 'Разминка', moves: ['march', 'shoulders', 'heels', 'knees', 'squat'] },
    legs: {
      title: 'Выносливость ног',
      base: ['supportedSquat', 'chair', 'sideSteps', 'kneeLeft', 'kneeRight'],
      regular: ['pausedSquat', 'wallSit', 'sideLunge', 'sideLeft', 'sideRight']
    },
    strength: {
      title: 'Сила корпуса и рук',
      base: ['wallPush', 'kneePlank', 'bridge', 'kneeLeft', 'kneeRight'],
      regular: ['inclinePush', 'plank', 'bridge', 'sideLeft', 'sideRight']
    },
    stability: {
      title: 'Устойчивость',
      base: ['toeTap', 'sideSteps', 'lineWalk', 'heels', 'march'],
      regular: ['reach', 'sideLunge', 'lineWalk', 'knees', 'balance']
    },
    control: {
      title: 'Контроль движения',
      base: ['lineWalk', 'toeTap', 'calves', 'sideSteps', 'heels'],
      regular: ['lineWalk', 'hinge', 'balance', 'sideLunge', 'calves']
    },
    coordination: {
      title: 'Координация',
      base: ['steps', 'heels', 'march', 'sideSteps', 'toeTap'],
      regular: ['steps', 'lineWalk', 'knees', 'sideSteps', 'reach']
    },
    stamina: {
      title: 'Выносливость',
      base: ['march', 'heels', 'steps', 'sideSteps', 'march'],
      regular: ['sideSteps', 'knees', 'steps', 'sideLunge', 'march']
    },
    support: {
      title: 'Опора и корпус',
      base: ['bridge', 'kneePlank', 'wallPush', 'kneeLeft', 'kneeRight'],
      regular: ['bridge', 'plank', 'inclinePush', 'sideLeft', 'sideRight']
    }
  },
  focuses: {
    balanced: { title: 'Выносливость и баланс', blocks: ['legs', 'strength', 'stability'] },
    endurance: { title: 'Выносливость ног', blocks: ['legs', 'control', 'support'] },
    strength: { title: 'Сила и выносливость', blocks: ['stamina', 'strength', 'coordination'] },
    balance: { title: 'Баланс и устойчивость', blocks: ['stability', 'control', 'coordination'] }
  },
  minutes: 20,
  levels: {
    base: { work: 30, rest: 30 },
    regular: { work: 40, rest: 20 }
  },
  diagrams: {
    supportedSquat: { head: [57, 14], pose: 'M58 22 51 43 69 49 64 69h12 M55 28l10 8 19-4 M84 26v43 M84 48h20v21' },
    pausedSquat: { head: [69, 20], pose: 'M66 27 52 47 71 52 64 69h14 M62 33l20 5 9-2 M22 36v15 M32 36v15' },
    wallSit: { head: [39, 19], pose: 'M28 8v62 M39 27v24h30v18h14 M39 34l18 9 14-1' },
    kneeLeft: { head: [30, 30], pose: 'M37 37l40 31h22 M45 43v25H26 M45 43l18-11' },
    kneeRight: { head: [90, 30], pose: 'M83 37 43 68H21 M75 43v25h19 M75 43 57 32' },
    kneePlank: { head: [30, 29], pose: 'M36 35l42 33h27 M45 42 39 68H17' },
    inclinePush: { head: [44, 16], pose: 'M50 22 95 69H83 M59 32 41 44H26 M10 44h31v25' },
    toeTap: { head: [52, 16], pose: 'M52 24v21l-4 24h10 M52 45l16 5 8 19 M52 30 33 42H23 M52 30l15 11 M23 34v35' },
    reach: { head: [52, 16], pose: 'M52 24v21l-4 24h10 M52 45l33 12h8 M52 30 28 34 M52 30l24 4 M76 46h24l-6-5 M100 46l-6 5' },
    prepare: { head: [60, 16], pose: 'M60 24v21L45 68h10 M60 45l15 23h10 M60 30 44 48 M60 30l16 18' },
    chair: { head: [39, 17], pose: 'M28 8v62 M39 25v24h30v20h14 M39 32l18 9 14-1' },
    sideLunge: { head: [70, 18], pose: 'M69 26 55 46 21 68H11 M55 46l28 3 2 20h12 M64 33l-16 5 10 5 M64 33l12 9' },
    sideLeft: { head: [30, 31], pose: 'M37 39l37 16 24 13h9 M43 41l-3 27H24 M43 41l10-25 M66 17q14 15-1 24l1-8 M65 41l8-2' },
    sideRight: { head: [90, 31], pose: 'M83 39 46 55 22 68H13 M77 41l3 27h16 M77 41 67 16 M54 17Q40 32 55 41l-1-8 M55 41l-8-2' },
    pushup: { head: [25, 38], pose: 'M33 44l55 14 12 11h9 M44 46l11 12-18 11h-9 M19 52v14l-5-5 M19 66l5-5' },
    wallPush: { head: [44, 20], pose: 'M24 7v64 M43 27l16 17 20 25H67 M49 32 38 43 24 31 M24 26v10' },
    rest: { head: [59, 16], pose: 'M59 24v21L48 69h10 M59 45l11 24h9 M59 31 44 47 M59 31l15 16 M85 28h14 M88 36h17' },
    calves: { head: [57, 14], pose: 'M57 22v20l-4 19 10 8 M57 42l7 19 10 8 M57 29l14 7h15 M86 69V36h14 M31 60V41l-6 6 M31 41l6 6' },
    sideSteps: { head: [58, 15], pose: 'M58 23v21L36 68H26 M58 44l22 24h10 M58 30l-21 7 M58 30l21 7 M80 19h23l-6-5 M103 19l-6 5' },
    lineWalk: { head: [57, 16], pose: 'M57 24v20l-7 25h10 M57 44l7 15h10 M57 29l-26 2 M57 29l26 2 M83 62l11-12m-11 12 1-8m-1 8 8-1' },
    recover: { head: [57, 15], pose: 'M57 23v22L44 68h10 M57 45l13 22h10 M57 30l-13 16 M57 30l15 14 M84 25h14 M87 34h17' },
    march: { head: [58, 15], pose: 'M58 23v22l-5 24h10 M58 45l18 1-4 14h10 M58 29l-14 9-9-9 M58 29l16 7 9-8' },
    neck: { head: [58, 28], pose: 'M58 36v8 M34 68v-9q0-12 24-15 24 3 24 15v9 M44 27q-9-9-18 1l8-1 M26 28l1-8 M72 27q9-9 18 1l-8-1 M90 28l-1-8 M53 28h-5' },
    shoulders: { head: [60, 19], pose: 'M60 27v37 M37 62V39Q60 28 83 39v23 M27 47a12 12 0 1 1 11-21l-7 1 M38 26l-1-7 M93 47a12 12 0 1 0-11-21l7 1 M82 26l1-7' },
    heels: { head: [49, 16], pose: 'M49 24v21l-4 12 4 12h10 M49 45l32 24 7-7 M49 30l-11 13-9 2 M49 30l13 8 10-6' },
    knees: { head: [52, 16], pose: 'M52 24v22l-5 23h10 M52 46l23-9-2 19h8 M52 30l10 3 12 4 M52 30l-13 9-8-7' },
    steps: { head: [57, 16], pose: 'M57 24v21L36 68H25 M57 45l18 13 3 11h10 M57 31l-17 8-11-12 M57 31l16 7 12-15' },
    warmup: { head: [49, 18], pose: 'M49 25v20l-14 17H22 M49 45l17 9 10 16 M49 31l-13 9-9-5 M49 31l15 5 6-7' },
    squat: { head: [69, 20], pose: 'M66 27 52 47 71 52 64 69h14 M62 33l20 5 9-2' },
    bridge: { head: [24, 59], pose: 'M32 64h12l23-18 17 3 9 20h13 M43 62l18 7h12' },
    plank: { head: [31, 32], pose: 'M36 40l55 8 8 20h10 M46 42l-12 24H19' },
    balance: { head: [49, 17], pose: 'M49 25v21l-4 23h12 M49 46l17 4-9 12 M49 31 27 38 M49 31l22 7' },
    hinge: { head: [79, 32], pose: 'M73 40l-27 4-25-10-10 3 M46 44l4 24h13 M65 41l6 17' },
    lunge: { head: [55, 17], pose: 'M55 25v19l18 8v17h14 M55 44 43 63l-22 6h-8 M55 30l12 10' }
  },
  movementSeconds: 60,
  transitionSeconds: 15,
  restIntervalDays: 3,
  previewSeconds: 15
};
