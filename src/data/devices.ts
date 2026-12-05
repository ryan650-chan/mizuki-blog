// 设备数据配置文件

export interface Device {
	name: string;
	image: string;
	specs: string;
	description: string;
	link: string;
}

// 设备类别类型，支持品牌和自定义类别
export type DeviceCategory = Record<string, Device[]> & {
	自定义?: Device[];
};

export const devicesData: DeviceCategory = {
	手机: [
		{
			name: "realme 真我 GT5 Pro",
			image: "/images/device/realme-gt5-pro.webp",
			specs: "骁龙 8 Gen 3 · 100W 闪充",
			description: "主力机，拍照、通勤、打游戏都靠它。",
			link: "https://www.realme.com/cn/realme-gt-5-pro",
		},
	],
	电脑: [
		{
			name: "Alienware m15 R7",
			image: "/images/device/alienware-m15r7.webp",
			specs: "15 英寸 · RTX 30 系",
			description: "打游戏和折腾项目的性能本，就是背着有点沉。",
			link: "https://www.dell.com/zh-cn/shop/alienware-m15-r7-amd-gaming-laptop/spd/alienware-m15-r7-amd-gaming-laptop",
		},
	],
	平板: [
		{
			name: "OPPO Pad 3 Pro",
			image: "/images/device/oppo-pad-3-pro.webp",
			specs: "12.1 英寸 · 3K 144Hz",
			description: "看剧、记笔记、当电脑的第二块屏幕。",
			link: "https://www.oppo.com/cn/tablets/",
		},
	],
	穿戴: [
		{
			name: "小米手环 8 Pro",
			image: "/images/device/mi-band8pro.webp",
			specs: "1.74 英寸 AMOLED · 14 天续航",
			description: "看通知、记步数，睡觉也戴着。",
			link: "https://www.mi.com/band8pro",
		},
	],
	音频: [
		{
			name: "OPPO Enco Free4",
			image: "/images/device/oppo-enco-free4.webp",
			specs: "真无线 · 主动降噪",
			description: "通勤路上和写代码时的降噪耳机。",
			link: "https://www.oppo.com/cn/headphones/",
		},
		{
			name: "迈从 G9 Pro",
			image: "/images/device/mchose-g9pro.webp",
			specs: "头戴式 · 7.1 声道",
			description: "打游戏用的头戴耳机，麦克风可拆。",
			link: "https://www.mchose.com.cn/",
		},
	],
	外设: [
		{
			name: "SANC G72 Max",
			image: "/images/device/sanc-g72max.webp",
			specs: "27 英寸 · 2K 高刷",
			description: "主显示器，桌面 C 位。",
			link: "http://www.sanctech.com/cn/liquid-crystal-display/760838",
		},
		{
			name: "ATK 蜻蜓 A9",
			image: "/images/device/atk-a9.webp",
			specs: "无线 · 轻量化",
			description: "轻、跟手，打 FPS 很稳。",
			link: "https://www.atkgear.com.cn/mouse/atk-a9",
		},
		{
			name: "迈从 ACE60",
			image: "/images/device/mchose-ace60.webp",
			specs: "60% 配列 · 磁轴",
			description: "小尺寸磁轴键盘，敲代码和打游戏都顺手。",
			link: "https://www.maicong.cn/product/ace60",
		},
	],
};
