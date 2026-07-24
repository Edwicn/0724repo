# Detail 3: PromoHero Component

## Owner

Member 3

## Component Name

`PromoHero`

## Purpose

Create the main promotional area that gives the page a Pinduoduo-like shopping campaign feeling.

## File

```text
src/components/PromoHero.jsx
```

## Props

Basic version:

```js
{}
```

Optional advanced version:

```js
{
  campaigns: array
}
```

## UI Requirements

Include:

- Main campaign title, for example `多人拼团 低价好物`
- Supporting text, for example `限时优惠，每日精选`
- Primary call-to-action button, for example `马上开拼`
- Two or three small promotion cards:
  - `限时秒杀`
  - `百亿补贴`
  - `新人专享`

## Behavior

Basic version:

- Static visual section only.

Stretch version:

- Add a simple countdown display.
- Add a basic carousel that switches campaign text every few seconds.

## Example JSX Shape

```jsx
function PromoHero() {
  return (
    <section className="promo-hero">
      <div className="promo-main">
        <p className="eyebrow">今日爆款</p>
        <h1>多人拼团 低价好物</h1>
        <p>精选生活好物，模拟拼多多首页促销体验。</p>
        <button>马上开拼</button>
      </div>
      <div className="promo-cards">
        <article>限时秒杀</article>
        <article>百亿补贴</article>
        <article>新人专享</article>
      </div>
    </section>
  );
}

export default PromoHero;
```

## Styling Notes

- Use a strong red background with yellow or white highlights.
- Make this section visually more prominent than product cards.
- Avoid overly large text that pushes products too far down.
- Keep it responsive.

## Acceptance Criteria

- Promo area appears below the header.
- Section looks like a shopping campaign, not a generic website hero.
- Buttons and cards have consistent styling.
- No required business logic blocks integration.

