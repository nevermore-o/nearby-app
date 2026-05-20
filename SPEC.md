# 邻遇APP - 技术规格说明

## 项目结构

```
nearby-app/
├── App.js                    # 主入口 + 路由 + Tab导航
├── app.json                 # Expo配置
├── package.json             # 依赖声明
├── babel.config.js        # Babel配置
├── assets/               # 静态资源
└── screens/             # 页面组件
    ├── SplashScreen.js       # 启动页
    ├── LoginScreen.js       # 登录页
    ├── RegisterScreen.js   # 注册完善页
    ├── HomeScreen.js      # 首页 Tab
    ├── NearbyScreen.js    # 附近 Tab
    ├── CommunityScreen.js # 社群 Tab
    ├── TradeScreen.js   # 易物 Tab
    └── ProfileScreen.js  # 我的 Tab
```

## 技术栈

- **框架**: Expo SDK 52
- **语言**: React Native 0.76.5
- **导航**: @react-navigation/native + bottom-tabs
- **状态**: React hooks (useState, useEffect)

## 运行方式

```bash
cd nearby-app
npm install
npx expo start
```

## 主题色

- 主色(青绿): #00BFA5
- 次色(暖橘): #FF8A65
- 背景: #F5F5F5
- 文字: #212121
- 灰色: #9E9E9E

## 功能映射

| 设计文档 | 页面组件 |
|---------|----------|
| 启动页 | SplashScreen.js |
| 登录页 | LoginScreen.js |
| 注册完善页 | RegisterScreen.js |
| 首页Tab | HomeScreen.js |
| 附近Tab | NearbyScreen.js |
| 社群Tab | CommunityScreen.js |
| 易物Tab | TradeScreen.js |
| 我的Tab | ProfileScreen.js |