// 由 data/site.json 自动生成，请勿手改。修改后运行：python3 scripts/build_data.py
window.SITE_DATA = {
  "_说明": "本文件是站点唯一需要维护的清单：studio 为工作室信息，apps 为应用列表。页面 index.html 通过同目录的 site.js 读取（site.js 由本文件自动生成，请勿手改 site.js）。",
  "schemaVersion": 1,
  "defaultLocale": "zh-Hans",
  "supportedLocales": [
    "zh-Hans",
    "en"
  ],
  "_多语言说明": "首页支持简体中文和英文切换，默认 zh-Hans。右上角下拉框切换语言，选择记在浏览器本地。文案按语言代码存放；缺少某种语言时回退到 defaultLocale。",
  "studio": {
    "name": {
      "zh-Hans": "woqinaid app team",
      "en": "woqinaid app team"
    },
    "slogan": {
      "zh-Hans": "认真做好每一款应用",
      "en": "Made with care, every app"
    },
    "intro": {
      "zh-Hans": "我们做实用的应用，每一款都围绕用户切身需求来做。你可以在这里查看这些应用，以及它们的介绍和支持信息。",
      "en": "We make practical apps, and each one is built around what users actually need. Here you can browse these apps, along with their introductions and support information."
    },
    "contactEmail": "woqinaid@126.com",
    "_联系邮箱说明": "这一个邮箱同时是开发者邮箱、App Store Connect 账号邮箱、页面联系人邮箱和 GitHub 账号邮箱。须经用户确认后再填写；留空时页面显示占位文字。也可写在本地凭据 config/asc.credentials.json 的 accountEmail，同步时复制到这里。",
    "appStoreDeveloperUrl": ""
  },
  "ui": {
    "zh-Hans": {
      "navApps": "应用",
      "navContact": "联系我们",
      "heroCtaExplore": "浏览应用",
      "heroCtaContact": "联系我们",
      "statApps": "款应用",
      "appsEyebrow": "我们的应用",
      "appsTitle": "应用一览",
      "cardCta": "查看详情",
      "exampleBadge": "示例",
      "beliefsEyebrow": "理念",
      "beliefsTitle": "我们在意的事",
      "contactEyebrow": "联系我们",
      "contactTitle": "有问题或建议？",
      "contactSubtitle": "欢迎通过邮件与我们联系。",
      "contactEmailPending": "联系邮箱待确认",
      "navBeliefs": "理念",
      "langLabel": "语言",
      "themeToggle": "切换深浅色"
    },
    "en": {
      "navApps": "Apps",
      "navBeliefs": "Beliefs",
      "navContact": "Contact",
      "heroCtaExplore": "Browse apps",
      "heroCtaContact": "Contact us",
      "statApps": "apps",
      "appsEyebrow": "Our apps",
      "appsTitle": "All apps",
      "cardCta": "View details",
      "exampleBadge": "Example",
      "beliefsEyebrow": "Beliefs",
      "beliefsTitle": "What we care about",
      "contactEyebrow": "Contact us",
      "contactTitle": "Questions or suggestions?",
      "contactSubtitle": "Feel free to email us.",
      "contactEmailPending": "Contact email pending",
      "langLabel": "Language",
      "themeToggle": "Toggle light and dark mode"
    }
  },
  "beliefs": [
    {
      "title": {
        "zh-Hans": "专注体验",
        "en": "Focus on experience"
      },
      "desc": {
        "zh-Hans": "把常用操作做顺手，打开就能完成要做的事。",
        "en": "Make everyday actions smooth, so you can finish what you came to do."
      }
    },
    {
      "title": {
        "zh-Hans": "简洁可靠",
        "en": "Simple and reliable"
      },
      "desc": {
        "zh-Hans": "界面保持清楚，功能按实际用途来做，不堆多余步骤。",
        "en": "Keep the interface clear, and build features around their actual purpose, without extra steps."
      }
    },
    {
      "title": {
        "zh-Hans": "持续改进",
        "en": "Keep improving"
      },
      "desc": {
        "zh-Hans": "根据使用中遇到的问题继续调整，让应用更好用。",
        "en": "Keep adjusting based on problems found in use, so the apps become easier to use."
      }
    }
  ],
  "sync": {
    "appStoreConnect": {
      "enabled": true,
      "status": "synced",
      "note": "由 scripts/sync_apps.py 执行：用本地凭据（config/asc.credentials.json，已 gitignore）调用 App Store Connect API 列出应用，再用公开 iTunes Lookup 补 mzstatic 图标链接和 App Store 页面链接，写回 apps。缺少凭据时不改动数据。",
      "credentialsFile": "config/asc.credentials.json",
      "lastSyncedAt": "2026-12-23T18:10:55-08:00"
    }
  },
  "apps": [
    {
      "id": "zdyxj",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#3b82f6",
        "to": "#6366f1"
      },
      "locales": {
        "zh-Hans": {
          "name": "自由水印相机-自定义可修改时间地点和工作水印",
          "tagline": "水印模版里面的内容支持任意修改",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6842402143",
      "bundleId": "zyl.com.zdyxj",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/72/c0/e1/72c0e1c2-67f4-c849-63c8-1da93f70601f/AppIcon-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E8%87%AA%E7%94%B1%E6%B0%B4%E5%8D%B0%E7%9B%B8%E6%9C%BA-%E8%87%AA%E5%AE%9A%E4%B9%89%E5%8F%AF%E4%BF%AE%E6%94%B9%E6%97%B6%E9%97%B4%E5%9C%B0%E7%82%B9%E5%92%8C%E5%B7%A5%E4%BD%9C%E6%B0%B4%E5%8D%B0/id6842402143?uo=4",
      "order": 1,
      "siteUrl": "zdyxj/"
    },
    {
      "id": "gqxx",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#f59e0b",
        "to": "#ef4444"
      },
      "locales": {
        "zh-Hans": {
          "name": "电子琴模拟-手机钢琴键盘模拟器",
          "tagline": "海量钢琴练习和歌曲，学习弹虚拟钢琴模拟器！",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6817311473",
      "bundleId": "zhouyl.dian.gqxx",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f7/d0/0e/f7d00e43-87f3-4d40-549b-c2a9f1ce7d5b/AppIcon-1x_U007ephone-0-1-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E7%94%B5%E5%AD%90%E7%90%B4%E6%A8%A1%E6%8B%9F-%E6%89%8B%E6%9C%BA%E9%92%A2%E7%90%B4%E9%94%AE%E7%9B%98%E6%A8%A1%E6%8B%9F%E5%99%A8/id6817311473?uo=4",
      "order": 2,
      "siteUrl": "gqxx/"
    },
    {
      "id": "qgzs",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#10b981",
        "to": "#0ea5e9"
      },
      "locales": {
        "zh-Hans": {
          "name": "抢购秒表-抢购秒杀助手",
          "tagline": "准点时间抢购秒杀提醒",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6830115474",
      "bundleId": "zyl.dian.qgzs",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/1b/67/43/1b674342-12b8-97a6-2ef7-ffd27afb57b9/AppIcon-0-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E6%8A%A2%E8%B4%AD%E7%A7%92%E8%A1%A8-%E6%8A%A2%E8%B4%AD%E7%A7%92%E6%9D%80%E5%8A%A9%E6%89%8B/id6830115474?uo=4",
      "order": 3,
      "siteUrl": "qgzs/"
    },
    {
      "id": "transfer",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans",
        "zh-Hant"
      ],
      "accent": {
        "from": "#8b5cf6",
        "to": "#ec4899"
      },
      "locales": {
        "zh-Hans": {
          "name": "手机搬家 - 一键换机助手",
          "tagline": "数据迁移专家，换机必备助手",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "1542037175",
      "bundleId": "lightning.fast.transfer",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/3c/49/ca/3c49ca60-264b-3913-5edc-2402a840d107/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E6%89%8B%E6%9C%BA%E6%90%AC%E5%AE%B6-%E4%B8%80%E9%94%AE%E6%8D%A2%E6%9C%BA%E5%8A%A9%E6%89%8B/id1542037175?uo=4",
      "order": 4,
      "siteUrl": "transfer/"
    },
    {
      "id": "fenby",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#0ea5e9",
        "to": "#14b8a6"
      },
      "locales": {
        "zh-Hans": {
          "name": "噪音检测仪-精准实时检测",
          "tagline": "噪音检测，取证维权，频谱分析",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6814701132",
      "bundleId": "zyl.dian.fenby",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/09/2c/72/092c729b-6a6f-1f10-11ec-7a565c3cc794/AppIcon-0-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E5%99%AA%E9%9F%B3%E6%A3%80%E6%B5%8B%E4%BB%AA-%E7%B2%BE%E5%87%86%E5%AE%9E%E6%97%B6%E6%A3%80%E6%B5%8B/id6814701132?uo=4",
      "order": 5,
      "siteUrl": "fenby/"
    }
  ]
};
