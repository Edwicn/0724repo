function HeroSection() {
  const heroTags = ['首页', '热门', '女装', '男装', '百货', '电器', '海淘']

  return (
    <section className="hero-shell">
      <div className="hero-download-card">
        <div className="hero-qr-box">
          <img src="/pdd/custom_qr.jpg" alt="下载APP二维码" />
        </div>
        <p>扫码下载</p>
        <p>享优惠</p>
      </div>

      <div className="hero-banner-card hero-banner-text" aria-label="banner text">
        <strong>加左边好友获得更多优惠</strong>
      </div>

      <div className="hero-tags">
        {heroTags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

    </section>
  )
}

export default HeroSection