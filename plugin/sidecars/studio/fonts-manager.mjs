/**
 * Modular Font Manager for Antigravity UI Studio (Group 2)
 * - Curated installed system font catalogs (Fontiran Text, Famous FA, Famous EN, Code)
 * - Cross-platform system font detection (Windows registry, macOS/Linux fc-list + folder fallback)
 * - Custom font upload/remove/storage with safe path validation and TTF/OTF family name parsing
 */

import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { basename, join } from 'node:path';
import { homedir } from 'node:os';

export const FONT_FORMAT_BY_EXT = {
  ttf: { format: 'truetype', mime: 'font/ttf' },
  otf: { format: 'opentype', mime: 'font/otf' },
  woff: { format: 'woff', mime: 'font/woff' },
  woff2: { format: 'woff2', mime: 'font/woff2' },
};

const MAX_FONT_BYTES = 20 * 1024 * 1024;
const CACHE_TTL_MS = 300000;

export const FONTIRAN_TEXT_CATALOG = [
  // Sans
  { fa: 'ایران‌سنس X', en: 'IRANSansX', cat: 'سنس', families: ['IRANSansX', 'IRANSansXFaNum'], match: /^iransansx(?:[\s_-]|$)/i },
  { fa: 'ایران‌سنس', en: 'IRANSans', cat: 'سنس', families: ['IRANSans', 'IRANSansFaNum'], match: /^iransans(?:[\s_-]|$)(?!x|dn)/i },
  { fa: 'ایران‌یکان X', en: 'IRANYekanX', cat: 'سنس', families: ['IRANYekanX', 'IRANYekanXFaNum'], match: /^iranyekanx(?:[\s_-]|$)/i },
  { fa: 'ایران‌یکان', en: 'IRANYekan', cat: 'سنس', families: ['IRANYekan', 'IRANYekanFN'], match: /^iranyekan(?:[\s_-]|$)(?!x)/i },
  { fa: 'دانا', en: 'Dana', cat: 'سنس', families: ['Dana', 'DanaFaNum', 'Dana-FaNum'], match: /^dana(?:[\s_-]|$)/i },
  { fa: 'انجمن', en: 'Anjoman', cat: 'سنس', families: ['Anjoman', 'Anjoman Max'], match: /^anjoman(?:[\s_-]|$)/i },
  { fa: 'راوی', en: 'Ravi', cat: 'سنس', families: ['Ravi', 'Ravi FaNum'], match: /^ravi(?:[\s_-]|$)/i },
  { fa: 'نورا', en: 'Noora', cat: 'سنس', families: ['Noora', 'Noora FaNum'], match: /^noora(?:[\s_-]|$)/i },
  { fa: 'شور', en: 'Shoor', cat: 'سنس', families: ['Shoor', 'Shoor FaNum'], match: /^shoor(?:[\s_-]|$)/i },
  { fa: 'پلاک', en: 'Pelak', cat: 'سنس', families: ['Pelak', 'Pelak FA'], match: /^pelak(?:[\s_-]|$)/i },
  { fa: 'دال', en: 'Daal', cat: 'سنس', families: ['Daal'], match: /^daal(?:[\s_-]|$)/i },
  { fa: 'بن', en: 'Bon', cat: 'سنس', families: ['bon', 'Bon'], match: /^bon(?:[\s_-]|$)(?!yan|us|d)/i },
  { fa: 'کمند', en: 'Kamand', cat: 'سنس', families: ['Kamand'], match: /^kamand(?:[\s_-]|$)/i },
  { fa: 'رواق', en: 'Ravagh', cat: 'سنس', families: ['Ravagh', 'Ravagh Fa Num'], match: /^ravagh(?:[\s_-]|$)/i },
  { fa: 'اکران', en: 'Ekraan', cat: 'سنس', families: ['Ekraan'], match: /^ekraan(?:[\s_-]|$)/i },
  { fa: 'نارنگی', en: 'Narengi', cat: 'سنس', families: ['Narengi'], match: /^narengi(?:[\s_-]|$)/i },
  { fa: 'تجرید', en: 'Tajrid', cat: 'سنس', families: ['Tajrid'], match: /^tajrid(?:[\s_-]|$)/i },

  // Geometric
  { fa: 'یکان‌بخ', en: 'Yekan Bakh', cat: 'هندسی', families: ['Yekan Bakh', 'Yekan Bakh FaNum', 'YekanBakh'], match: /^yekan[\s_-]*bakh/i },
  { fa: 'پیدا', en: 'Peyda', cat: 'هندسی', families: ['Peyda', 'PeydaFaNum'], match: /^peyda(?:[\s_-]|$)/i },
  { fa: 'کلمه', en: 'Kalameh', cat: 'هندسی', families: ['Kalameh', 'KalamehFaNum'], match: /^kalameh(?:[\s_-]|$)/i },
  { fa: 'مربع', en: 'Morabba', cat: 'هندسی', families: ['Morabba'], match: /^morabba(?:[\s_-]|$)/i },
  { fa: 'مدام', en: 'Modam', cat: 'هندسی', families: ['Modam', 'ModamFaNum'], match: /^modam(?:[\s_-]|$)/i },
  { fa: 'رخ', en: 'Rokh', cat: 'هندسی', families: ['Rokh', 'RokhFaNum'], match: /^rokh(?:[\s_-]|$)/i },
  { fa: 'کوک', en: 'Kook', cat: 'هندسی', families: ['Kook'], match: /^kook(?:[\s_-]|$)/i },
  { fa: 'لحظه', en: 'Lahzeh', cat: 'هندسی', families: ['Lahzeh', 'Lahzeh-FaNum'], match: /^lahzeh(?:[\s_-]|$)/i },
  { fa: 'امکان', en: 'Emkan', cat: 'هندسی', families: ['Emkan'], match: /^emkan(?:[\s_-]|$)/i },
  { fa: 'بنیان', en: 'Bonyan', cat: 'هندسی', families: ['Bonyan'], match: /^bonyan(?:[\s_-]|$)/i },

  // Naskh
  { fa: 'آهنگ', en: 'Ahang', cat: 'نسخ', families: ['Ahang'], match: /^ahang(?:[\s_-]|$)/i },
  { fa: 'ابر', en: 'Abar', cat: 'نسخ', families: ['Abar Low', 'Abar Mid', 'Abar High'], match: /^abar[\s_-]+(?:low|mid|high)/i },
  { fa: 'فرهنگ', en: 'Farhang', cat: 'نسخ', families: ['Farhang', 'Farhang2'], match: /^farhang2?(?:[\s_-]|$)/i },
  { fa: 'دیباج', en: 'Dibaj', cat: 'نسخ', families: ['Dibaj', 'Dibaj FaNum', 'Dibaj FA'], match: /^dibaj(?:[\s_-]|$)/i },
  { fa: 'کهربا', en: 'Kahroba', cat: 'نسخ', families: ['Kahroba RG', 'Kahroba'], match: /^kahroba(?:\s|$)/i },
  { fa: 'دامون', en: 'Damoon', cat: 'نسخ', families: ['DAMOON', 'DAMOONFANUM'], match: /^damoon(?:[\s_-]|$)/i },
  { fa: 'شازده', en: 'Shazdeh', cat: 'نسخ', families: ['Shazde'], match: /^shazde(?:h)?(?:[\s_-]|$)/i },
  { fa: 'آن On', en: 'On', cat: 'نسخ', families: ['On'], match: /^on[\s_-]+(?:regular|normal|medium|light|bold|semibold|black)/i },
  { fa: 'درویش', en: 'Darvish', cat: 'نسخ', families: ['Darvish'], match: /^darvish(?:[\s_-]|$)/i },
  { fa: 'گذار', en: 'Gozaar', cat: 'نسخ', families: ['Gozaar'], match: /^gozaar(?:[\s_-]|$)/i },
  { fa: 'بنیاد کودک', en: 'Bonyade Koodak', cat: 'نسخ', families: ['Bonyade Koodak', 'Bonyade Koodak Koochak'], match: /^bonyade?\s*koodak/i },
  { fa: 'سمیر', en: 'Samir', cat: 'نسخ', families: ['Samir'], match: /^samir(?:[\s_-]|$)/i },
  { fa: 'وندا', en: 'Vanda', cat: 'نسخ', families: ['Vanda', 'VandaFanum'], match: /^vanda(?:[\s_-]|$)/i },
  { fa: 'آریا', en: 'Aria', cat: 'نسخ', families: ['Aria'], match: /^aria(?:[\s_-]|$)/i },
  { fa: 'تحریر', en: 'Tahrir', cat: 'نسخ', families: ['Tahrir'], match: /^tahrir(?:[\s_-]|$)/i },
  { fa: 'ایران شارپ', en: 'IRANSharp', cat: 'نسخ', families: ['IRANSharp', 'IRANSharp(FaNum)'], match: /^iransharp(?:[\s_-]|\(|$)/i },
  { fa: 'ژرف', en: 'Zharf', cat: 'نسخ', families: ['Zharf'], match: /^zharf(?:[\s_-]|$)/i },
  { fa: 'شهرزاد', en: 'Shahrzad', cat: 'نسخ', families: ['Shahrzad'], match: /^shahrzad(?:[\s_-]|$)/i },
  { fa: 'شمس', en: 'Shams', cat: 'نسخ', families: ['Shams'], match: /^shams(?:[\s_-]|$)/i },
  { fa: 'نوزده', en: 'Nouzdah', cat: 'نسخ', families: ['Nouzdah'], match: /^nouzdah(?:[\s_-]|$)/i },
  { fa: 'سمرقند', en: 'Samarkand', cat: 'نسخ', families: ['Samarkand'], match: /^samar[qk]and(?:[\s_-]|$)/i },

  // Handwriting
  { fa: 'ایران‌سنس دست‌نویس', en: 'IRANSansDN', cat: 'دست‌نویس', families: ['IRANSansDN', 'IRANSansDNFaNum'], match: /^iransansdn/i },
  { fa: 'سپیدار', en: 'Sepidar', cat: 'دست‌نویس', families: ['Sepidar'], match: /^sepidar(?:[\s_-]|$)/i },
  { fa: 'برنا', en: 'Borna', cat: 'دست‌نویس', families: ['Borna'], match: /^borna(?:[\s_-]|$)/i },
  { fa: 'پفک', en: 'Pofak', cat: 'دست‌نویس', families: ['Pofak'], match: /^pofak(?:[\s_-]|$)/i },
  { fa: 'لیانا', en: 'Liana', cat: 'دست‌نویس', families: ['Liana'], match: /^liana(?:[\s_-]|$)/i },
  { fa: 'مانلی', en: 'Maneli', cat: 'دست‌نویس', families: ['Maneli'], match: /^maneli(?:[\s_-]|$)/i },
  { fa: 'هیلدا', en: 'Hilda', cat: 'دست‌نویس', families: ['Hilda'], match: /^hilda(?:[\s_-]|$)/i },
  { fa: 'گوهر', en: 'Gohar', cat: 'دست‌نویس', families: ['Gohar'], match: /^gohar(?:[\s_-]|$)/i },
  { fa: 'لبخند', en: 'Labkhand', cat: 'دست‌نویس', families: ['Labkhand'], match: /^labkhand(?:[\s_-]|$)/i },
  { fa: 'هایکو', en: 'Haiku', cat: 'دست‌نویس', families: ['Haiku'], match: /^haiku(?:[\s_-]|$)/i },
  { fa: 'حمیده ساعیان', en: 'HamidehSaeian', cat: 'دست‌نویس', families: ['ME HamidehSaeian'], match: /hamideh\s*saeian/i },
  { fa: 'اژدر', en: 'Azhdar', cat: 'دست‌نویس', families: ['Azhdar'], match: /^azhdar(?:[\s_-]|$)/i },
];

export const FAMOUS_FA_TEXT_CATALOG = [
  { fa: 'ساحل', en: 'Sahel', families: ['Sahel'], match: /^sahel(?:[\s_-]|$)/i },
  { fa: 'شبنم', en: 'Shabnam', families: ['Shabnam'], match: /^shabnam(?:[\s_-]|$)/i },
  { fa: 'صمیم', en: 'Samim', families: ['Samim'], match: /^samim(?:[\s_-]|$)/i },
  { fa: 'گندم', en: 'Gandom', families: ['Gandom'], match: /^gandom(?:[\s_-]|$)/i },
  { fa: 'پرستو', en: 'Parastoo', families: ['Parastoo'], match: /^parastoo(?:[\s_-]|$)/i },
  { fa: 'استعداد', en: 'Estedad', families: ['Estedad'], match: /^estedad(?:[\s_-]|$)/i },
  { fa: 'میخک', en: 'Mikhak', families: ['Mikhak'], match: /^mikhak(?:[\s_-]|$)/i },
  { fa: 'ری', en: 'Ray', families: ['Ray'], match: /^ray(?:[\s_-]|$)/i },
  { fa: 'دبی', en: 'Dubai', families: ['Dubai'], match: /^dubai(?:[\s_-]|$)/i },
  { fa: 'کایرو', en: 'Cairo', families: ['Cairo'], match: /^cairo(?:[\s_-]|$)/i },
  { fa: 'تجوال', en: 'Tajawal', families: ['Tajawal'], match: /^tajawal(?:[\s_-]|$)/i },
  { fa: 'تاهوما', en: 'Tahoma', families: ['Tahoma'], match: /^tahoma$/i },
  { fa: 'بی نازنین', en: 'B Nazanin', families: ['B Nazanin'], match: /^b\s*nazanin$/i },
  { fa: 'بی میترا', en: 'B Mitra', families: ['B Mitra'], match: /^b\s*mitra$/i },
  { fa: 'بی رویا', en: 'B Roya', families: ['B Roya'], match: /^b\s*roya$/i },
  { fa: 'بی زر', en: 'B Zar', families: ['B Zar'], match: /^b\s*zar$/i },
  { fa: 'بی لوتوس', en: 'B Lotus', families: ['B Lotus'], match: /^b\s*lotus$/i },
  { fa: 'بی یکان', en: 'B Yekan', families: ['B Yekan'], match: /^b\s*yekan$/i },
  { fa: 'بی ترافیک', en: 'B Traffic', families: ['B Traffic'], match: /^b\s*traffic$/i },
  { fa: 'بی بدر', en: 'B Badr', families: ['B Badr'], match: /^b\s*badr$/i },
];

export const FAMOUS_EN_TEXT_CATALOG = [
  { name: 'Segoe UI', match: /^segoe\s*ui$/i },
  { name: 'Geist', match: /^geist(?:[\s_-]|$)(?!\s*mono)/i },
  { name: 'DM Sans', match: /^dm\s*sans(?:[\s_-]|$)/i },
  { name: 'Open Sans', match: /^open\s*sans(?:[\s_-]|$)/i },
  { name: 'Source Sans Pro', match: /^source\s*sans\s*(?:3|pro)(?:[\s_-]|$)/i },
  { name: 'IBM Plex Sans', match: /^ibm\s*plex\s*sans(?:[\s_-]|$)(?!\s*arabic)/i },
  { name: 'Lato', match: /^lato(?:[\s_-]|$)/i },
  { name: 'Nunito', match: /^nunito(?:[\s_-]|$)/i },
  { name: 'Poppins', match: /^poppins(?:[\s_-]|$)/i },
  { name: 'Manrope', match: /^manrope(?:[\s_-]|$)/i },
  { name: 'Work Sans', match: /^work\s*sans(?:[\s_-]|$)/i },
  { name: 'Ubuntu', match: /^ubuntu(?:[\s_-]|$)(?!\s*mono)/i },
  { name: 'Montserrat', match: /^montserrat(?:[\s_-]|$)/i },
  { name: 'Arial', match: /^arial$/i },
  { name: 'Calibri', match: /^calibri$/i },
  { name: 'Georgia', match: /^georgia$/i },
];

export const FAMOUS_CODE_CATALOG = [
  { name: 'Consolas', match: /^consolas$/i },
  { name: 'Source Code Pro', match: /^source\s*code\s*pro(?:[\s_-]|$)/i },
  { name: 'IBM Plex Mono', match: /^ibm\s*plex\s*mono(?:[\s_-]|$)/i },
  { name: 'Cascadia Code', match: /^cascadia\s*code(?:[\s_-]|$)/i },
  { name: 'Cascadia Mono', match: /^cascadia\s*mono(?:[\s_-]|$)/i },
  { name: 'Geist Mono', match: /^geist\s*mono(?:[\s_-]|$)/i },
  { name: 'Ubuntu Mono', match: /^ubuntu\s*mono(?:[\s_-]|$)/i },
];

export function parseFontFamilyFromBuffer(buf) {
  try {
    if (!buf || buf.length < 12) return null;
    const tag = buf.readUInt32BE(0);
    let tableDirOff = 12;
    if (tag === 0x74746366) {
      if (buf.length < 16) return null;
      tableDirOff = buf.readUInt32BE(12);
    } else if (tag !== 0x00010000 && tag !== 0x4F54544F && tag !== 0x74727565) {
      return null;
    }
    if (tableDirOff + 12 > buf.length) return null;
    const numTables = buf.readUInt16BE(tableDirOff + 4);
    let nameOff = 0;
    for (let i = 0; i < numTables; i++) {
      const rec = tableDirOff + 12 + i * 16;
      if (rec + 16 > buf.length) return null;
      if (buf.toString('ascii', rec, rec + 4) === 'name') {
        nameOff = buf.readUInt32BE(rec + 8);
        break;
      }
    }
    if (!nameOff || nameOff + 6 > buf.length) return null;
    const count = buf.readUInt16BE(nameOff + 2);
    const stringStorage = nameOff + buf.readUInt16BE(nameOff + 4);
    let win = null;
    let mac = null;
    for (let i = 0; i < count; i++) {
      const rec = nameOff + 6 + i * 12;
      if (rec + 12 > buf.length) break;
      const platform = buf.readUInt16BE(rec);
      const nameID = buf.readUInt16BE(rec + 6);
      if (nameID !== 1) continue;
      const len = buf.readUInt16BE(rec + 8);
      const so = buf.readUInt16BE(rec + 10);
      if (stringStorage + so + len > buf.length) continue;
      const raw = buf.subarray(stringStorage + so, stringStorage + so + len);
      if (platform === 3 && !win) {
        const swapped = Buffer.from(raw);
        for (let j = 0; j + 1 < swapped.length; j += 2) {
          const t = swapped[j];
          swapped[j] = swapped[j + 1];
          swapped[j + 1] = t;
        }
        win = swapped.toString('utf16le');
      } else if (platform === 1 && !mac) {
        mac = raw.toString('latin1');
      }
    }
    return ((win || mac || '').replace(/[\u0000-\u001f]/g, '').trim()) || null;
  } catch (_) {
    return null;
  }
}

let systemFontsCache = null;
let systemFontsCachedAt = 0;
let curatedFontsCache = null;
let curatedFontsCachedAt = 0;

function scanFontDirs(dirs, names) {
  for (const dir of dirs) {
    try {
      if (!existsSync(dir)) continue;
      for (const entry of readdirSync(dir)) {
        if (!/\.(ttf|otf|ttc)$/i.test(entry)) continue;
        const clean = entry
          .replace(/\.(ttf|otf|ttc)$/i, '')
          .replace(/[-_]+/g, ' ')
          .replace(/\s+(Thin|UltraLight|ExtraLight|Light|Regular|Normal|Medium|SemiBold|DemiBold|Bold|ExtraBold|UltraBold|Black|Heavy|Italic)$/i, '')
          .trim();
        if (clean && !/[?\uFFFD]/.test(clean)) names.add(clean);
      }
    } catch (_) {}
  }
}

function readFcListFamilies(names) {
  try {
    const out = execFileSync('fc-list', [':', 'family'], {
      encoding: 'utf8',
      windowsHide: true,
      timeout: 4000,
    });
    for (const line of out.split(/\r?\n/)) {
      for (const part of line.split(',')) {
        const name = part.trim();
        if (name && !/[?\uFFFD]/.test(name)) names.add(name);
      }
    }
    return true;
  } catch (_) {
    return false;
  }
}

export function getSystemFonts(forceRefresh = false) {
  if (!forceRefresh && systemFontsCache && Date.now() - systemFontsCachedAt < CACHE_TTL_MS) {
    return systemFontsCache;
  }
  const names = new Set();

  if (process.platform === 'win32') {
    const keys = [
      'HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Fonts',
      'HKCU\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Fonts',
    ];
    for (const key of keys) {
      try {
        const out = execFileSync('reg.exe', ['query', key], {
          encoding: 'utf8',
          windowsHide: true,
          timeout: 4000,
        });
        const re = /^\s+(.+?)\s+REG_SZ\s+/gm;
        let m;
        while ((m = re.exec(out)) !== null) {
          let name = m[1].trim();
          name = name.replace(/\s*\((TrueType|OpenType|All res|TrueType variable|OpenType variable)\)\s*$/i, '').trim();
          if (!name || /[?\uFFFD]/.test(name)) continue;
          names.add(name);
        }
      } catch (_) {}
    }
  } else if (process.platform === 'darwin') {
    const ok = readFcListFamilies(names);
    if (!ok || names.size === 0) {
      scanFontDirs([
        '/System/Library/Fonts',
        '/Library/Fonts',
        join(homedir(), 'Library', 'Fonts'),
      ], names);
    }
  } else {
    const ok = readFcListFamilies(names);
    if (!ok || names.size === 0) {
      scanFontDirs([
        '/usr/share/fonts',
        '/usr/local/share/fonts',
        join(homedir(), '.local', 'share', 'fonts'),
        join(homedir(), '.fonts'),
      ], names);
    }
  }

  systemFontsCache = Array.from(names).sort((a, b) => a.localeCompare(b));
  systemFontsCachedAt = Date.now();
  return systemFontsCache;
}

export function getCuratedInstalledFonts(forceRefresh = false) {
  if (!forceRefresh && curatedFontsCache && Date.now() - curatedFontsCachedAt < CACHE_TTL_MS) {
    return curatedFontsCache;
  }
  const sys = getSystemFonts(forceRefresh);
  const sysLower = new Set(sys.map((s) => s.toLowerCase()));
  const hasPrefix = (fam) => {
    const fl = fam.toLowerCase();
    if (sysLower.has(fl)) return true;
    return sys.some((s) => {
      const sl = s.toLowerCase();
      return sl === fl || sl.startsWith(fl + ' ') || sl.startsWith(fl + '-') || sl.startsWith(fl + '(');
    });
  };
  const pickList = (catalog) => {
    const out = [];
    for (const entry of catalog) {
      if (!sys.some((s) => entry.match.test(s))) continue;
      let chosen = entry.families.find((fam) => hasPrefix(fam)) || null;
      if (!chosen) {
        const first = sys.find((s) => entry.match.test(s));
        if (!first) continue;
        chosen = first.replace(/\s+(Thin|UltraLight|ExtraLight|Light|Regular|Normal|Medium|SemiBold|DemiBold|Bold|ExtraBold|UltraBold|Black|Heavy|Italic|VF)$/i, '').trim() || first;
      }
      out.push({ value: chosen, fa: entry.fa, en: entry.en, cat: entry.cat || 'معروف' });
    }
    return out;
  };
  curatedFontsCache = {
    fontiranText: pickList(FONTIRAN_TEXT_CATALOG),
    famousFa: pickList(FAMOUS_FA_TEXT_CATALOG),
    famousEn: FAMOUS_EN_TEXT_CATALOG.filter((e) => sys.some((s) => e.match.test(s))).map((e) => e.name),
    famousCode: FAMOUS_CODE_CATALOG.filter((e) => sys.some((s) => e.match.test(s))).map((e) => e.name),
  };
  curatedFontsCachedAt = Date.now();
  return curatedFontsCache;
}

export function createCustomFontStore(baseDir) {
  const customFontsDir = join(baseDir, 'custom-fonts');
  const manifestPath = join(baseDir, 'custom-fonts.json');
  const customFonts = {};

  function safeFontPath(file) {
    const safeName = basename(String(file || ''));
    if (!safeName || safeName === '.' || safeName === '..') return null;
    return join(customFontsDir, safeName);
  }

  function saveManifest() {
    const manifest = Object.entries(customFonts).map(([name, f]) => ({
      name,
      file: f.file,
      ext: f.ext,
    }));
    writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');
  }

  function load() {
    try {
      if (!existsSync(manifestPath)) return customFonts;
      const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
      for (const item of Array.isArray(manifest) ? manifest : []) {
        try {
          if (!item?.name || !item?.file) continue;
          const fp = safeFontPath(item.file);
          if (!fp || !existsSync(fp)) continue;
          const ext = String(item.ext || '').toLowerCase();
          const meta = FONT_FORMAT_BY_EXT[ext] || FONT_FORMAT_BY_EXT.woff2;
          customFonts[item.name] = {
            b64: readFileSync(fp).toString('base64'),
            format: meta.format,
            mime: meta.mime,
            ext,
            file: basename(item.file),
          };
        } catch (_) {}
      }
    } catch (_) {}
    return customFonts;
  }

  function list() {
    return Object.entries(customFonts).map(([name, f]) => ({ name, ext: f.ext }));
  }

  function get(name) {
    return customFonts[name] || null;
  }

  function add({ ext, dataB64, fileName }, bundledFonts = {}) {
    const cleanExt = String(ext || '').toLowerCase();
    const meta = FONT_FORMAT_BY_EXT[cleanExt];
    if (!meta) throw new Error('Unsupported format. Use ttf, otf, woff or woff2.');
    if (!dataB64 || typeof dataB64 !== 'string') throw new Error('Missing font data.');
    const buf = Buffer.from(dataB64, 'base64');
    if (buf.length < 100) throw new Error('Font file is empty or invalid.');
    if (buf.length > MAX_FONT_BYTES) throw new Error('Font file too large (max 20 MB).');
    const safeOrigName = basename(String(fileName || ('font.' + cleanExt)));
    let name = (cleanExt === 'ttf' || cleanExt === 'otf') ? parseFontFamilyFromBuffer(buf) : null;
    if (!name) name = safeOrigName.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim() || 'Custom Font';
    if (bundledFonts[name]) name = name + ' Custom';
    mkdirSync(customFontsDir, { recursive: true });
    const safeFile = 'font-' + Date.now() + '.' + cleanExt;
    writeFileSync(join(customFontsDir, safeFile), buf);
    const prev = customFonts[name];
    if (prev && prev.file && prev.file !== safeFile) {
      const prevPath = safeFontPath(prev.file);
      if (prevPath) {
        try { unlinkSync(prevPath); } catch (_) {}
      }
    }
    customFonts[name] = {
      b64: buf.toString('base64'),
      format: meta.format,
      mime: meta.mime,
      ext: cleanExt,
      file: safeFile,
    };
    saveManifest();
    return { ok: true, name, ext: cleanExt };
  }

  function remove(name) {
    const cleanName = String(name || '');
    const f = customFonts[cleanName];
    if (!f) throw new Error('Custom font not found.');
    const fp = safeFontPath(f.file);
    if (fp) {
      try { unlinkSync(fp); } catch (_) {}
    }
    delete customFonts[cleanName];
    saveManifest();
    return { ok: true };
  }

  load();

  return {
    customFonts,
    load,
    list,
    get,
    add,
    remove,
  };
}
