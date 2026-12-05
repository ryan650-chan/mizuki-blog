// 友情链接数据配置

export interface FriendItem {
	id: number;
	title: string;
	imgurl: string;
	desc: string;
	siteurl: string;
	tags: string[];
}

// 友情链接数据
export const friendsData: FriendItem[] = [
	{
		id: 1,
		title: "trainain 的小站",
		imgurl: "/images/friends/trainain.webp",
		desc: "作品集 · 随笔 · 分享柜",
		siteurl: "https://trainain.site/",
		tags: ["个人站"],
	},
];

export function getShuffledFriendsList(): FriendItem[] {
	return [...friendsData].sort(() => Math.random() - 0.5);
}
