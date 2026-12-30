function Banner({
  title = "Shop in style",
  subtitle = "Free delivery for orders of $100+ · Cash on delivery · ABA KHQR",
  badgeText = "",
}) {
  return (
    <section className="shop-banner">
      <div className="shop-banner-inner">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        {badgeText && <span className="shop-banner-badge">{badgeText}</span>}
      </div>
    </section>
  );
}

export default Banner;