import { 
  Code2, 
  Palette, 
  Stethoscope, 
  Coins, 
  Scale, 
  Headset, 
  Truck, 
  GraduationCap, 
  Lightbulb,
  Zap,
  ShieldCheck,
  BrainCircuit
} from 'lucide-react';

export interface ProfessionInfo {
  id: string;
  title: string;
  icon: any;
  color: string;
  description: string;
  keyRoles: string[];
  applications: string[];
  automationLevel: number; // 0 to 100
  augmentationLevel: number; // 0 to 100
}

export const sectors: ProfessionInfo[] = [
  {
    id: 'it',
    title: 'ІТ та Розробка ПЗ',
    icon: Code2,
    color: 'bg-blue-500',
    description: 'Сфера, яка створює ШІ, але вона ж першою відчуває його вплив. Відбувається перехід до автоматизованого написання коду та тестування.',
    keyRoles: ['Програмісти', 'QA-інженери', 'Data Scientists'],
    applications: [
      'Генерація та рефакторинг коду через GitHub Copilot',
      'Автоматичне створення тест-кейсів',
      'Очищення та аналіз великих масивів даних'
    ],
    automationLevel: 45,
    augmentationLevel: 90
  },
  {
    id: 'creative',
    title: 'Креативні індустрії',
    icon: Palette,
    color: 'bg-purple-500',
    description: 'Генеративний ШІ здійснює революцію у створенні контенту: від текстів до складних ілюстрацій та маркетингових стратегій.',
    keyRoles: ['Копірайтери', 'Дизайнери', 'Маркетологи'],
    applications: [
      'Написання чернеток статей та SEO-текстів',
      'Створення візуальних концептів у Midjourney/DALL-E',
      'Персоналізація реклами та прогноз трендів'
    ],
    automationLevel: 30,
    augmentationLevel: 95
  },
  {
    id: 'medical',
    title: 'Медицина та Здоров\'я',
    icon: Stethoscope,
    color: 'bg-emerald-500',
    description: 'ШІ в медицині рятує життя, зменшуючи ймовірність лікарської помилки та прискорюючи розробку ліків.',
    keyRoles: ['Лікарі-діагности', 'Фармакологи', 'Адміністратори'],
    applications: [
      'Аналіз МРТ та КТ знімків за допомогою комп\'ютерного зору',
      'Моделювання нових молекул для фармакології',
      'Автоматизація медичних карток та записів'
    ],
    automationLevel: 15,
    augmentationLevel: 85
  },
  {
    id: 'finance',
    title: 'Фінанси та Бухгалтерія',
    icon: Coins,
    color: 'bg-amber-500',
    description: 'Сфера, де точність і робота з цифрами мають критичне значення. ШІ бере на себе рутинні розрахунки та аналіз ризиків.',
    keyRoles: ['Аналітики', 'Банкіри', 'Бухгалтери'],
    applications: [
      'Алгоритмічний трейдинг та аналіз ринку',
      'Фрод-моніторинг у реальному часі',
      'Автоматичне розпізнавання первинної документації'
    ],
    automationLevel: 60,
    augmentationLevel: 75
  },
  {
    id: 'legal',
    title: 'Юриспруденція',
    icon: Scale,
    color: 'bg-indigo-500',
    description: 'Робота юриста пов\'язана з обробкою величезних обсягів текстової інформації, з чим ШІ справляється ідеально.',
    keyRoles: ['Юристи', 'Паралегали', 'Нотаріуси'],
    applications: [
      'Аналіз договорів та виявлення ризиків',
      'Пошук судових прецедентів',
      'Складання стандартних позовів та контрактів'
    ],
    automationLevel: 25,
    augmentationLevel: 80
  },
  {
    id: 'service',
    title: 'Обслуговування клієнтів',
    icon: Headset,
    color: 'bg-sky-500',
    description: 'Більшість первинних звернень сьогодні обробляють ШІ-чат-боти. Людина фокусується на складних випадках.',
    keyRoles: ['Оператори підтримки', 'Менеджери з продажу'],
    applications: [
      'Цілодобова підтримка через чат-ботів',
      'Аналіз розмов (Sales Intelligence)',
      'Прогнозування закриття угод'
    ],
    automationLevel: 70,
    augmentationLevel: 60
  },
  {
    id: 'logistics',
    title: 'Логістика та Виробництво',
    icon: Truck,
    color: 'bg-orange-500',
    description: 'Оптимізація ланцюжків постачання та предиктивне обслуговування обладнання.',
    keyRoles: ['Логісти', 'Інженери', 'Механіки'],
    applications: [
      'Оптимізація маршрутів доставки',
      'Предиктивне обслуговування станків',
      'Управління складськими запасами'
    ],
    automationLevel: 55,
    augmentationLevel: 70
  },
  {
    id: 'hr',
    title: 'Освіта та HR',
    icon: GraduationCap,
    color: 'bg-rose-500',
    description: 'Персоналізація навчання та автоматизація рекрутингу допомагають знаходити та розвивати таланти швидше.',
    keyRoles: ['Викладачі', 'HR-менеджери', 'Рекрутери'],
    applications: [
      'Створення індивідуальних планів навчання',
      'Скринінг тисяч резюме за секунди',
      'Автоматична перевірка тестів та завдань'
    ],
    automationLevel: 20,
    augmentationLevel: 80
  }
];

export const newProfessions = [
  {
    title: 'Prompt Engineer',
    description: 'Спеціаліст зі складання максимально ефективних запитів для нейромереж.',
    icon: Zap
  },
  {
    title: 'AI Ethics Officer',
    description: 'Контролює етичність алгоритмів, відсутність упередженості та дотримання прав.',
    icon: ShieldCheck
  },
  {
    title: 'Тренер ШІ',
    description: 'Спеціаліст, який розмічає дані та навчає моделі діяти коректно в специфічних нішах.',
    icon: BrainCircuit
  }
];

export const softSkills = [
  'Емоційний інтелект',
  'Критичне мислення',
  'Лідерство та емпатія',
  'Креативне вирішення проблем',
  'Стратегічне бачення'
];
