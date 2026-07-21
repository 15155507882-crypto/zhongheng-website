import type { CollectionConfig } from "payload";

export const Pages: CollectionConfig = {
  slug: "pages",
  labels: { singular: "页面内容", plural: "页面内容" },
  admin: {
    useAsTitle: "title",
    group: "内容管理",
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) =>
      user?.role === "admin" || user?.role === "operator",
    update: ({ req: { user } }) =>
      user?.role === "admin" || user?.role === "operator",
    delete: ({ req: { user } }) => user?.role === "admin",
  },
  fields: [
    {
      name: "title",
      type: "text",
      label: "页面标题",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      label: "URL 路径",
      required: true,
      unique: true,
      admin: {
        description: "例如: about, business/weak-current",
      },
    },
    {
      name: "sections",
      type: "blocks",
      label: "页面内容区块",
      blocks: [
        {
          slug: "hero",
          labels: { singular: "Hero 横幅", plural: "Hero 横幅" },
          fields: [
            {
              name: "title",
              type: "text",
              label: "主标题",
              required: true,
            },
            {
              name: "subtitle",
              type: "textarea",
              label: "副标题",
            },
            {
              name: "backgroundImage",
              type: "upload",
              label: "背景图",
              relationTo: "media",
            },
            {
              name: "ctaText",
              type: "text",
              label: "按钮文字",
            },
            {
              name: "ctaLink",
              type: "text",
              label: "按钮链接",
            },
          ],
        },
        {
          slug: "textBlock",
          labels: { singular: "文本区块", plural: "文本区块" },
          fields: [
            {
              name: "title",
              type: "text",
              label: "标题",
            },
            {
              name: "content",
              type: "richText",
              label: "内容",
              required: true,
            },
          ],
        },
        {
          slug: "imageGallery",
          labels: { singular: "图片画廊", plural: "图片画廊" },
          fields: [
            {
              name: "title",
              type: "text",
              label: "标题",
            },
            {
              name: "images",
              type: "array",
              label: "图片",
              fields: [
                {
                  name: "image",
                  type: "upload",
                  label: "图片",
                  relationTo: "media",
                  required: true,
                },
                {
                  name: "caption",
                  type: "text",
                  label: "说明",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "isPublished",
      type: "checkbox",
      label: "发布",
      defaultValue: true,
    },
    {
      name: "updatedAt",
      type: "date",
      label: "更新时间",
      admin: {
        readOnly: true,
      },
	      hooks: {
	        beforeChange: [
	          ({ data }) => {
	            if (data) {
	              data.updatedAt = new Date().toISOString();
	            }
	            return data;
	          },
	        ],
	      },
    },
  ],
};
