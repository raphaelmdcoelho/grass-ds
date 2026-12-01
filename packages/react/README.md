# @grass-ds/react

React implementation of the Grass Design System. Components render the markup contract of [`@grass-ds/css`](https://www.npmjs.com/package/@grass-ds/css) on native elements (`<Button>` renders `<button class="gr-button">`) and on the two composite elements (`<gr-card>`, `<gr-dialog>`); this package owns behaviour, never appearance. It renders the same markup as the Angular package, so both look identical.

## Install

```sh
npm install @grass-ds/react @grass-ds/css @grass-ds/tokens
```

`react`, `react-dom` (19+) and `@grass-ds/css` are peer dependencies. Load the stylesheets once, for example in your entry file:

```ts
import '@grass-ds/tokens/tokens.css';
import '@grass-ds/css/fonts.css'; // optional
import '@grass-ds/css/grass.css';
```

All packages share one version, so upgrade them together. Props, entry points and the behaviour that is promised are listed in [docs/public-api.md](https://github.com/raphaelmdcoelho/grass-ds/blob/main/docs/public-api.md).

## Button

```tsx
import { Button } from '@grass-ds/react/button';

<Button>Save</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="danger" disabled={busy}>Delete</Button>
<Button as="a" href="/docs">Docs</Button>
```

`type` defaults to `"button"`. A disabled link keeps its `href`, gets `aria-disabled="true"` and stays focusable; every click is cancelled before your `onClick` runs.

## TextField and Checkbox

They are thin wrappers over the native `<input>` (or `<textarea>` with `as="textarea"`), so they work with controlled state, uncontrolled `defaultValue`, `ref` and form libraries. The label, hint and error are the `.gr-field` markup, tied together with `htmlFor`/`id` and `aria-describedby`:

```tsx
const id = useId();

<div className="gr-field">
  <label className="gr-field__label" htmlFor={id}>Email</label>
  <TextField id={id} type="email" invalid={!valid} aria-describedby={`${id}-error`} />
  {!valid && <p className="gr-field__error" id={`${id}-error`}>Enter an address.</p>}
</div>

<label className="gr-checkbox-label">
  <Checkbox indeterminate={some} onIndeterminateChange={setSome} />
  <span>Select all</span>
</label>
```

`invalid` renders `aria-invalid="true"`. `indeterminate` sets the DOM property; a click clears it, as natively, and `onIndeterminateChange` reports it.

## Card

```tsx
<Card variant="elevated" role="article" aria-labelledby="plan-title">
  <Card.Header as="header">
    <Card.Title id="plan-title">Team plan</Card.Title>
  </Card.Header>
  <Card.Body>…</Card.Body>
  <Card.Footer as="footer">…</Card.Footer>
</Card>
```

The card has no role of its own: give it one only together with an accessible name. Every part takes `as`, so the heading level and landmarks are yours to choose.

## Dialog

```tsx
const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Delete</Button>
<Dialog open={open} size="sm" onClose={(returnValue) => setOpen(false)}>
  <Dialog.Header><Dialog.Title>Delete project?</Dialog.Title></Dialog.Header>
  <Dialog.Body>This cannot be undone.</Dialog.Body>
  <Dialog.Footer as="form" method="dialog">
    <Button variant="secondary" type="submit" value="cancel" autoFocus>Cancel</Button>
    <Button variant="danger" type="submit" value="delete">Delete</Button>
  </Dialog.Footer>
</Dialog>
```

The dialog is a native `<dialog>` opened with `showModal()`: the browser provides Escape, the backdrop, the inert page and the focus handling. Keep `open` in your state and set it to `false` in `onClose`, which receives the `value` of the submitting button (empty when dismissed). `closeOnBackdrop` closes it on a click outside. Name it with `Dialog.Title` or `label`.

Server-side rendering is neither promised nor tested.
