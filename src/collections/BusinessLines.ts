import type { CollectionConfig } from "payload";

export const BusinessLines: CollectionConfig = {
  slug: "business-lines",
  labels: { singular: "业务线", plural: "业务线" },
  admin: {
    useAsTitle: "name",
    group: "内容管理",
    defaultColumns: ["name", "order", "updatedAt"],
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
      name: "name",
      type: "text",
      label: "业务名称",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      label: "URL 标识",
      required: true,
      unique: true,
      admin: {
        description: "例如: weak-current, geo-traffic, ai-digital",
      },
    },
    {
      name: "icon",
      type: "upload",
      label: "业务图标",
      relationTo: "media",
    },
    {
      name: "subtitle",
      type: "text",
      label: "一句话描述",
      required: true,
    },
    {
      name: "heroImage",
      type: "upload",
      label: "页面首图",
      relationTo: "media",
    },
    {
      name: "overview",
      type: "richText",
      label: "业务概述",
    },
    {
      name: "serviceModules",
      type: "array",
      label: "服务子模块",
      fields: [
        {
          name: "name",
          type: "text",
          label: "模块名称",
          required: true,
        },
        {
          name: "description",
          type: "textarea",
          label: "模块描述",
        },
        {
          name: "icon",
          type: "upload",
          label: "模块图标",
          relationTo: "media",
        },
      ],
    },
    {
      name: "serviceProcess",
      type: "array",
      label: "服务流程",
      fields: [
        {
          name: "step",
          type: "text",
          label: "步骤名称",
          required: true,
        },
        {
          name: "description",
          type: "textarea",
          label: "步骤说明",
        },
      ],
    },
    {
      name: "adaptScenarios",
      type: "array",
      label: "适配场景",
      fields: [
        {
          name: "scenario",
          type: "text",
          label: "场景名称",
          required: true,
        },
        {
          name: "description",
          type: "textarea",
          label: "场景说明",
        },
      ],
    },
    {
      name: "relatedCases",
      type: "relationship",
      label: "关联案例",
      relationTo: "cases",
      hasMany: true,
    },
    {
      name: "order",
      type: "number",
      label: "排序",
      defaultValue: 0,
    },
  ],
};
