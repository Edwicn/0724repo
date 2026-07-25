function CategoryRail() {
  const activities = [
    { title: '限时秒杀', image: '/pdd/seckill_v2.jpg', href: '/home/seckill/' },
    { title: '9.9特卖', image: '/pdd/sale_v2.jpg', href: '/home/sale/' },
    { title: '食品超市', image: '/pdd/supermarket_v2.jpg', href: '/home/supermarket/' },
    { title: '下载App', image: '/pdd/download.jpg', href: '/home/download/' },
  ]

  return (
    <section className="section-block">
      <div className="section-title-row">
        <h2>精彩活动</h2>
        <a href="#">更多 &gt;</a>
      </div>

      <div className="activity-grid">
        {activities.map((activity) => (
          <a className="activity-card" href={activity.href} key={activity.title}>
            <img src={activity.image} alt={activity.title} />
            <span>{activity.title}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

export default CategoryRail