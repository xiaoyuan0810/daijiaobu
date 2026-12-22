// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: blue; icon-glyph: sf:wand.and.stars;
let url = "https://oiiuy.uxgzs.icu/appstore";
let req = new Request(url);
let data = await req.loadJSON();

const rules = {
  "游戏": ["游戏", "game", "小马宝莉", "噩梦", "战争", "兄弟", "坦克"],
  "影音": ["视频", "短剧", "音乐", "直播", "韩剧", "影视", "YouTube", "哔哩哔哩"],
  "工具": ["工具", "计算", "笔记", "专注", "英语", "学堂", "车工", "提词器", "天气", "相机", "滤镜"],
  "插件": ["插件", "多开", "微信", "字体", "注入", "官替", "微商", "破解"]
};

function guessCategory(name, desc) {
  let text = (name + " " + desc).toLowerCase();
  for (let cat in rules) {
    for (let kw of rules[cat]) {
      if (text.includes(kw.toLowerCase())) return cat;
    }
  }
  return "应用"; // 未命中关键词的统一归为“应用”
}

(data.apps || []).forEach(app => {
  let cat = guessCategory(app.name || "", app.versionDescription || "");
  // 关键步骤：直接在原名前加上分类前缀
  app.name = `【${cat}】` + (app.name || "");
  // 同时保留 category 字段（虽然全能签不认，但无害）
  app.category = cat;
});

let fm = FileManager.iCloud();
let path = fm.documentsDirectory() + "/classified_source.json";
fm.writeString(path, JSON.stringify(data, null, 2));
console.log("名称前缀已添加，文件已保存：" + path);