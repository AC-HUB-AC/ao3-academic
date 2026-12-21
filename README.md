# 学术档案馆 · AO3 Academic

**简体中文** · [English](README.en.md)

一份给[谷歌学术](https://scholar.google.com/)和[中国知网](https://www.cnki.net/)的桌面浏览器主题。灵感来自 [AO3](https://archiveofourown.org/) 默认皮肤，用深红导航栏、衬线标题、灰色细边框和白底还原档案馆的阅读风格。

## 安装

1. 从 [Tampermonkey 官网](https://www.tampermonkey.net/index.php?locale=zh) 安装油猴扩展。Chrome / Edge 用户请在扩展详情中开启「允许用户脚本」。找不到该选项时，请参阅[官方权限说明](https://www.tampermonkey.net/faq.php?locale=zh&q=Q209)。
2. 在 GitHub 打开 [ao3-academic.user.js](ao3-academic.user.js)，点击右上角的 **Raw**。
3. 在油猴页面点击 **安装**，刷新谷歌学术或知网。两个网站只需安装一次。

如果只看到代码，复制完整脚本，点击油猴图标 → 新建脚本，选中全部默认内容并替换，按 Ctrl+S 保存。已下载的脚本也可以用文本编辑器打开后按此方法安装。

从旧版升级时，请先在 Stylus 中停用同名主题。想恢复原貌时，在油猴管理面板中关闭 **AO3 Academic · 学术档案馆**，再刷新页面。

## 首页预览

### 谷歌学术

![谷歌学术的深红导航栏、书本图标与搜索框](google.png)

### 中国知网

![知网的检索框、检索方式与文献类型选项](cnki.png)

## 适用范围

- 谷歌学术主站及部分地区域名的首页、搜索结果。知网主站首页及 kns.cnki.net 的检索列表、部分文献详情。学校代理域名未包含在内。
- 预览截取自 Chrome 加载的首页静态副本。两站首页均已检查搜索框输入。结果列表只用本地样例验证，知网详情页尚未实测。
- 脚本仅通过 GM_addStyle 添加内嵌样式和书本图标，不读取检索词，也不发送网络请求。

遇到错位或文字看不清时，欢迎在 Issues 提供浏览器版本、页面路径和截图。请先遮住账号、学校和检索词等隐私信息。
