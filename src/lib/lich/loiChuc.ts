import app from '../../data/lich/loi-chuc-tet.json';
import { extras, newCategories, type WebFaq } from '../../data/lich/loi-chuc-tet-web';

export interface Wish { id: string; text: string }
export interface WishGroup { id: string; label: string; items: Wish[] }
export interface WishCategory {
  slug: string;
  name: string;
  emoji: string;
  who: string;
  /** "Lời chúc Tết cho người yêu" / "Lời chúc Tết ngắn gọn" */
  phrase: string;
  intro: string;
  groups: WishGroup[];
  count: number;
  faq: WebFaq[];
  /** true when the category exists in the Lịch Việt app */
  inApp: boolean;
}

const slugify = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const fromApp: WishCategory[] = app.categories.map((c) => {
  const x = extras[c.slug];
  const map = new Map<string, WishGroup>();
  for (const it of c.items) {
    const label = x?.groupLabels?.[it.codeGroup] ?? it.codeGroup;
    if (!map.has(label)) map.set(label, { id: slugify(label), label, items: [] });
    map.get(label)!.items.push({ id: it.id, text: it.text });
  }
  for (const g of x?.extra ?? []) {
    const id = slugify(g.label);
    map.set(g.label, { id, label: g.label, items: g.items.map((text, i) => ({ id: `${c.slug}-${id}-${i + 1}`, text })) });
  }
  const groups = [...map.values()];
  const who = x?.who ?? c.name.toLowerCase();
  return {
    slug: c.slug,
    name: c.name,
    emoji: c.emoji,
    who,
    phrase: `Lời chúc Tết cho ${who}`,
    intro: x?.intro ?? '',
    groups,
    count: groups.reduce((n, g) => n + g.items.length, 0),
    faq: x?.faq ?? [],
    inApp: true,
  };
});

const fromWeb: WishCategory[] = newCategories.map((c) => {
  const groups = c.groups.map((g) => {
    const id = slugify(g.label);
    return { id, label: g.label, items: g.items.map((text, i) => ({ id: `${c.slug}-${id}-${i + 1}`, text })) };
  });
  return {
    slug: c.slug,
    name: c.name,
    emoji: c.emoji,
    who: c.who,
    phrase: c.titlePhrase ?? `Lời chúc Tết cho ${c.who}`,
    intro: c.intro,
    groups,
    count: groups.reduce((n, g) => n + g.items.length, 0),
    faq: c.faq ?? [],
    inApp: false,
  };
});

// Order: the strongest search demand first (người yêu leads in Search Console), then the rest.
const ORDER = ['nguoi-yeu', 'gia-dinh', 'vo-chong', 'ban-be', 'sep', 'dong-nghiep', 'ngan-gon', 'hai-huoc', 'thay-co', 'khach-hang', 'con-chau', 'tieng-anh', 'tho-chuc-tet', 'chung'];
export const wishCategories: WishCategory[] = [...fromApp, ...fromWeb].sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));
export const wishTotal = wishCategories.reduce((n, c) => n + c.count, 0);
export const wishYear = 2027;
export const wishCanChi = 'Đinh Mùi';

/** FAQ shown on every category page after the category's own questions. */
export const commonFaq: WebFaq[] = [
  { q: 'Tết Nguyên Đán 2027 là ngày nào?', a: 'Mùng 1 Tết Đinh Mùi 2027 là thứ Bảy, ngày 6/2/2027 dương lịch. Giao thừa là đêm 30 tháng Chạp năm Bính Ngọ, tức đêm thứ Sáu 5/2/2027.' },
  { q: 'Làm sao gửi lời chúc Tết qua Zalo, Messenger?', a: 'Bấm "Sao chép" rồi dán vào khung chat, hoặc bấm "Chia sẻ": trên điện thoại sẽ mở bảng chia sẻ của máy để chọn Zalo, Messenger, tin nhắn. Muốn gửi kèm ảnh, bấm "Tạo thiệp" rồi "Chia sẻ ảnh".' },
  { q: 'Có thể thêm tên người nhận vào lời chúc không?', a: 'Có. Điền "Gửi" (tên người nhận) và "Ký tên" (tên bạn) ở ô phía trên danh sách. Khi sao chép, chia sẻ hoặc tạo thiệp, lời chúc sẽ tự có lời gọi ở đầu và chữ ký ở cuối. Tên chỉ lưu trên máy bạn.' },
];
