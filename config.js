/* Конфигурация демо-донатов. Здесь НЕТ секретов: только публичные данные.
   Адреса кошельков — заглушки DEMO_..., реальные публичные адреса вписывает владелец.
   Приватные ключи и seed-фразы НИКОГДА сюда не вписывать. */
window.DONATE_CONFIG = {
  mode: 'demo',                 // 'demo' — платежи не выполняются; 'live' — только после одобрения владельца
  minUsd: 1,                    // общий минимум, эквивалент $1
  // Демо-курсы: сколько единиц валюты за 1 USD. В live-режиме курс берётся у провайдера в момент оплаты.
  rates: { USD: 1, UAH: 41.5, EUR: 0.93, KZT: 515, BYN: 3.3 },
  ratesNote: 'demo',
  currencies: ['USD', 'UAH', 'EUR', 'KZT', 'BYN'],   // по умолчанию всегда USD (решение владельца 14.12.2026),
  presetsUsd: [1, 3, 5, 10, 25],

  /* Способы оплаты. fee — оценки по RESEARCH.md (проверять перед запуском).
     payerPct/payerMinUsd — сверх суммы платит плательщик; authorPct — удерживается из суммы автора. */
  methods: {
    ramp_card: {
      kind: 'card', provider: 'Ramp Network (on-ramp)', badges: ['Visa', 'Mastercard', 'Apple Pay', 'Google Pay'],
      countries: ['UA', 'KZ', 'OTHER'], payout: 'USDT TRC20', minUsd: 10,
      fee: { payerPct: 3.9, payerMinUsd: 2.7, authorPct: 0, networkUsd: 0 }
    },
    nowpayments: {
      kind: 'gateway', provider: 'NOWPayments', badges: ['100+ crypto', '→ USDT TRC20'],
      countries: ['UA', 'KZ', 'OTHER'], payout: 'USDT TRC20', minUsd: 2,
      fee: { payerPct: 0, payerMinUsd: 0, authorPct: 1, networkUsd: 0.5 }
    },
    crypto_direct: {
      kind: 'crypto', provider: 'wallet', badges: ['USDT (TON)', 'USDT (TRC20)', 'TON', 'SOL', 'BTC'],
      countries: ['UA', 'KZ', 'BY', 'OTHER'], payout: 'as sent', minUsd: 1,
      fee: { payerPct: 0, payerMinUsd: 0, authorPct: 0, networkUsd: 0 }
    }
  },
  // Оценка сетевой комиссии для отправителя (USD), зависит от кошелька и загрузки сети.
  networks: {
    USDT_TON:   { label: 'USDT · TON', networkUsd: 0.1 },
    USDT_TRC20: { label: 'USDT · TRON (TRC20)', networkUsd: 1.5 },
    TON:        { label: 'TON', networkUsd: 0.02 },
    SOL:        { label: 'SOL · Solana', networkUsd: 0.01 },
    BTC:        { label: 'BTC · Bitcoin', networkUsd: 1.5 }
  },

  channels: {
    creatoraisubplz: {
      name: 'С НУЛЯ | AI-сериал',
      youtube: 'https://www.youtube.com/@CreatorAISUBplz',
      color: '#7c5cff',
      tagline: { ru: 'Оригинальные AI-мультсериалы каждый день', uk: 'Оригінальні AI-мультсеріали щодня', en: 'Original AI cartoon series every day' },
      methods: ['ramp_card', 'nowpayments', 'crypto_direct'],
      // Реальный публичный адрес владельца (TON-кошелёк): принимает и USDT в сети TON, и TON.
      wallets: {
        USDT_TON: 'UQBcmJnD1ZrXstZXFcg9Gvn6hMWwsgItGncgVzYylEcgTLq2',
        TON: 'UQBcmJnD1ZrXstZXFcg9Gvn6hMWwsgItGncgVzYylEcgTLq2',
        USDT_TRC20: '',
        SOL: '',
        BTC: ''
      }
    },
    demo: {
      name: 'Второй канал (пример)',
      youtube: 'https://www.youtube.com/',
      color: '#00b894',
      tagline: { ru: 'Пример второго канала', uk: 'Приклад другого каналу', en: 'Second channel example' },
      methods: ['ramp_card', 'nowpayments', 'crypto_direct'],
      wallets: { USDT_TON: '', USDT_TRC20: 'DEMO_TRC20_ADDRESS_NOT_REAL', TON: '', SOL: '', BTC: '' }
    }
  }
};

/* --- публичная сборка (build_public.py): рабочий режим, только прямые переводы --- */
(function (c) {
  c.mode = 'live';
  c.methods = { crypto_direct: c.methods.crypto_direct };
  var ch = c.channels.creatoraisubplz;
  ch.methods = ['crypto_direct'];
  c.channels = { creatoraisubplz: ch };
})(window.DONATE_CONFIG);
