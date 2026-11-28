import type { L, WeaveParams } from "@/lib/types";

/**
 * A-Jin's workshop: three customers, three commissions.
 * Listen to what the customer wants, choose a motif and a thread colour,
 * watch the cloth appear, then ask A-Jin to judge it. She is a colleague,
 * not an examiner — she tells you what the customer meant, and you deliver.
 */

export interface AjinPalette {
  id: string;
  name: L;
  warp: string;
  weft: string;
  accent: string;
}

export const AJIN_PALETTES: AjinPalette[] = [
  { id: "indigo", name: { zh: "青金", en: "Indigo gold" }, warp: "#1e4a40", weft: "#ece2cf", accent: "#b0843f" },
  { id: "cinnabar", name: { zh: "蜀锦朱砂", en: "Shu cinnabar" }, warp: "#a33a2f", weft: "#f5efe2", accent: "#b0843f" },
  { id: "jade", name: { zh: "青玉", en: "Jade" }, warp: "#133029", weft: "#dfe6dd", accent: "#b0843f" },
  { id: "ink", name: { zh: "墨与月白", en: "Ink & moon" }, warp: "#1e1b16", weft: "#f5efe2", accent: "#b0843f" },
];

export type AjinMotif = WeaveParams["motif"];

export interface Commission {
  id: string;
  customer: L;
  request: L;
  want: { motif: AjinMotif; palette: string };
  /** Her reading of the customer's words, when the cloth is not right yet. */
  hint: L;
  delight: L;
  note: L;
}

export const COMMISSIONS: Commission[] = [
  {
    id: "farewell",
    customer: { zh: "第一位客人：送行的姐姐", en: "First customer: a sister saying goodbye" },
    request: {
      zh: "「妹妹要去很远的河西。我想送她一段锦，愿她像天上的云一样，走到哪里都自在。她喜欢青金色，清爽些，别太沉。」",
      en: "“My sister is travelling far west. I want to give her a length of brocade — may she be as free as the clouds, wherever she goes. She likes indigo gold: keep it fresh, not too heavy.”",
    },
    want: { motif: "cloud", palette: "indigo" },
    hint: {
      zh: "客人说的是「像云一样自在」和「清爽」。云气纹，配青金色，最合这句话。",
      en: "She asked for “free as the clouds” and “fresh”. Cloud motif with indigo gold is what those words mean.",
    },
    delight: {
      zh: "云气绵延，青金清爽。这段锦送出门，体面又贴心。",
      en: "Rolling clouds, fresh indigo. A farewell gift with both dignity and warmth.",
    },
    note: {
      zh: "云气纹是汉代织锦里极常见的纹样，常与瑞兽同织，寄托远行与升腾的想象。成都产锦，汉代在此设「锦官」，城也因此叫锦官城。",
      en: "Cloud scrolls are among the most common Han brocade motifs, often woven with auspicious beasts to evoke travel and ascent. Chengdu's silk was so important that the Han appointed a Brocade Officer there — hence the name Brocade City.",
    },
  },
  {
    id: "wedding",
    customer: { zh: "第二位客人：办喜事的人家", en: "Second customer: a family planning a wedding" },
    request: {
      zh: "「家里要办喜事了。想要成双成对的意头，颜色嘛，一定要喜庆！」",
      en: "“We're preparing a wedding. We want something that comes in pairs — and the colour must be festive!”",
    },
    want: { motif: "bird", palette: "cinnabar" },
    hint: {
      zh: "「成双成对」说的是对鸟，「喜庆」说的是朱砂红。",
      en: "“In pairs” points to paired birds; “festive” points to cinnabar red.",
    },
    delight: {
      zh: "对鸟成双，朱砂映喜。新人见了一定喜欢。",
      en: "Paired birds and festive red — the couple will love it.",
    },
    note: {
      zh: "汉锦里对鸟、对兽常常成对出现，取和合之意。朱砂是矿物颜料，红色在喜庆场合历来受偏爱。",
      en: "Paired birds and beasts appear throughout Han brocade as emblems of union. Cinnabar is a mineral pigment, and red has long been the colour of celebration.",
    },
  },
  {
    id: "stars",
    customer: { zh: "第三位客人：远行归来的商队", en: "Third customer: a caravan home from the road" },
    request: {
      zh: "「走了一趟西域，平安回来，想织一段有星有光的锦，讨个吉利。颜色要沉稳，像玉一样。」",
      en: "“We're back safe from the Western Regions and want a brocade full of stars and light, for luck. The colour should be steady — like jade.”",
    },
    want: { motif: "star", palette: "jade" },
    hint: {
      zh: "「有星有光」是星纹，「像玉一样」是青玉色。",
      en: "“Stars and light” means the star motif; “like jade” means the jade colour.",
    },
    delight: {
      zh: "星纹朗朗，青玉沉稳。一路平安，就是最好的吉利。",
      en: "Bright stars, steady jade. A safe return is the best luck of all.",
    },
    note: {
      zh: "尼雅遗址出土的汉代「五星出东方利中国」锦，把星象与吉祥文字直接织进锦里，是蜀锦技艺与丝路往来的实物证据。",
      en: "The Han brocade unearthed at Niya, woven with the words “Five stars rise in the east, benefitting China”, carries stars and auspicious text in the cloth itself — material evidence of brocade craft and Silk Road exchange.",
    },
  },
];

export function commissionStatus(
  commission: Commission,
  motif: AjinMotif,
  paletteId: string,
): { motifOk: boolean; paletteOk: boolean; ready: boolean } {
  const motifOk = motif === commission.want.motif;
  const paletteOk = paletteId === commission.want.palette;
  return { motifOk, paletteOk, ready: motifOk && paletteOk };
}

export const AJIN_FINALE = {
  title: { zh: "三段锦，都交付了", en: "Three lengths of brocade, delivered" },
  takeaway: {
    zh: "你刚刚做的是锦院里最日常也最重要的事：听懂人要什么，再把心意织进纹样和丝色里。阿锦是虚构人物，但蜀锦、锦官城和这些纹样都是真的。",
    en: "You've just done the weaving house's most everyday and most important work: hear what someone means, then weave it into motif and colour. A-Jin is fictional; Shu brocade, the Brocade City and these motifs are real.",
  },
};
