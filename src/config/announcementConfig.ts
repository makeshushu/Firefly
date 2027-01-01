import type { AnnouncementConfig } from "../types/announcementConfig";

export const announcementConfig: AnnouncementConfig = {
	// 公告标题
	title: "公告",

	// 公告内容
	content: "欢迎来到朱大伟的博客，这里记录我的技术笔记与生活随想。",

	// 是否允许用户关闭公告
	closable: true,

	link: {
		// 启用链接
		enable: true,
		// 链接文本
		text: "查看详情",
		// 链接 URL
		url: "/posts/gonggao/",
		// 内部链接
		external: false,
	},
};
