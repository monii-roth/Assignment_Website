import { useEffect, useMemo, useState } from "react";
import Banner from "../components/Banner";
import ProductCard from "../components/ProductCard";

const categoryImages = import.meta.glob(
  "../assets/images/categories/*.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" }
);

const normalizeKey = (str = "") =>
  str
    .toLowerCase()
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const imageByKey = Object.fromEntries(
  Object.entries(categoryImages).map(([filePath, url]) => {
    const fileName = filePath.split("/").pop() ?? "";
    return [normalizeKey(fileName), url];
  })
);

const IMAGE_ALIASES = {
  1: "usb c hub bundle",
  2: "wireless mouse",
  3: "ssd 1tb nvme",
  4: "mechanical keyboard",
  5: "65w gan charger",
  6: "portable ssd 2tb",
  7: "laptop stand",
  8: "1080p webcam",
  9: "140w usb c gan desktop charger",
  10: "braided usb c 240w cable 2m",
  11: "magnetic laptop privacy screen",
  12: "dual monitor riser shelf",
  13: "sd microsd uhs ii card reader",
  14: "thunderbolt usb4 cable 1m",
  15: "surge protector power strip 6 outlet",
  16: "m 2 nvme usb c enclosure",
  17: "usb flash drive 256gb dual",
  18: "2tb nvme pcie gen4 ssd",
  19: "4tb desktop external hdd",
  20: "sata iii 1tb 2 5 ssd",
  21: "cfexpress type a sd card case",
  22: "extended desk mat 900 400mm",
  23: "wireless gaming headset",
  24: "vertical ergonomic mouse",
  25: "usb condenser podcast mic",
  26: "monitor light bar w wireless dial",
  27: "low profile wireless keyboard",
  28: "wireless presenter remote",
  29: "magnetic cable organizer tray",
  30: "usb flash 128gb metal",
  31: "usb c multi port card dock",
  32: "5tb rugged portable hdd",
};

