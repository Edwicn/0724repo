# Detail 1: HeaderSearch Component

## Owner

Member 1

## Component Name

`HeaderSearch`

## Purpose

Create the top area of the Pinduoduo-style homepage. This component gives users a clear brand signal, search entry, and quick navigation actions.

## File

```text
src/components/HeaderSearch.jsx
```

## Props

```js
{
  searchTerm: string,
  onSearchChange: function
}
```

## UI Requirements

Include:

- Brand text: `拼多多模拟商城`
- Search input
- Search button
- Top links such as `首页`, `限时秒杀`, `百亿补贴`, `我的订单`
- Utility links such as `帮助中心`, `举报平台`, or `查快递`

## Behavior

- The input value should come from `searchTerm`.
- When the user types, call `onSearchChange(event.target.value)`.
- The search button can be visual only for the basic version because filtering happens while typing.

## Example JSX Shape

```jsx
function HeaderSearch({ searchTerm, onSearchChange }) {
  return (
    <header className="header-search">
      <div className="brand">拼多多模拟商城</div>
      <div className="search-box">
        <input
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="搜索水果、手机、家居好物"
        />
        <button>搜索</button>
      </div>
      <nav>
        <a>首页</a>
        <a>限时秒杀</a>
        <a>百亿补贴</a>
        <a>我的订单</a>
      </nav>
    </header>
  );
}

export default HeaderSearch;
```

## Styling Notes

- Use a red header or white header with red brand text.
- Search input should be wide and easy to notice.
- Search button should use the main red color.
- Keep the header compact, not too tall.

## Acceptance Criteria

- Header is visible at the top of the page.
- Search input updates when typing.
- Parent component receives the typed search term.
- Header looks aligned and does not overlap other sections.
