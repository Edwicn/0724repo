# Pinduoduo React Frontend Practice Agent

## Project Goal

Build a simulated Pinduoduo-style ecommerce homepage frontend with React and Vite. The project is for a five-person group exercise. Each person owns one major component, and all components are assembled in `App.jsx`.

This is a frontend practice project only. Do not connect to real Pinduoduo APIs, do not copy private assets, and do not implement real payment or account logic.

Reference site: https://www.pinduoduo.com/

## Product Direction

The app should feel like a simplified Pinduoduo shopping homepage:

- Strong red promotional theme
- Search-first shopping experience
- Discount and group-buying atmosphere
- Product recommendation grid
- Category browsing
- Official-style footer with QR codes, service links, contact details, and legal records
- Mobile-friendly layout if time allows

## Recommended Tech Stack

- Vite
- React
- JavaScript
- CSS Modules or plain CSS
- Optional: lucide-react for icons

Create the app with:

```bash
npm create vite@latest pinduoduo-demo -- --template react
cd pinduoduo-demo
npm install
npm run dev
```

## Suggested File Structure

```text
src/
  components/
    HeaderSearch.jsx
    CategoryNav.jsx
    PromoHero.jsx
    ProductGrid.jsx
    FooterInfo.jsx
  data/
    categories.js
    products.js
  App.jsx
  App.css
  main.jsx
```

## Five-Person Component Split

1. HeaderSearch
   - Owner handles logo area, search input, navigation links, and search state UI.

2. CategoryNav
   - Owner handles product categories, active category state, and category filtering UI.

3. PromoHero
   - Owner handles homepage campaign banner, discount cards, and group-buying highlights.

4. ProductGrid
   - Owner handles product cards, product data rendering, price display, and product action button.

5. FooterInfo
   - Owner handles QR code blocks, footer links, contact information, legal records, and trust badges.

## Shared Data Contract

Use the same product object shape across the project:

```js
{
  id: 1,
  title: "Fresh Fruit Gift Box",
  category: "Food",
  image: "/images/fruit.jpg",
  price: 19.9,
  originalPrice: 39.9,
  sold: 12000,
  shop: "Daily Fresh Store",
  tag: "Group Deal"
}
```

Use the same category object shape:

```js
{
  id: "food",
  name: "Food",
  label: "食品生鲜"
}
```

## App-Level State

`App.jsx` should own shared state:

- `searchTerm`
- `activeCategory`

Pass state and callbacks into components:

```jsx
<HeaderSearch searchTerm={searchTerm} onSearchChange={setSearchTerm} />
<CategoryNav activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
<PromoHero />
<ProductGrid products={filteredProducts} />
<FooterInfo />
```

## Visual Guidelines

- Main color: `#e02e24` or another strong Pinduoduo-like red.
- Accent colors: warm yellow, white, light gray.
- Product cards should be compact and scannable.
- Prices should be visually prominent.
- Buttons should look clickable and consistent.
- Avoid copying the real website pixel-for-pixel. Build a student project inspired by the pattern.

## Minimum Features

- Search input filters visible products by title.
- Category click filters visible products by category.
- Product card renders image, title, price, original price, sold count, shop, and tag.
- Product action button can be visual only, such as `View Deal` or `Start Group Buy`.
- Footer shows QR code blocks, customer service information, links, copyright, and record/license text.

## Stretch Features

- Product sorting by price or sales.
- Group-buying countdown.
- Responsive mobile layout.
- Banner carousel.
- Footer trust badge row.
- Floating app-download QR code.

## Integration Rules

- Each component should accept props instead of importing app-level state directly.
- Components should not duplicate product data.
- Shared CSS variables should live in `App.css` or `src/styles/theme.css`.
- Keep component files readable and focused.
- Use English variable names, but UI text can be Chinese.

## Final Demo Checklist

- App starts with `npm run dev`.
- No console errors.
- All five components are visible on the homepage.
- Search and category filtering work.
- Footer information is visible and organized.
- Layout does not break on common laptop screen sizes.
