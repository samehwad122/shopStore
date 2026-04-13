import { useSelector } from "react-redux";
import { useEffect } from "react";

function GoogleShoppingMeta() {
  const products = useSelector((state) => state.products.items);

  useEffect(() => {
    const existingScript = document.getElementById("google-shopping-jsonld");
    if (existingScript) existingScript.remove();

    if (products.length === 0) return;

    const structuredData = products.map((product) => ({
      "@context": "https://schema.org/",
      "@type": "Product",
      name: product.name,
      image: product.img,
      description: `${product.name} - ${product.cat}`,
      category: product.cat,
      color: product.color,
      offers: {
        "@type": "Offer",
        url: window.location.origin,
        priceCurrency: "EGP",
        price: Number(product.price) || 0,
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
      },
    }));

    const script = document.createElement("script");
    script.id = "google-shopping-jsonld";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      const s = document.getElementById("google-shopping-jsonld");
      if (s) s.remove();
    };
  }, [products]);

  return null;
}

export default GoogleShoppingMeta;
