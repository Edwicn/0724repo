function FooterGuide() {
  const footerLinks = [
    '入驻多多国际',
    '校园招聘',
    '关于我们',
    '帮助中心',
    '下载App',
    '消费者保障',
    '知识产权',
    '廉正举报',
    '服务协议',
    '隐私政策',
    '征求意见',
    'Investor Relations',
  ]

  return (
    <footer className="footer-shell">
      <div className="footer-top">
        <div className="footer-codes">
          <div className="code-item">
            <img src="/pdd/custom_qr.jpg" alt="wechat_code" />
            <p>扫描二维码微信关注</p>
          </div>

          <div className="code-item">
            <img src="/pdd/custom_qr.jpg" alt="app_code" />
            <p>扫描二维码下载App</p>
          </div>

          <div className="code-item">
            <img src="/pdd/custom_qr.jpg" alt="service_code" />
            <p>微信扫码免费领取并夕夕店铺</p>
          </div>
        </div>

        <div className="footer-contact">
          <h3>联系我们</h3>
          <p>客服&amp;举报电话：888888888</p>
          <p>商家热线：888888888</p>
          <p>商家客服服务时间：8:00-20:30</p>
          <p>消费者客服服务时间：8:00-23:00</p>
          <p>消费者客服外呼号码显示：888888888（仅呼出，不支持呼入）</p>
          <p>上海寻梦信息技术有限公司</p>
        </div>
      </div>

      <ul className="footer-links">
        {footerLinks.map((link) => (
          <li key={link}>
            <a href="#">{link}</a>
          </li>
        ))}
      </ul>

      <div className="footer-legal">
        <p>Copyright 2015-2026 pinduoduo.com 版权所有</p>
        <p>
          <a href="#">(增值电信业务经营许可证：沪B2-20170215)</a>
        </p>
        <p>
          <a href="#">网络文化经营许可证：沪网文 [2025] 0529-156 号</a>
        </p>
        <p>
          <a href="#">沪公网安备 31010502000392号</a>
          <span>（沪）网械平台备字[2018]第00003号</span>
          <a href="#">沪ICP备15010535号-13</a>
          <span>|</span>
          <a href="#">营业执照</a>
        </p>
        <p>全国旅游服务热线：888888888</p>
      </div>

      <div className="footer-badges">
        <a href="#"><img src="/pdd/wgxxjb_v2.png" alt="badge 1" /></a>
        <a href="#"><img src="/pdd/yhxxjb.jpg" alt="badge 2" /></a>
        <a href="#"><img src="/pdd/pdd_food_trade_entry.jpg" alt="badge 3" /></a>
        <a href="#"><img src="/pdd/pdd_wangjing_tip.jpg" alt="badge 4" /></a>
        <a href="#"><img src="/pdd/pdd_foot_shop_comment.png" alt="badge 5" /></a>
      </div>
    </footer>
  )
}

export default FooterGuide