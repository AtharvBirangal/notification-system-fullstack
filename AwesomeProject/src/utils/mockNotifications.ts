export type NotificationType = 'transactional' | 'marketing' | 'alerts' | 'updates';

export type Notification = {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  timestamp: number; // epoch ms
  read: boolean;
};

const TYPE_POOL: NotificationType[] = ['transactional', 'marketing', 'alerts', 'updates'];

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pad(n: number) {
  return n < 10 ? `0${n}` : `${n}`;
}

export function generateMockNotifications(total = 100) {
  const now = Date.now();
  const items: Notification[] = [];

  const transactionalTitles = [
    (i: number) => `Order #${10000 + i} shipped`,
    (i: number) => `Payment received for Order #${10000 + i}`,
    (i: number) => `Refund issued for Order #${10000 + i}`,
    (i: number) => `Invoice #INV-${2000 + i} available`,
  ];

  const marketingTitles = [
    (i: number) => `Exclusive: ${10 + (i % 30)}% off selected items`,
    (i: number) => `New arrivals in your favourite category`,
    (i: number) => `Limited time: Buy 1 Get 1 free`,
    (i: number) => `Back in stock: Item #${3000 + i}`,
  ];

  const alertTitles = [
    (i: number) => `Security alert: New sign-in from Chrome`,
    (i: number) => `Unusual activity detected on your account`,
    (i: number) => `Password changed successfully`,
    (i: number) => `Two-factor authentication enabled`,
  ];

  const updateTitles = [
    (i: number) => `App update v${1 + (i % 5)}.${pad(i % 10)} available`,
    (i: number) => `Scheduled maintenance on ${pad((i % 28) + 1)}/01`,
    (i: number) => `Feature rollout: Live chat now available`,
    (i: number) => `Policy update: Changes to Terms of Service`,
  ];

  function bodyFor(type: NotificationType, i: number) {
    switch (type) {
      case 'transactional':
        return `Your order ${10000 + i} is on the way. Track it to see the latest status and expected delivery date.`;
      case 'marketing':
        return `Don’t miss out on this offer. Tap to view items included in this special promotion.`;
      case 'alerts':
        return `We detected a sign-in to your account from a new device. If this wasn't you, please secure your account immediately.`;
      case 'updates':
        return `A new app version is available with performance improvements and bug fixes.`;
      default:
        return `Notification message.`;
    }
  }

  for (let i = 0; i < total; i++) {
    const type = TYPE_POOL[i % TYPE_POOL.length];
    let titleFactory: ((i: number) => string)[] = transactionalTitles;
    if (type === 'marketing') titleFactory = marketingTitles;
    if (type === 'alerts') titleFactory = alertTitles;
    if (type === 'updates') titleFactory = updateTitles;

    const title = titleFactory[i % titleFactory.length](i);
    const body = bodyFor(type, i);

    // timestamp within the last 7 days (ms)
    const weekMs = 7 * 24 * 60 * 60 * 1000;
    // small bias so more items are recent: raise random to a power >1
    const offset = Math.floor(Math.pow(Math.random(), 1.2) * weekMs);
    const timestamp = now - offset;

    items.push({
      id: `notif_${i + 1}`,
      type,
      title,
      body,
      timestamp,
      read:  Math.random() > 0.5,
    });
  }

  // most recent first
  return items.sort((a, b) => b.timestamp - a.timestamp);
}

// Simulate network fetch with paging and optional query filtering (title or body)
const ALL = generateMockNotifications(100);

export function fetchNotifications({ page = 1, pageSize = 20, query = '' }: { page?: number; pageSize?: number; query?: string; }) {
  const start = (page - 1) * pageSize;
  const q = query.trim().toLowerCase();
  let filtered = ALL;
  if (q.length > 0) {
    filtered = ALL.filter(
      (n) => n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q)
    );
  }
  const slice = filtered.slice(start, start + pageSize);
  const hasMore = start + pageSize < filtered.length;
  // network delay
  return new Promise<{ items: Notification[]; hasMore: boolean }>((resolve) => {
    setTimeout(() => resolve({ items: slice, hasMore }), 300);
  });
}