const PRODUCTS = [
  {
    id: 1,
    name: "USB-C Hub Bundle",
    category: "Accessories",
    price: 40,
    priceRange: "$40.00 - $80.00",
    rating: 0,
    onSale: false,
    viewOptionsOnly: true,
    specs: ["4K HDMI option", "100W PD pass-through", "1-year warranty"],
  },
  {
    id: 2,
    name: "Wireless Mouse",
    category: "Peripherals",
    price: 18,
    originalPrice: 20,
    rating: 5,
    onSale: true,
    viewOptionsOnly: false,
    specs: ["2.4GHz + Bluetooth", "Silent switches", "USB-C charging"],
  },
  {
    id: 3,
    name: "SSD 1TB NVMe",
    category: "Storage",
    price: 59,
    originalPrice: 75,
    rating: 0,
    onSale: true,
    viewOptionsOnly: false,
    specs: ["PCIe Gen4 M.2 2280", "Up to 7,000 MB/s", "3-year warranty"],
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    category: "Peripherals",
    price: 40,
    rating: 5,
    onSale: false,
    viewOptionsOnly: false,
    specs: ["75% compact layout", "Hot-swappable", "PBT keycaps"],
  },
  {
    id: 5,
    name: "65W GaN Charger",
    category: "Accessories",
    price: 25,
    originalPrice: 32,
    rating: 4,
    onSale: true,
    viewOptionsOnly: false,
    specs: ["2x USB-C + 1x USB-A", "Foldable prongs", "Surge protection"],
  },
  {
    id: 6,
    name: "Portable SSD 2TB",
    category: "Storage",
    price: 119,
    originalPrice: 139,
    rating: 5,
    onSale: true,
    viewOptionsOnly: false,
    specs: ["USB 3.2 Gen 2", "Up to 1,050 MB/s", "Shock-resistant"],
  },
  {
    id: 7,
    name: "Laptop Stand",
    category: "Accessories",
    price: 22,
    rating: 4,
    onSale: false,
    viewOptionsOnly: false,
    specs: ["Fits 13-17 in laptops", "Aluminum build", "Ergonomic angle"],
  },
  {
    id: 8,
    name: "1080p Webcam",
    category: "Peripherals",
    price: 29,
    originalPrice: 39,
    rating: 4,
    onSale: true,
    viewOptionsOnly: false,
    specs: ["Full HD 1080p", "Built-in mic", "Privacy shutter"],
  },
  {
    id: 9,
    name: "140W USB-C GaN Desktop Charger",
    category: "Accessories",
    price: 54,
    originalPrice: 69,
    rating: 5,
    onSale: true,
    viewOptionsOnly: false,
    specs: ["3x USB-C + 1x USB-A", "Laptop fast charge", "Braided AC cord"],
  },
  {
    id: 10,
    name: "Braided USB-C 240W Cable (2m)",
    category: "Accessories",
    price: 12,
    rating: 4,
    onSale: false,
    viewOptionsOnly: false,
    specs: ["E-Marker chip", "USB 2.0 data", "Tangle-free weave"],
  },
  {
    id: 11,
    name: "Magnetic Laptop Privacy Screen",
    category: "Accessories",
    price: 26,
    originalPrice: 34,
    rating: 4,
    onSale: true,
    viewOptionsOnly: false,
    specs: ["Anti-glare matte", "60-deg viewing angle", "Removable mount"],
  },
  {
    id: 12,
    name: "Dual Monitor Riser Shelf",
    category: "Accessories",
    price: 38,
    priceRange: "$38.00 - $58.00",
    rating: 0,
    onSale: false,
    viewOptionsOnly: true,
    specs: ["Steel legs", "Under-desk storage", "Cable cutouts"],
  },
  {
    id: 13,
    name: "SD / MicroSD UHS-II Card Reader",
    category: "Accessories",
    price: 16,
    rating: 5,
    onSale: false,
    viewOptionsOnly: false,
    specs: ["Dual slots", "USB 3.2 Gen 1", "Aluminum housing"],
  },
  {
    id: 14,
    name: "Thunderbolt / USB4 Cable (1m)",
    category: "Accessories",
    price: 21,
    originalPrice: 27,
    rating: 4,
    onSale: true,
    viewOptionsOnly: false,
    specs: ["40Gbps transfer", "8K display support", "100W PD"],
  },
  {
    id: 15,
    name: "Surge Protector Power Strip (6-Outlet)",
    category: "Accessories",
    price: 24,
    rating: 5,
    onSale: false,
    viewOptionsOnly: false,
    specs: ["2x USB-C + 2x USB-A", "Flat plug", "Overload switch"],
  },
  {
    id: 16,
    name: "M.2 NVMe USB-C Enclosure",
    category: "Storage",
    price: 19,
    originalPrice: 25,
    rating: 5,
    onSale: true,
    viewOptionsOnly: false,
    specs: ["10Gbps USB 3.2", "Tool-free latch", "Thermal pad included"],
  },
  {
    id: 17,
    name: "USB Flash Drive 256GB Dual",
    category: "Storage",
    price: 23,
    rating: 4,
    onSale: false,
    viewOptionsOnly: false,
    specs: ["USB-C + USB-A", "Swivel cap", "Up to 400 MB/s"],
  },
  {
    id: 18,
    name: "2TB NVMe PCIe Gen4 SSD",
    category: "Storage",
    price: 115,
    originalPrice: 135,
    rating: 5,
    onSale: true,
    viewOptionsOnly: false,
    specs: ["M.2 2280", "Up to 7,300 MB/s", "3-year warranty"],
  },
  {
    id: 19,
    name: "4TB Desktop External HDD",
    category: "Storage",
    price: 92,
    rating: 4,
    onSale: false,
    viewOptionsOnly: false,
    specs: ["USB 3.0", "Backup software ready", "Quiet operation"],
  },
  {
    id: 20,
    name: 'SATA III 1TB 2.5" SSD',
    category: "Storage",
    price: 54,
    originalPrice: 64,
    rating: 4,
    onSale: true,
    viewOptionsOnly: false,
    specs: ["Up to 560 MB/s", "7mm slim fit", "Shock resistant"],
  },
  {
    id: 21,
    name: "CFexpress Type A / SD Card Case",
    category: "Storage",
    price: 15,
    rating: 5,
    onSale: false,
    viewOptionsOnly: false,
    specs: ["Weather-sealed gasket", "12 card slots", "Pocket size"],
  },
  {
    id: 22,
    name: "Extended Desk Mat (900×400mm)",
    category: "Peripherals",
    price: 14,
    originalPrice: 19,
    rating: 5,
    onSale: true,
    viewOptionsOnly: false,
    specs: ["Stitched edges", "Water-repellent", "Non-slip rubber base"],
  },
  {
    id: 23,
    name: "Wireless Gaming Headset",
    category: "Peripherals",
    price: 58,
    originalPrice: 72,
    rating: 4,
    onSale: true,
    viewOptionsOnly: false,
    specs: ["2.4GHz low latency", "Flip-to-mute mic", "40h battery"],
  },
  {
    id: 24,
    name: "Vertical Ergonomic Mouse",
    category: "Peripherals",
    price: 27,
    rating: 4,
    onSale: false,
    viewOptionsOnly: false,
    specs: ["Wrist-friendly tilt", "DPI switch", "Bluetooth + dongle"],
  },
  {
    id: 25,
    name: "USB Condenser Podcast Mic",
    category: "Peripherals",
    price: 46,
    originalPrice: 55,
    rating: 5,
    onSale: true,
    viewOptionsOnly: false,
    specs: ["Cardioid pickup", "Tap-to-mute", "Desk stand included"],
  },
  {
    id: 26,
    name: "Monitor Light Bar w/ Wireless Dial",
    category: "Peripherals",
    price: 42,
    originalPrice: 52,
    rating: 5,
    onSale: true,
    viewOptionsOnly: false,
    specs: ["Asymmetric optics", "No screen glare", "3 color temps"],
  },
  {
    id: 27,
    name: "Low-Profile Wireless Keyboard",
    category: "Peripherals",
    price: 64,
    priceRange: "$64.00 - $84.00",
    rating: 0,
    onSale: false,
    viewOptionsOnly: true,
    specs: ["Slim switches", "Multi-device BT", "Mac & Windows keys"],
  },
  {
    id: 28,
    name: "Wireless Presenter Remote",
    category: "Peripherals",
    price: 17,
    rating: 4,
    onSale: false,
    viewOptionsOnly: false,
    specs: ["Red laser pointer", "Plug-and-play USB", "Slide controls"],
  },
  {
    id: 29,
    name: "Magnetic Cable Organizer Tray",
    category: "Accessories",
    price: 13,
    originalPrice: 18,
    rating: 5,
    onSale: true,
    viewOptionsOnly: false,
    specs: ["Under-desk clamp", "6 cable clips", "Powder-coated steel"],
  },
  {
    id: 30,
    name: "USB Flash 128GB Metal",
    category: "Storage",
    price: 14,
    rating: 4,
    onSale: false,
    viewOptionsOnly: false,
    specs: ["Zinc alloy body", "USB 3.2 Gen 1", "Keyring loop"],
  },
  {
    id: 31,
    name: "USB-C Multi-Port Card Dock",
    category: "Accessories",
    price: 34,
    originalPrice: 42,
    rating: 4,
    onSale: true,
    viewOptionsOnly: false,
    specs: ["HDMI 4K@60Hz", "SD + TF slots", "100W PD pass-through"],
  },
  {
    id: 32,
    name: "5TB Rugged Portable HDD",
    category: "Storage",
    price: 129,
    rating: 5,
    onSale: false,
    viewOptionsOnly: false,
    specs: ["USB 3.2 Gen 1", "Drop-resistant shell", "Password encryption"],
  },
];

