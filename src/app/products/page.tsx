import type { Metadata } from "next";
import Products from "../../components/Products";

export const metadata: Metadata = {
  title: "Products · Gautam | Course, kits and docs for app makers",
  description: "Everything I sell: a course on shipping mobile apps with Claude Code, 1:1 calls, kits and the docs pass.",
  alternates: { canonical: "/products/" },
};

export default function ProductsPage() {
  return <Products />;
}
