# 顺路 · 一键通勤

保存城市和单位地址，出门前看预计到达和天气，再点一次打开手机地图。适合每天去同一个地点的人。

默认界面是英文。顶部的 **EN / 中文** 可以随时切换，浏览器会记住语言和地址设置。点 **Listen**（中文界面为「播报」）可听预计到达时间、耗时、天气和降雨概率。播报跟随当前界面语言，使用手机浏览器的语音，可随时点 **Stop** 停止。

从主屏幕的 Shunlu 图标打开，通勤卡会同屏显示到达时间和天气。需要出发时再点 **Open directions**。点 **View details** 可展开路线示意、完整天气和起点信息。

**Commute pets** 可以领养猫咪、小狗和会飞的金鱼。喂食或陪玩累计三次，猫狗就会长大。幼犬饿了会喵叫，成猫饿了会汪叫。距离上次喂食 16 小时后宠物会饿。与宠物互动后，浏览器可以播放提醒，也可以点 **Call** 试听。每只宠物的成长和照顾记录保存在当前浏览器。

**English quick start.** Choose **Settings**, enter your city and work address, then choose a maps app. The home screen icon opens a compact card with weather and arrival time. Tap **Open directions** when you want to navigate, **Listen** to hear the summary, or **View details** for the full dashboard. Under **Commute pets**, adopt a cat, a dog, or a flying goldfish to feed and play with.

## 免费试用

1. 本地试用时，在项目根目录运行 `python3 -m http.server 8000`，然后用浏览器访问 `http://localhost:8000`。
2. 点 **Settings**，填写城市和单位地址。可点 **Find place** 确认大楼和入口，起点留空时使用设备定位。可选 Apple Maps、Google Maps、高德地图和百度地图。
3. 手机试用需要 HTTPS。将项目文件放到你自己的 GitHub 仓库，进入 **Settings → Pages → Deploy from a branch**，选择 **main / (root)**。打开 GitHub Pages 提供的链接。
4. iPhone 用 Safari 打开，点「分享 → 添加到主屏幕」，开启「作为 Web App 打开」。Android 用 Chrome 打开，点浏览器菜单里的「安装应用」或「添加到主屏幕」。首次定位时按手机提示授权即可。源码压缩包用于部署，手机通过网站链接安装。

