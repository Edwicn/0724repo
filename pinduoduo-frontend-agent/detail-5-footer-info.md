# Detail 5: FooterInfo Component

## Owner

Member 5

## Component Name

`FooterInfo`

## Purpose

Create the bottom information area of the Pinduoduo-style homepage. The real Pinduoduo public website does not show a shopping cart on this page. Its footer focuses on QR codes, service links, contact information, company/legal records, and trust badges.

## File

```text
src/components/FooterInfo.jsx
```

## Props

Basic version:

```js
{}
```

Optional advanced version:

```js
{
  footerLinks: array,
  contactItems: array,
  qrItems: array
}
```

## UI Requirements

Include these areas:

- QR code section with three blocks:
  - WeChat follow QR
  - App download QR
  - Store coupon QR
- Contact information section:
  - Customer service phone
  - Merchant hotline
  - Service hours
  - Company name
- Footer navigation links:
  - Merchant entry
  - Campus recruitment
  - About us
  - Help center
  - Download app
  - Consumer protection
  - Privacy policy
  - Investor Relations
- Legal and record information:
  - Copyright line
  - ICP record placeholder
  - Public security record placeholder
  - License record placeholders
- Optional trust badge row using simple image placeholders or styled labels.

## Behavior

Basic version:

- Static footer only.
- Footer links can use `href="#"`.
- QR codes can use placeholder boxes if real images are not available.

Stretch version:

- Render footer links from an array.
- Render QR blocks from an array.
- Add a small floating app-download QR box on the left side for desktop.

## Example JSX Shape

```jsx
const footerLinks = [
  "入驻多多国际",
  "校园招聘",
  "关于我们",
  "帮助中心",
  "下载App",
  "消费者保障",
  "知识产权",
  "廉正举报",
  "服务协议",
  "隐私政策",
  "Investor Relations"
];

function FooterInfo() {
  return (
    <footer className="footer-info">
      <section className="footer-main">
        <div className="qr-group">
          <div className="qr-card">
            <div className="qr-placeholder">QR</div>
            <p>扫描二维码微信关注</p>
          </div>
          <div className="qr-card">
            <div className="qr-placeholder">QR</div>
            <p>扫描二维码下载App</p>
          </div>
          <div className="qr-card">
            <div className="qr-placeholder">QR</div>
            <p>微信扫码免费领取拼多多店铺</p>
          </div>
        </div>

        <div className="contact-block">
          <h2>联系我们</h2>
          <p>客服&举报电话：021-53395288</p>
          <p>商家热线：021-5339-5088</p>
          <p>商家客服服务时间：8:00-20:30</p>
          <p>消费者客服服务时间：8:00-23:00</p>
          <p>上海寻梦信息技术有限公司</p>
        </div>
      </section>

      <nav className="footer-links">
        {footerLinks.map((link) => (
          <a href="#" key={link}>{link}</a>
        ))}
      </nav>

      <section className="legal-block">
        <p>Copyright 2015-2026 pinduoduo.com 版权所有</p>
        <p>增值电信业务经营许可证：沪B2-20170215 | 沪ICP备15010535号-13</p>
        <p>沪公网安备 31010502000392号</p>
      </section>

      <section className="trust-badges">
        <span>网络诚信</span>
        <span>食品安全</span>
        <span>消费者保障</span>
        <span>营业执照</span>
      </section>
    </footer>
  );
}

export default FooterInfo;
```

## Styling Notes

- Footer should be full width.
- Use a white upper footer area and a dark legal information band.
- QR cards should align horizontally on desktop.
- Contact text should sit to the right of QR codes on desktop.
- Footer links should be centered and separated with subtle dividers.
- Legal text should be smaller and muted.
- On mobile, stack QR cards and contact information vertically.

## Acceptance Criteria

- Footer appears at the bottom of the page.
- Footer has QR code blocks, contact information, links, legal text, and trust badges.
- It matches the real public website structure more closely than a cart component.
- No cart state or cart actions are required.
- Layout remains readable on desktop and mobile.

