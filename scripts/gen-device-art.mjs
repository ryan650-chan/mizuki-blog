// 生成设备页插图（SVG）。运行时会把 9 张图写入 public/images/device/。
// 想换成实物照片时，直接用同名 .webp 覆盖 public/images/device/ 下的文件即可。
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = resolve(dirname(fileURLToPath(import.meta.url)), "../public/images/device");

const RIM = 'stroke="rgba(255,255,255,0.22)" stroke-width="1.5"';
const DARK = "#12151a";

function svg(w, h, body) {
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" fill="none">
<defs>
<linearGradient id="body" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#6a7385"/><stop offset="0.55" stop-color="#48505e"/><stop offset="1" stop-color="#2b313c"/>
</linearGradient>
<linearGradient id="metal" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#8d97a8"/><stop offset="0.5" stop-color="#c3cbd8"/><stop offset="1" stop-color="#79838f"/>
</linearGradient>
<linearGradient id="glare" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#ffffff" stop-opacity="0.14"/><stop offset="0.6" stop-color="#ffffff" stop-opacity="0"/>
</linearGradient>
</defs>
${body}
</svg>
`;
}

const art = {};

// 1. 手机
art["realme-gt5-pro"] = svg(
	360,
	640,
	`<rect x="30" y="18" width="300" height="604" rx="46" fill="url(#body)" ${RIM}/>
<rect x="44" y="32" width="272" height="576" rx="34" fill="${DARK}"/>
<rect x="44" y="32" width="272" height="576" rx="34" fill="url(#glare)"/>
<circle cx="180" cy="146" r="72" fill="#1b1f27" ${RIM}/>
<circle cx="152" cy="122" r="27" fill="#0b0d11" stroke="#39404e" stroke-width="3"/>
<circle cx="210" cy="168" r="18" fill="#0b0d11" stroke="#39404e" stroke-width="3"/>
<circle cx="208" cy="120" r="9" fill="#f6f1d6" opacity="0.85"/>
<rect x="328" y="176" width="6" height="56" rx="3" fill="#5a6373"/>
<rect x="150" y="596" width="60" height="4" rx="2" fill="#ffffff" opacity="0.18"/>`,
);

// 2. 笔记本
art["alienware-m15r7"] = svg(
	640,
	420,
	`<rect x="120" y="26" width="400" height="252" rx="12" fill="url(#body)" ${RIM}/>
<rect x="132" y="38" width="376" height="228" rx="6" fill="#0f1218"/>
<path d="M150 50 L300 50 L150 200 Z" fill="url(#glare)"/>
<path d="M140 268 L500 268 L560 292 L80 292 Z" fill="#242a33"/>
<path d="M90 292 L550 292 L600 352 L30 352 Z" fill="url(#body)" ${RIM}/>
<g opacity="1">
${[300, 314, 328, 342].map((y, i) => `<rect x="${110 + i * 4}" y="${y}" width="${420 - i * 8}" height="10" rx="5" fill="#586273"/>`).join("\n")}
</g>
<rect x="248" y="334" width="144" height="12" rx="6" fill="#6a7385"/>
<rect x="120" y="352" width="400" height="3" rx="1.5" fill="#7c9cff" opacity="0.55"/>`,
);

// 3. 平板
art["oppo-pad-3-pro"] = svg(
	700,
	520,
	`<rect x="40" y="40" width="600" height="400" rx="30" fill="url(#body)" ${RIM}/>
<rect x="56" y="56" width="568" height="368" rx="20" fill="${DARK}"/>
<rect x="56" y="56" width="568" height="368" rx="20" fill="url(#glare)"/>
<circle cx="340" cy="48" r="5" fill="#0b0d11"/>
<g transform="rotate(14 648 300)">
<rect x="636" y="150" width="20" height="280" rx="10" fill="url(#metal)"/>
<rect x="636" y="150" width="20" height="46" rx="10" fill="#3d4553"/>
</g>
<rect x="250" y="428" width="180" height="4" rx="2" fill="#ffffff" opacity="0.16"/>`,
);

// 4. 手环
art["mi-band8pro"] = svg(
	300,
	560,
	`<rect x="106" y="8" width="88" height="544" rx="44" fill="#3f4756" ${RIM}/>
<rect x="68" y="188" width="164" height="184" rx="46" fill="url(#body)" ${RIM}/>
<rect x="84" y="204" width="132" height="152" rx="34" fill="#0b0e13"/>
<rect x="96" y="216" width="108" height="128" rx="26" fill="#1b2331"/>
<rect x="120" y="252" width="60" height="6" rx="3" fill="#7c9cff" opacity="0.7"/>
<rect x="108" y="272" width="84" height="5" rx="2.5" fill="#ffffff" opacity="0.25"/>
<rect x="108" y="288" width="56" height="5" rx="2.5" fill="#ffffff" opacity="0.16"/>
<circle cx="150" cy="352" r="4" fill="#5a6373"/>`,
);

// 5. 耳机（真无线）
art["oppo-enco-free4"] = svg(
	520,
	440,
	`<rect x="150" y="150" width="220" height="252" rx="66" fill="url(#body)" ${RIM}/>
<path d="M150 252 H370" stroke="#12151a" stroke-width="3"/>
<circle cx="260" cy="200" r="5" fill="#7c9cff" opacity="0.8"/>
<g>
<circle cx="96" cy="196" r="26" fill="#5a6373" ${RIM}/>
<rect x="82" y="212" width="28" height="86" rx="14" fill="url(#metal)"/>
<rect x="88" y="222" width="4" height="34" rx="2" fill="#ffffff" opacity="0.45"/>
</g>
<g>
<circle cx="424" cy="196" r="26" fill="#5a6373" ${RIM}/>
<rect x="410" y="212" width="28" height="86" rx="14" fill="url(#metal)"/>
<rect x="416" y="222" width="4" height="34" rx="2" fill="#ffffff" opacity="0.45"/>
</g>`,
);

// 6. 显示器
art["sanc-g72max"] = svg(
	700,
	500,
	`<rect x="40" y="46" width="620" height="336" rx="14" fill="url(#body)" ${RIM}/>
<rect x="56" y="62" width="588" height="304" rx="6" fill="#0f1218"/>
<path d="M56 62 L340 62 L56 320 Z" fill="url(#glare)"/>
<rect x="56" y="330" width="588" height="5" rx="2.5" fill="#7c9cff" opacity="0.5"/>
<rect x="320" y="382" width="60" height="58" fill="#2f3540"/>
<rect x="210" y="440" width="280" height="18" rx="9" fill="#3a4150" ${RIM}/>
<rect x="330" y="200" width="90" height="4" rx="2" fill="#ffffff" opacity="0.12"/>`,
);

// 7. 鼠标
art["atk-a9"] = svg(
	400,
	560,
	`<path d="M200 56 C292 56 342 132 342 244 C342 396 294 504 200 504 C106 504 58 396 58 244 C58 132 108 56 200 56 Z" fill="url(#body)" ${RIM}/>
<path d="M200 78 V484" stroke="#12151a" stroke-width="3" opacity="0.7"/>
<rect x="182" y="112" width="36" height="66" rx="18" fill="#12151a" stroke="#5a6373" stroke-width="3"/>
<rect x="72" y="176" width="18" height="48" rx="9" fill="#525b6b"/>
<rect x="72" y="236" width="18" height="48" rx="9" fill="#525b6b"/>
<path d="M200 56 C292 56 342 132 342 244" stroke="#7c9cff" stroke-width="3" opacity="0.45"/>
<rect x="150" y="452" width="100" height="4" rx="2" fill="#ffffff" opacity="0.14"/>`,
);

// 8. 键盘
art["mchose-ace60"] = svg(
	700,
	300,
	`<rect x="30" y="56" width="640" height="190" rx="24" fill="url(#body)" ${RIM}/>
<g fill="#3d4553">
${[84, 114, 144, 174]
	.map(
		(y, r) =>
			Array.from({ length: 14 }, (_, c) => `<rect x="${52 + c * 43}" y="${y}" width="35" height="24" rx="6"/>`).join(""),
	)
	.join("\n")}
<rect x="52" y="204" width="60" height="24" rx="6"/>
<rect x="230" y="204" width="200" height="24" rx="6"/>
<rect x="450" y="204" width="60" height="24" rx="6"/>
</g>
<rect x="139" y="84" width="35" height="24" rx="6" fill="#7c9cff" opacity="0.85"/>
<rect x="30" y="240" width="640" height="4" rx="2" fill="#7c9cff" opacity="0.35"/>`,
);

// 9. 头戴耳机
art["mchose-g9pro"] = svg(
	560,
	560,
	`<path d="M118 320 C118 120 442 120 442 320" stroke="#4a5261" stroke-width="42" stroke-linecap="round"/>
<path d="M118 320 C118 160 442 160 442 320" stroke="#6a7385" stroke-width="10" stroke-linecap="round" opacity="0.6"/>
<rect x="74" y="286" width="96" height="190" rx="44" fill="url(#body)" ${RIM}/>
<rect x="92" y="304" width="60" height="154" rx="30" fill="#1b1f27"/>
<rect x="390" y="286" width="96" height="190" rx="44" fill="url(#body)" ${RIM}/>
<rect x="408" y="304" width="60" height="154" rx="30" fill="#1b1f27"/>
<path d="M470 430 C512 468 470 520 402 512" stroke="#3f4756" stroke-width="14" stroke-linecap="round"/>
<circle cx="398" cy="511" r="15" fill="#5a6373" ${RIM}/>
<rect x="240" y="470" width="80" height="6" rx="3" fill="#ffffff" opacity="0.12"/>`,
);

mkdirSync(OUT, { recursive: true });
for (const [name, content] of Object.entries(art)) {
	writeFileSync(resolve(OUT, `${name}.svg`), content);
	console.log(`wrote public/images/device/${name}.svg`);
}