喜欢苹果天气界面时，可以把 iPhone 自带的「天气」小组件放在 Shunlu 图标旁边。Shunlu 卡片里的天气数据来自 Open-Meteo，可直接用于通勤播报。[苹果天气小组件设置](https://support.apple.com/zh-cn/guide/iphone/iph8bf15cb61/ios)

基础试用无需账号或 API Key。页面打开时获取天气，停留在前台时每 10 分钟检查更新。驾车、步行和骑行的页面内 ETA 是路网估算。公交可设常用耗时，实时路线、换乘和路况由手机地图展示。地址服务无法确定坐标时，高德入口会打开单位地点搜索。优先填写大楼名或园区名，再选择地图候选。

首次打开会显示有明确标记的上海示例。配置后地址保存在当前浏览器。查询地址、路线和天气时，请求会发送到对应服务。离线时可打开已缓存的界面和设置，地图、天气和实时路线需要联网。

[GitHub Pages 设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [手机网页应用安装](https://web.dev/learn/pwa/installation-prompt)

## iPhone 一句话出发

这条快捷指令直接调用 iPhone 的地图与天气，无需先打开网页。设置一次后，可说「嘿 Siri，顺路去上班」，也可点主屏幕上的同名图标。第一次运行时允许定位及通知。

| 顺序 | 快捷指令动作 | 设置 |
| --- | --- | --- |
| 1 | 文本 | 填写城市和详细单位地址，例如「上海市浦东新区银城中路501号」。后面的步骤引用这一个文本变量。 |
| 2 | 获取旅行时间 | 起点选「当前位置」，终点选择第一步的文本变量，出行方式改成你常用的模式。 |
| 3 | 格式化日期 | 输入选择第二步输出「旅行时间」，点开该变量，把类型改为「日期」。格式选「自定」，输入 `HH:mm`。这会显示现在出发的预计到达时刻。 |
| 4 | 获取当前天气 | 选择「当前位置」。若更关心单位天气，将地点设置为单位。 |
| 5 | 显示通知 | 标题填「顺路去上班」。正文依次插入第三步的「格式化日期」、第二步的「旅行时间」及第四步的「天气状况」，组成「预计〔到达时间〕到达，约〔耗时〕。当前天气〔天气状况〕」。 |
| 5a | 朗读文本（选填） | 从通知正文引用同样的变量。英文播报可写成 `Estimated arrival: [Formatted Date]. Travel time: [Travel Time]. Weather: [Weather Conditions].`，然后选 English 语音。 |
| 6 | 显示路线 | 终点使用第一步的单位地址，地图选 Apple 地图，出行方式和第二步一致。地图打开路线后，根据手机提示开始导航。 |

从「快捷指令」右上角的 **+** 开始，按表添加动作。用英语唤醒 Siri 时，可将指令命名为 **My Work Commute**，之后说 “Hey Siri, My Work Commute.” 动作名称可能随 iOS 系统语言略有不同，也可以搜 *Get Travel Time*、*Get Current Weather*、*Speak Text*、*Show Directions*。如果只想最快打开路线，保留「文本」和「显示路线」两步即可。

[Apple 创建快捷指令](https://support.apple.com/zh-cn/guide/shortcuts/apd84c576f8c/ios) · [用 Siri 运行快捷指令](https://support.apple.com/zh-cn/guide/shortcuts/apd07c25bb38/ios) · [把快捷指令加到主屏幕](https://support.apple.com/zh-cn/guide/shortcuts/apd735880972/ios)

## 从试用到收费

1. **验证日常使用。** 先发免费体验链接给一小组自愿试用者，覆盖 iPhone、Android 和常见出行方式。记录完成首次导航需要多久，以及一周后还有多少人继续用。
2. **留着免费的一键通勤。** 把多地点、跨设备同步、到点出发提醒作为付费功能候选。等有人明确想为哪项功能付费后，再做账号和支付。
3. **收费版单独部署。** 用自己的域名和支持商业用途的托管。由服务端记录试用到期时间、验证支付回调和管理订阅权限。地图天气密钥留在服务端。GitHub Pages 可发布非商业演示，商业服务需要换托管。
4. **换商业服务配额。** 当前 Open-Meteo 公共接口为非商业试用。收费上线前使用商业方案、自建服务或已有商用授权的数据源。Photon 和 FOSSGIS 的公共演示端点用来试验，收费版要自建或替换。生产上线前核对地图服务许可与手机唤起行为。

本包交付的是静态免费试用版。付费计划、账号和付款属于下一阶段。

[GitHub Pages 使用限制](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features#pages) · [Open-Meteo 方案](https://open-meteo.com/en/pricing) · [FOSSGIS 路由服务](https://routing.openstreetmap.de/about.html) · [Photon](https://github.com/komoot/photon)

## GitHub 和版权

如果决定发布 MIT 许可，把随项目附带的 MIT 草案里的 `[版权所有人姓名或主体]` 换成你的真实姓名或公司主体，再将文件改名为 `LICENSE`。MIT 授权保留版权声明，也允许他人使用、修改和销售已开源的代码。你仍可经营自己的收费托管服务。开源授权覆盖的范围可选为公开的前端代码和说明，独立的后台、用户数据与密钥保存在私有仓库中。

[MIT 许可证](https://opensource.org/license/mit)

## 数据与素材

- 地点搜索用 Photon，路网估算用 FOSSGIS 的 OSRM，地图数据由 OpenStreetMap 贡献者提供。天气使用 Open-Meteo。
- `weather.jpg` 是用内置 imagegen 工具生成的街景，用作天气卡片图像。
- 宠物音效使用 Wikimedia Commons 的 CC0 录音，猫叫为 George Miquilena，狗叫为 Edo.pt2。[猫叫原录音](https://commons.wikimedia.org/wiki/File:Maullido_de_gata_hembra_joven.ogg) · [狗叫原录音](https://commons.wikimedia.org/wiki/File:Ladrido_perro.ogg)

<details>
<summary>街景生成提示词</summary>

Use case: photorealistic-natural. Asset type: a portrait-oriented photo background inside a Chinese morning commute dashboard's weather card, cropped to a 4:5 card. Create a tasteful editorial architecture photograph: a serene contemporary Shanghai street early on a sunny spring morning, glass-clad mid-rise offices with a subtle bronze grid and pale stone facade filling the right third, mature sycamore trees with airy foliage left and lower edges, clean sidewalk and a tiny distant silhouette of a commuter from behind near the bottom. The buildings are recognizable as a modern East Asian business district but no landmarks, no logos. Bright, open pale blue-green sky in upper center and upper left, warm diffuse light, deep cool forest green shadows in lower half. Natural film grain, subtly muted evergreen, teal and honey palette, refined understated travel editorial, elegant vertical vanishing lines, street-level 35mm lens. Lower left should have deep green shadows to hold white interface text. Photorealistic, no drawn outlines, no letterforms, no signage, no infographic elements, no text, no watermarks.

</details>
