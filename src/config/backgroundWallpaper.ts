import type { BackgroundWallpaperConfig } from "@/types/backgroundWallpaper";

export const backgroundWallpaper: BackgroundWallpaperConfig = {
	// 壁纸模式："banner" 横幅壁纸，"fullscreen" 全屏壁纸，"overlay" 覆盖透明，"none" 纯色背景无壁纸
	mode: "banner",
	// 背景视频播放关闭
	playerEnable: false,
	// 壁纸图片（public 目录下的 SVG，深蓝夜空与群山）
	src: {
		desktop: "/wallpapers/banner-desktop.svg",
		mobile: "/wallpapers/banner-mobile.svg",
	},
	// 横幅壁纸和全屏壁纸共享配置
	common: {
		// 壁纸遮罩暗度
		dimOpacity: 0.25,
		// 主页横幅文字
		homeText: {
			enable: true,
			title: "朱大伟的博客",
			titleSize: "4.5rem",
			subtitle: [
				"写代码，也写生活。",
				"记录技术，也记录思考。",
				"保持热爱，持续生长。",
			],
			subtitleSize: "1.5rem",
			typewriter: {
				enable: true,
				speed: 100,
				deleteSpeed: 50,
				pauseTime: 2000,
			},
			linksEnable: true,
			links: [
				{
					name: "GitHub",
					icon: "fa7-brands:github",
					url: "https://github.com/makeshushu",
					showName: true,
				},
				{
					name: "RSS",
					icon: "fa7-solid:rss",
					url: "/rss/",
				},
			],
		},
		// 壁纸轮播
		carousel: {
			enable: false,
			interval: 5000,
			transitionEffect: "fade",
		},
		// 水波纹动画关闭，保持干净利落的观感
		waves: {
			enable: {
				desktop: false,
				mobile: false,
			},
		},
		// 渐变过渡效果
		gradient: {
			enable: {
				desktop: true,
				mobile: true,
			},
			height: "10%",
		},
	},
	// Banner模式特有配置
	banner: {
		position: "center",
		postInfo: {
			mode: "description",
		},
		navbar: {
			transparentMode: "semi",
			blur: 12,
		},
	},
	// 覆盖透明覆盖模式特有配置
	overlay: {
		zIndex: -1,
		opacity: 0.8,
		blur: 10,
		cardOpacity: 0.6,
	},
	// 全屏壁纸模式特有配置
	fullscreen: {
		layout: "classic",
		position: "center",
		navbar: {
			transparentMode: "semifull",
			blur: 12,
		},
		blurRamp: {
			enable: {
				desktop: true,
				mobile: true,
			},
		},
	},
};
