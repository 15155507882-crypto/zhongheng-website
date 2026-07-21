import type { GlobalConfig } from "payload";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "站点设置",
  access: {
    read: () => true, // Public read
    update: ({ req: { user } }) => user?.role === "admin",
  },
  admin: {
    group: "站点管理",
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "品牌信息",
          fields: [
            { name: "siteName", type: "text", label: "网站名称", required: true, defaultValue: "安徽中恒蜂创技术有限公司" },
            {
              name: "logo",
              type: "upload",
              label: "网站 Logo（亮色）",
              relationTo: "media",
            },
            {
              name: "logoDark",
              type: "upload",
              label: "网站 Logo（暗色）",
              relationTo: "media",
            },
            {
              name: "favicon",
              type: "upload",
              label: "浏览器图标",
              relationTo: "media",
            },
            {
              name: "companyName",
              type: "text",
              label: "公司全称",
              required: true,
              defaultValue: "安徽中恒蜂创技术有限公司",
            },
            {
              name: "tagline",
              type: "text",
              label: "品牌标语",
              defaultValue:
                "智能数字化落地 · AI 全域流量 · 弱电工程集成",
            },
          ],
        },
        {
          label: "联系方式",
          fields: [
            { name: "companyAddr", type: "textarea", label: "公司地址" },
            { name: "companyEmail", type: "text", label: "企业邮箱" },
            {
              name: "wechatQrCode",
              type: "upload",
              label: "微信客服二维码",
              relationTo: "media",
            },
            {
              name: "wechatId",
              type: "text",
              label: "微信号",
            },
            {
              name: "serviceHotline",
              type: "text",
              label: "7×24 服务热线",
            },
          ],
        },
        {
          label: "服务区域",
          fields: [
            {
              name: "serviceCities",
              type: "array",
              label: "服务覆盖城市",
              fields: [
                {
                  name: "city",
                  type: "text",
                  label: "城市名称",
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: "备案信息",
          fields: [
            { name: "icpBeian", type: "text", label: "ICP 备案号" },
            { name: "copyright", type: "text", label: "版权信息" },
          ],
        },
        {
          label: "关于我们内容",
          fields: [
            { name: "aboutTitle", type: "text", label: "页面标题", defaultValue: "关于我们" },
            { name: "aboutSubtitle", type: "text", label: "副标题" },
            { name: "aboutIntro", type: "richText", label: "公司简介（正文）" },
            { name: "aboutHistory", type: "array", label: "发展历程", fields: [
              { name: "year", type: "text", label: "年份", required: true },
              { name: "event", type: "textarea", label: "事件", required: true },
            ]},
          ],
        },
        {
          label: "联系我们内容",
          fields: [
            { name: "contactTitle", type: "text", label: "页面标题", defaultValue: "联系我们" },
            { name: "contactSubtitle", type: "text", label: "副标题" },
            { name: "contactPhone", type: "text", label: "联系电话" },
            { name: "contactEmail", type: "text", label: "联系邮箱" },
            { name: "contactAddr", type: "textarea", label: "详细地址" },
            { name: "contactWechatQr", type: "upload", label: "微信二维码", relationTo: "media" },
          ],
        },
      ],
    },
  ],
};