const CATEGORIES = ["All", "Accessories", "Storage", "Peripherals"];

function resolveProductImage(product) {
  if (product.image) return product.image;
  const aliasKey = IMAGE_ALIASES[product.id];
  if (aliasKey && imageByKey[aliasKey]) return imageByKey[aliasKey];
  return imageByKey[normalizeKey(product.name)] || "";
}

function Product() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [activeProduct, setActiveProduct] = useState(null);

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const loadedKeys = Object.keys(imageByKey);
    const missing = PRODUCTS.filter((p) => !resolveProductImage(p)).map(
      (p) => `${p.id}: ${p.name}`
    );
    if (missing.length > 0) {
      console.warn(
        "[Product.jsx] Unmatched images (using 450×300 placeholder):",
        missing
      );
      console.info("[Product.jsx] Loaded category image keys:", loadedKeys);
    }
  }, []);

  const visibleProducts = useMemo(() => {
    const list =
      category === "All"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === category);

    return list.map((product) => ({
      ...product,
      image: resolveProductImage(product),
    }));
  }, [category]);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="shop-page">
      <Banner
        title="Shop in style"
        subtitle="Free delivery for orders of $100+ · Cash on delivery · ABA KHQR"
        badgeText={totalItems > 0 ? `Cart: ${totalItems}` : ""}
      />

      <div className="shop-container">
        <div className="shop-filters">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={category === cat ? "shop-filter active" : "shop-filter"}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="shop-grid">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onQuickView={setActiveProduct}
            />
          ))}
        </div>
      </div>

      {activeProduct && (
        <div className="shop-modal-backdrop" onClick={() => setActiveProduct(null)}>
          <div className="shop-modal" onClick={(e) => e.stopPropagation()}>
            <h3>{activeProduct.name}</h3>
            <ul>
              {activeProduct.specs.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <div className="shop-modal-actions">
              <button
                type="button"
                className="shop-btn-outline"
                onClick={() => setActiveProduct(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="shop-btn-dark"
                onClick={() => {
                  handleAddToCart(activeProduct);
                  setActiveProduct(null);
                }}
              >
                Add to cart (${activeProduct.price.toFixed(2)})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Product;