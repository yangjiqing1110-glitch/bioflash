#!/usr/bin/env node
/**
 * Generate Chinese reference names for the 886 glossary terms.
 *
 * Usage: node scripts/translate_terms.mjs
 *
 * Google's isolated-term translations are useful as a starting point but often
 * choose the wrong sense for biology (e.g. "host" or "translocon"). Every term
 * whose raw machine gloss was unnatural or incorrect is overridden below.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCRIPTS = path.join(ROOT, 'scripts');
const GLOSSARY = path.join(SCRIPTS, 'glossary.json');
const JSON_OUT = path.join(SCRIPTS, 'terms-zh.json');
const JS_OUT = path.join(ROOT, 'terms-zh.js');
const API = 'https://clients5.google.com/translate_a/t';
const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const BATCH_SIZE = 60;

const OVERRIDES = {
  t003: '5′ 帽（m⁷G）与加帽',
  t004: '核糖体 A、P、E 位点',
  t005: 'ABC 转运蛋白',
  t009: 'Ac/Ds 系统',
  t010: '无中心粒雌性减数分裂、huoMTOCs',
  t013: '作用光谱（紫外线诱变）',
  t017: '活性位点',
  t020: '黏着连接',
  t024: '气溶胶',
  t027: '聚集；聚集体',
  t031: '全或无反应与分级反应',
  t032: '变构效应；别构效应',
  t034: '可变多聚腺苷酸化',
  t035: '可变启动子使用',
  t037: 'Alu 元件',
  t038: '氨酰化（tRNA 荷载）',
  t045: '非整倍性',
  t046: '异配生殖',
  t050: '遗传早现',
  t057: '反向转运蛋白；反向共转运体',
  t064: '核酸适体',
  t065: '古人类基因渗入',
  t068: '无症状感染',
  t070: 'AU 富集元件（ARE）',
  t072: '自诱导物',
  t077: '自养生物与异养生物',
  t094: '二分裂',
  t095: '生物被膜与胞外聚合物（EPS）',
  t100: '二价体（四分体）',
  t101: '融合遗传',
  t104: '出芽',
  t109: '荚膜',
  t110: '货物与货物受体',
  t111: '病例定义',
  t120: '着丝粒蛋白 A（CENP-A）',
  t121: '着丝粒蛋白 B（CENP-B）',
  t126: 'c-FLIP（FLICE 抑制蛋白）',
  t127: '分子伴侣',
  t132: '趋化性（奔跑与翻滚）',
  t139: '染色体驱动蛋白',
  t145: '高尔基体的顺面与反面',
  t147: '高尔基体扁囊成熟',
  t148: '顺反子',
  t152: '共激活因子与共阻遏因子',
  t154: '球菌、杆菌、弧菌与螺旋菌',
  t158: '协同进化',
  t160: '黏连蛋白（cohesin）',
  t161: '黏连蛋白缺失',
  t162: '符合检测器',
  t164: '定植抵抗',
  t165: '组合调控',
  t167: '感受态',
  t180: '协同性',
  t182: '核心启动子',
  t183: '协同转运',
  t190: '交换与交叉',
  t191: '隐蔽雌性选择',
  t192: 'CTCF（CCCTC 结合因子）',
  t194: '累积文化',
  t201: '细胞质基质',
  t209: '降解子',
  t210: '缺失、重复、倒位、易位',
  t222: 'DNA 超螺旋与解环连',
  t228: '结构域',
  t233: '飞沫传播',
  t235: '菌群失调',
  t237: '外排',
  t241: 'ENCODE 项目（功能基因组百科全书）',
  t243: '内分泌信号传导',
  t245: '内源化',
  t250: '芽孢（内生孢子）',
  t252: '末端复制问题',
  t254: '增强子',
  t258: '流行病；流行',
  t279: '外显子化',
  t281: '表现度',
  t287: '致育因子（F）质粒',
  t288: '受精（作用）',
  t292: '适应度（相对繁殖成功率）',
  t294: '流式细胞术',
  t298: '污染物（媒介物）',
  t299: '奠基者效应',
  t302: 'FST（群体分化指数）',
  t305: 'G1、S、G2 与 M 期',
  t313: '基因敲低',
  t316: '世代时间',
  t332: 'GLUT4 转位',
  t337: '优质基因假说',
  t347: '单倍剂量不足',
  t348: '单倍剂量充足',
  t349: 'HapMap 计划与千人基因组计划',
  t359: '赫尔希–蔡斯实验',
  t366: '同配性别与异配性别',
  t372: 'Hox 基因共线性',
  t388: '印记控制中心（ICR）与印记缺陷',
  t389: '印记控制区（ICR）',
  t392: '广义适合度',
  t393: '不完全显性（中间型遗传）',
  t397: '诱导契合',
  t398: '诱导物',
  t399: '诱导物排斥',
  t400: '信息疫情',
  t401: '凋亡抑制蛋白（IAPs）',
  t403: '起始型与执行型半胱天冬酶',
  t409: '整合应激反应',
  t416: '内化与回收',
  t420: '内在无序区',
  t428: '邻分泌（接触依赖性）信号传导',
  t429: 'kcat（转换数；催化常数）',
  t430: '亲缘选择',
  t432: '驱动蛋白病',
  t438: '乳糖操纵子',
  t440: '片状伪足与丝状伪足',
  t447: '自由组合定律',
  t449: '分离定律',
  t451: '渗漏扫描',
  t457: 'LINE（长散在核元件）',
  t464: '基因座；位点',
  t467: '长新冠（新冠长期症状）',
  t475: '大沟与小沟',
  t481: '机械转导',
  t482: '中介体复合物',
  t489: '孟德尔一致性定律',
  t490: '单动粒双向附着（merotelic）',
  t523: '现代进化综合理论',
  t533: '兼职蛋白（多职蛋白）',
  t534: '形态发生素',
  t535: '嵌合现象',
  t538: 'mRNA 定位与局部翻译',
  t550: '负反馈与正反馈',
  t552: '幼态持续（neoteny）',
  t553: '亲属偏向（nepotism）',
  t557: '不分离',
  t561: 'Northern 印迹（RNA 印迹）',
  t563: '核纤层',
  t575: '细胞核',
  t577: '冈崎片段',
  t582: '同一健康（全健康）',
  t585: '操纵基因',
  t589: '复制起点许可',
  t594: 'P、F₁ 与 F₂ 代',
  t595: 'p53 蛋白（肿瘤抑制因子）',
  t597: '幼态持续（成体保留幼体特征）',
  t603: '核旁斑',
  t609: '系谱分析',
  t614: '中心粒周围物质（PCM）',
  t627: '光养生物与化养生物',
  t631: '先锋因子',
  t639: '多梳蛋白（Polycomb）',
  t644: '多线染色体与疏松区（puff）',
  t645: '种群瓶颈',
  t647: '正选择',
  t648: '正电荷向内规则',
  t651: '预先辟谣（对错误信息的预防性接种）',
  t652: '预起始复合物',
  t656: '初级与次级效应因子',
  t657: '初级与次级应答基因',
  t658: '引物',
  t661: '早熟发育（幼态持续）',
  t664: '前中期',
  t665: '启动子',
  t682: '庞氏表（棋盘法）',
  t691: 'Ran 循环',
  t701: '信号通路冗余',
  t703: '调控突变',
  t704: '重复扩增与遗传早现',
  t708: '复制时序',
  t716: '限制–修饰系统',
  t718: '逆转录基因',
  t733: '滚环（σ）与 θ 复制',
  t740: '第二信使',
  t741: '次级内共生（核形体、顶质体）',
  t750: '自私遗传元件',
  t755: '哨点监测网络',
  t758: 'SH2 结构域',
  t759: 'Shine–Dalgarno 序列（SD 序列）',
  t767: '信号串扰',
  t768: '沉默子',
  t771: 'SINE（短散在核元件）',
  t773: 'SNARE 蛋白（膜融合蛋白）',
  t775: '孤立 LTR',
  t779: '精子星体',
  t782: '溢出（跨宿主传播）',
  t783: '纺锤体组装检查点（SAC）',
  t788: '产孢与萌发',
  t791: '终止密码子丢失（通读）突变',
  t792: '停止转移序列与信号锚定序列',
  t796: '存活因子',
  t799: '同向转运蛋白',
  t800: '联会（减数分裂同源配对）',
  t810: '被膜（tegument）',
  t815: '系链（锚定）',
  t820: '拓扑发生序列',
  t828: '转化',
  t831: '易位子（转位子）',
  t837: '踏车动态',
  t843: '双组分信号系统',
  t844: '有性生殖的双重代价',
  t847: '反竞争性抑制',
  t849: '单向转运蛋白',
  t857: '载体',
  t858: '垂直传播',
  t859: '生存力与繁殖力选择',
  t861: '病毒嗜性（组织嗜性）',
  t870: '电压感受器',
  t878: 'X 射线衍射（照片 51）',
  t879: 'Y 连锁（全男性）遗传',
  t880: 'mRNA 定位密码（Zip code）',
  t881: '极化活性区与顶外胚层嵴（ZPA/AER）',
  t883: 'ZRS 增强子'
};

function sleep(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }

async function fetchBatch(terms) {
  const params = new URLSearchParams({ client: 'dict-chrome-ex', sl: 'en', tl: 'zh-CN' });
  for (const term of terms) params.append('q', term);
  let lastError;
  for (let attempt = 1; attempt <= 6; attempt += 1) {
    try {
      const response = await fetch(`${API}?${params.toString()}`, {
        headers: {
          'User-Agent': USER_AGENT,
          'Accept': 'application/json,text/plain,*/*',
          'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8'
        }
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data) || data.length !== terms.length) throw new Error(`Unexpected shape: ${Array.isArray(data) ? data.length : typeof data}`);
      for (const item of data) {
        if (typeof item !== 'string' || !item.trim()) throw new Error(`Empty/non-string translation: ${JSON.stringify(item)}`);
      }
      return data.map((item) => item.replace(/\s+/g, ' ').trim());
    } catch (error) {
      lastError = error;
      if (attempt === 6) break;
      await sleep(Math.min(30, 1.6 ** attempt) * 1000);
    }
  }
  throw new Error(`Term translation failed: ${lastError?.message || lastError}`);
}

