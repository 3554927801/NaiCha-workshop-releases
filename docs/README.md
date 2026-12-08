# 奶茶工坊官网

线上地址：

```text
https://3554927801.github.io/NaiCha-workshop-releases/
```

- `index.html`：官网首页
- `shop.html`：网页版选购，读取 Supabase 上架商品
- `assets/`：Logo 与图标
- `styles.css` / `app.js`：样式与交互

## 发布

官网静态文件发布在 `3554927801/naicha-workshop-releases` 仓库的 `docs/` 目录，GitHub Pages 从 `main /docs` 构建。

更新时把本目录内容同步到该仓库 `docs/`，提交后等待 Pages 构建。

商品价格与支付链接由开发台「贩卖机」维护，网页实时从 Supabase 读取。
