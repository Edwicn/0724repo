function TopicGrid() {
  const subjects = [
    { title: '女装', image: '/pdd/girlclothes.jpg', href: '/home/girlclothes/' },
    { title: '男装', image: '/pdd/boyshirt.jpg', href: '/home/boyshirt/' },
    { title: '医药', image: '/pdd/894b1103-7ddb-4a94-a472-9991353a7504.png', href: '/home/medical/' },
    { title: '美食', image: '/pdd/food.jpg', href: '/home/food/' },
    { title: '鞋包', image: '/pdd/shoes.jpg', href: '/home/shoes/' },
    { title: '百货', image: '/pdd/home.jpg', href: '/home/home/' },
    { title: '美妆', image: '/pdd/6b1f700d-70c7-4f9f-890c-eb9f9ae68425.png', href: '/home/beauty/' },
    { title: '电器', image: '/pdd/3c.jpg', href: '/home/3c/' },
    { title: '母婴', image: '/pdd/baby.jpg', href: '/home/baby/' },
    { title: '家纺', image: '/pdd/furniture.jpg', href: '/home/furniture/' },
    { title: '运动', image: '/pdd/sports.jpg', href: '/home/sports/' },
    { title: '海淘', image: '/pdd/overseas.jpg', href: '/home/overseas/' },
  ]

  return (
    <section className="section-block section-block--topics">
      <div className="section-title-row">
        <h2>精选专题</h2>
        <a href="#">更多 &gt;</a>
      </div>

      <div className="subject-grid">
        {subjects.map((subject) => (
          <a className="subject-card" href={subject.href} key={subject.title}>
            <img src={subject.image} alt={subject.title} />
            <span>{subject.title}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

export default TopicGrid