async function main() {
  const glossary = JSON.parse(fs.readFileSync(GLOSSARY, 'utf8'));
  const terms = {};
  for (let start = 0; start < glossary.length; start += BATCH_SIZE) {
    const batch = glossary.slice(start, start + BATCH_SIZE);
    const raw = await fetchBatch(batch.map((entry) => entry.term));
    batch.forEach((entry, index) => { terms[entry.id] = raw[index]; });
    console.log(`  ${Math.min(glossary.length, start + batch.length)}/${glossary.length} raw term glosses`);
    await sleep(300);
  }
  Object.keys(OVERRIDES).forEach((id) => { terms[id] = OVERRIDES[id]; });
  const ordered = {};
  for (const entry of glossary) {
    const value = String(terms[entry.id] || '').replace(/\s+/g, ' ').trim();
    if (!value) throw new Error(`Missing term translation for ${entry.id}`);
    ordered[entry.id] = value;
  }
  const payload = {
    provider: 'Google Translate',
    sourceLanguage: 'en',
    targetLanguage: 'zh-CN',
    note: 'Chinese reference names for glossary terms. Raw Google term glosses with manual biology-context corrections for ambiguous or non-idiomatic entries.',
    generatedAt: new Date().toISOString(),
    count: Object.keys(ordered).length,
    overridden: Object.keys(OVERRIDES).length,
    terms: ordered
  };
  fs.writeFileSync(JSON_OUT, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  fs.writeFileSync(JS_OUT,
    '/* Generated by scripts/translate_terms.mjs. Chinese reference names for English glossary terms. */\n' +
    'window.BIOFLASH_TERM_TRANSLATIONS = ' + JSON.stringify(payload) + ';\n', 'utf8');
  console.log(`Wrote ${payload.count} term names (${payload.overridden} manual context corrections) to terms-zh.js and scripts/terms-zh.json`);
}

main().catch((error) => { console.error(error.stack || error); process.exit(1); });
