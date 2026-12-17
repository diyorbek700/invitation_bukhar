/**
 * Весь контент приглашения. Правьте только этот файл: вёрстка подхватит изменения сама.
 *
 * Текст бывает двух видов:
 *  - обычная строка: одинакова для всех;
 *  - { mfo: '…', lombard: '…' }: свой вариант для МФО и для ломбардов.
 */

export type Audience = 'mfo' | 'lombard';
export type ByAudience = Record<Audience, string>;
export type Text = string | ByAudience;

export const event = {
  /** Название для вкладки браузера, календаря и превью в Telegram */
  title: 'Деловой завтрак FlexSoft',
  company: 'FlexSoft',
  tagline: 'FlexSoft — твёрдая основа гибких решений',
  siteUrl: 'https://flexsoft-invite.vercel.app',
  /** false — скрыть страницу от поисковиков (noindex). Превью в Telegram работает в обоих случаях */
  indexable: true,

  /**
   * Дата и время. Указывайте с часовым поясом Ташкента (+05:00):
   * от них считаются обратный отсчёт, .ics и ссылка Google Calendar.
   */
  startsAt: '2026-12-07T09:00:00+05:00',
  endsAt: '2026-12-07T10:30:00+05:00',
  timeZone: 'Asia/Tashkent',

  /** Подписи даты, как они показываются на странице */
  dateLabel: '7 декабря',
  dateShort: '7 дек',
  weekday: 'понедельник',
  startTime: '09:00',
  endTime: '10:30',
  duration: '1,5 часа',

  venue: {
    name: 'Ресторан «ORA»',
    address: 'ул. Истикбол, 41',
    city: 'Ташкент',
    landmark: 'Ориентир — ЖК Infinity',
    yandexMapsUrl: 'https://yandex.ru/maps/-/CXsXFK3~',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('ORA restaurant, Istiqbol 41, Tashkent'),
  },

  contacts: {
    phone: '+998 55 517-08-17',
    phoneHref: 'tel:+998555170817',
    /** Лучше заменить на t.me/<username>, если у менеджера есть публичный ник */
    telegramUrl: 'https://t.me/+998555170817',
    whatsappUrl: 'https://wa.me/998555170817',
    website: 'https://www.flexsoft.uz/ru',
    socials: [
      { label: 'Instagram', href: 'https://www.instagram.com/flexsoft.uz/' },
      { label: 'Facebook', href: 'https://www.facebook.com/people/Flex-Soft-Uz/100076134441869/' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/company/flexsoft-llc/' },
    ],
  },
} as const;

/** Подписи типов организаций */
export const audiences: Record<Audience, { label: string; long: string; hint: string }> = {
  mfo: {
    label: 'МФО',
    long: 'Микрофинансовая организация',
    hint: 'Для руководителей микрофинансовых организаций',
  },
  lombard: {
    label: 'Ломбард',
    long: 'Ломбард',
    hint: 'Для руководителей ломбардов',
  },
};

export const copy = {
  gate: {
    eyebrow: 'Закрытое приглашение',
    title: 'Кого вы представляете?',
    lead: 'Выберите тип организации: мы покажем приглашение, подготовленное для вас.',
  },

  hero: {
    eyebrow: {
      mfo: 'Закрытая встреча для микрофинансовых организаций',
      lombard: 'Закрытая встреча для ломбардов',
    } satisfies ByAudience,
    titleTop: 'Приглашение',
    titleBottom: 'на деловой завтрак',
    lead: {
      mfo: 'Утро с командой FlexSoft для руководителей МФО: экспертные выступления, дискуссия и нетворкинг с коллегами по рынку.',
      lombard:
        'Утро с командой FlexSoft для руководителей ломбардов: экспертные выступления, дискуссия и нетворкинг с коллегами по рынку.',
    } satisfies ByAudience,
    ctaPrimary: 'Подтвердить участие',
    ctaSecondary: 'Программа',
  },

  details: {
    eyebrow: 'Дата и место',
    title: 'Когда и где',
    start: 'Начало',
    end: 'Завершение',
    addToCalendar: 'Добавить в календарь',
    icsLabel: 'Apple / Outlook (.ics)',
    googleCalendarLabel: 'Google Calendar',
    venueLabel: 'Место проведения',
    yandexLabel: 'Открыть в Яндекс Картах',
    googleMapsLabel: 'Открыть в Google Maps',
  },

  about: {
    eyebrow: 'О компании',
    title: 'IT-инфраструктура кредитного бизнеса',
    lead: 'FlexSoft — продуктовая IT-компания, которая работает исключительно с небанковским финансовым сектором.',
    body: {
      mfo: 'Мы создаём и развиваем собственное программное обеспечение, которым ежедневно пользуются микрофинансовые организации и ломбарды по всему Узбекистану. Значительная часть МФО страны уже работает на наших системах.',
      lombard:
        'Мы создаём и развиваем собственное программное обеспечение, которым ежедневно пользуются ломбарды и микрофинансовые организации по всему Узбекистану. Значительная часть ломбардов страны уже работает на наших системах.',
    } satisfies ByAudience,
    statsTitle: 'FlexSoft в цифрах',
  },

  /** Цифры: value анимируется счётчиком, suffix выводится после числа */
  stats: [
    { value: 25, suffix: '+', label: 'лет на рынке' },
    { value: 20, suffix: '+', label: 'собственных программ' },
    { value: 80, suffix: '%', label: 'охват рынка' },
    { value: 185, suffix: '+', label: 'кредитных организаций' },
    { value: 30, suffix: '+', label: 'готовых интеграций' },
  ],

  program: {
    eyebrow: 'Программа',
    title: 'Как пройдёт утро',
    lead: 'Полтора часа: короткие доклады по делу, ответы на вопросы и время для общения с коллегами.',
  },

  rsvp: {
    eyebrow: 'Регистрация',
    title: 'Подтвердите участие',
    lead: 'Количество мест ограничено — оставьте ответ, и мы свяжемся с вами накануне встречи.',
    fields: {
      name: { label: 'Имя и фамилия', placeholder: 'Как к вам обращаться' },
      org: {
        label: 'Организация',
        placeholder: { mfo: 'Название МФО', lombard: 'Название ломбарда' } satisfies ByAudience,
      },
      position: { label: 'Должность', placeholder: 'Например, директор' },
      phone: { label: 'Телефон', placeholder: '+998 (__) ___-__-__' },
      attending: { label: 'Сможете ли вы прийти?', yes: 'Да, буду', no: 'Не смогу' },
    },
    errors: {
      name: 'Укажите имя и фамилию',
      org: 'Укажите название организации',
      position: 'Укажите должность',
      phone: 'Введите номер полностью: 9 цифр после +998',
      attending: 'Выберите ответ',
      network: 'Не получилось отправить. Проверьте соединение и попробуйте ещё раз.',
      rateLimit: 'Слишком много попыток. Попробуйте через несколько минут.',
    },
    submit: 'Отправить ответ',
    submitting: 'Отправляем…',
    privacy: 'Данные нужны только для связи по поводу встречи.',
    success: {
      yesTitle: 'Спасибо! Ждём вас',
      yesBody: 'Мы получили ваш ответ и свяжемся с вами накануне встречи.',
      noTitle: 'Жаль!',
      noBody: 'Пришлём материалы встречи: презентации и ключевые выводы.',
      again: 'Изменить ответ',
    },
  },

  finale: {
    title: 'До встречи за завтраком',
    lead: 'Обсудим, как технологии помогают небанковскому финансовому сектору расти быстрее и надёжнее.',
    countdownLabel: 'До начала',
    units: ['дней', 'часов', 'минут', 'секунд'] as const,
    past: 'Встреча состоялась. Спасибо всем, кто был с нами.',
  },

  contacts: {
    title: 'Остались вопросы?',
    lead: 'Позвоните или напишите нам: ответим на всё, что касается встречи.',
    telegram: 'Telegram',
    whatsapp: 'WhatsApp',
  },
};

/**
 * Программа. Время указывайте строкой «чч:мм».
 * speaker и role можно оставить пустыми.
 */
export const program: {
  start: string;
  end: string;
  title: string;
  speaker?: string;
  role?: string;
}[] = [
  {
    start: '09:00',
    end: '09:15',
    title: 'Открытие и вступительное слово',
    speaker: 'Алексей Анатольевич Логунов',
    role: 'Генеральный директор',
  },
  {
    start: '09:15',
    end: '09:35',
    title: 'Кибербезопасность финансовых организаций',
    speaker: 'Малика Жамшидовна Пулатова',
    role: 'Менеджер по работе с партнёрами OneSec',
  },
  {
    start: '09:35',
    end: '09:55',
    title: 'Pulberry: продукт и его возможности',
    speaker: 'Лочинбек Ахмаджонович Мамадалиев',
    role: 'Руководитель продукта Pulberry',
  },
  {
    start: '09:55',
    end: '10:15',
    title: 'Новые требования регулятора и подготовка к ним',
    speaker: 'Алексей Анатольевич Логунов',
    role: 'Генеральный директор',
  },
  {
    start: '10:15',
    end: '10:25',
    title: 'Планы FlexSoft, анонсы продуктов и мероприятия по бухгалтерскому учёту',
    speaker: 'Азизбек Имоммадиевич Рахимов',
    role: 'Операционный директор',
  },
  {
    start: '10:25',
    end: '10:30',
    title: 'Завершение и нетворкинг',
    speaker: 'Ведущий встречи',
    role: 'Благодарность и приглашение к дальнейшему общению',
  },
];

/** Описание для мета-тегов и превью ссылки */
export const meta = {
  description: `${event.dateLabel}, ${event.weekday}, ${event.startTime}–${event.endTime} · ${event.venue.name}, ${event.venue.address}, ${event.venue.city}. Закрытая встреча для руководителей МФО и ломбардов.`,
};
