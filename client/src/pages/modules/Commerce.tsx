import ProductPage from "@/components/ProductPage";
import {
  CreditCard,
  Package,
  ShoppingCart,
  Store,
  Tag,
} from "lucide-react";

export default function Commerce() {
  return (
    <ProductPage
      category="Commerce"
      categoryColor="#EC4899"
      title="Commerce"
      subtitle="Sell Anywhere, Manage Everything"
      description="Launch and scale your e-commerce operations with a powerful headless commerce engine. Manage products, orders, and customers across all channels from a single unified platform."
      heroImage="/images/modules/commerce_hero.png"
      heroImageAlt="Commerce Module Dashboard"
      heroVideo="/videos/modules/commerce_demo.mp4"
      features={[
        {
          icon: Store,
          title: "Product Catalog",
          description:
            "Rich product management with variants, attributes, categories, and digital assets.",
        },
        {
          icon: ShoppingCart,
          title: "Order Management",
          description:
            "Unified order processing across all channels with automated fulfillment workflows.",
        },
        {
          icon: CreditCard,
          title: "Payment Processing",
          description:
            "Integrated payment gateways with support for multiple currencies and payment methods.",
        },
        {
          icon: Tag,
          title: "Promotions",
          description:
            "Flexible discount rules, coupon codes, and promotional campaigns.",
        },
        {
          icon: Package,
          title: "Fulfillment",
          description:
            "Integrated shipping with carrier rate shopping and automated tracking updates.",
        },
      ]}
      benefits={[
        "Headless architecture",
        "Multi-channel selling",
        "Real-time inventory sync",
        "Customer segmentation",
        "Abandoned cart recovery",
        "Analytics & reporting",
      ]}
      poweredBy="Saleor"
      integrations={[
        "ERPNext Core",
        "Stripe",
        "PayPal",
        "Shopify",
        "Amazon",
        "Shipping Carriers",
      ]}
      prevModule={{ name: "Assets", href: "/modules/assets" }}
      nextModule={{ name: "Cinema", href: "/industry/cinema" }}
      ctaTitle="Launch Your Store"
      ctaDescription="Start selling online with a powerful, flexible e-commerce platform."
    />
  );
}
