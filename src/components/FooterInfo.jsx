import wechatQr from '../assets/wechat-qr.jpg'

const qrItems = [
  '扫描二维码微信关注',
  '扫描二维码下载App',
  '微信扫码免费领取拼多多店铺',
]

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

const recordItems = [
  '联网药品信息服务资格证书：（沪）-经营性-2024-0019',
  '网络文化经营许可证：沪网文 [2025] 0529-156号',
  '药品网络交易服务第三方平台备案：（沪）网药平台备字〔2023〕第000006-001号',
  '沪公网安备 31010502000392号',
  '（沪）网械平台备字[2018]第00003号',
  '沪ICP备15010535号-13',
  '营业执照',
]

const badges = [
  '上海市互联网违法和不良信息举报中心',
  '网上有害信息举报专区',
  '食品交易管理制度',
  '962110',
  '网购（订餐）大家评',
  '全国医疗器械安全宣传周',
  '促进个体工商户发展条例',
]

function QrPlaceholder() {
  return (
    <div className="qr-placeholder">
      <img src={wechatQr} alt="" />
    </div>
  )
}

function FooterInfo() {
  return (
    <footer className="footer-info">
      <aside className="floating-qr" aria-label="App download QR code">
        <QrPlaceholder />
        <p>微信扫码下载 App专享优惠</p>
      </aside>

      <section className="footer-top" aria-label="Pinduoduo service information">
        <div className="qr-list">
          {qrItems.map((label) => (
            <article className="qr-card" key={label}>
              <QrPlaceholder />
              <p>{label}</p>
            </article>
          ))}
        </div>

        <div className="contact-panel">
          <h2>联系我们</h2>
          <p>客服&举报电话：021-53395288</p>
          <p>商家热线：021-5339-5088</p>
          <p>商家客服服务时间：8:00-20:30</p>
          <p>消费者客服服务时间：8:00-23:00</p>
          <p>消费者客服外呼号码显示：9541366（仅呼出，不支持呼入）</p>
          <p>上海寻梦信息技术有限公司</p>
        </div>
      </section>

      <nav className="footer-links" aria-label="Footer links">
        {footerLinks.map((link) => (
          <a href="#" key={link}>
            {link}
          </a>
        ))}
      </nav>

      <section className="legal-panel" aria-label="Legal information">
        <p>Copyright 2015-2026 pinduoduo.com 版权所有(增值电信业务经营许可证：沪B2-20170215)</p>
        <div className="record-list">
          {recordItems.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <p>全国旅游服务热线：12301</p>
      </section>

      <section className="trust-badges" aria-label="Trust badges">
        {badges.map((badge, index) => (
          <span className={`badge badge-${index + 1}`} key={badge}>
            {badge}
          </span>
        ))}
      </section>
    </footer>
  )
}

export default FooterInfo
