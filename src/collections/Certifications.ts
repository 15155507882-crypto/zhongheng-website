import type { CollectionConfig } from "payload";

export const Certifications: CollectionConfig = {
  slug: "certifications",
  labels: { singular: "资质证书", plural: "资质证书" },
  admin: {
    useAsTitle: "name",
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
      name: "name",
      type: "text",
      label: "证书名称",
      required: true,
    },
    {
      name: "image",
      type: "upload",
      label: "证书图片",
      relationTo: "media",
      required: true,
    },
    {
      name: "issueDate",
      type: "date",
      label: "颁发日期",
    },
    {
      name: "issuer",
      type: "text",
      label: "颁发机构",
    },
    {
      name: "description",
      type: "textarea",
      label: "说明",
    },
  ],
};
