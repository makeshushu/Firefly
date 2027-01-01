import type { ProfileConfig } from "../types/profileConfig";

export const profileConfig: ProfileConfig = {
	// 头像（public 目录下的 SVG，不参与构建优化）
	avatar: "/assets/images/avatar.svg",

	// 名字
	name: "朱大伟",

	// 个人签名
	bio: "写代码，也写生活。",

	// 链接配置
	// 已经预装的图标集：fa7-brands，fa7-regular，fa7-solid，material-symbols，simple-icons
	// 访问 https://icones.js.org/ 获取图标代码
	links: [
		{
			name: "GitHub",
			icon: "fa7-brands:github",
			url: "https://github.com/makeshushu",
			showName: false,
		},
		{
			name: "Email",
			icon: "fa7-solid:envelope",
			url: "mailto:278945145@qq.com",
			showName: false,
		},
		{
			name: "RSS",
			icon: "fa7-solid:rss",
			url: "/rss/",
			showName: false,
		},
	],
};
