import { act, createRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  Badge,
  Pill,
  Breadcrumb,
  Button,
  Card,
  Checkbox,
  Dialog,
  Pagination,
  Spinner,
  Tabs,
  TextField,
  Toolbar,
} from './index.js';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const host = document.createElement('div');
document.body.append(host);
let root = createRoot(host);
async function render(node: React.ReactNode) {
  await act(async () => root.render(node));
  return host;
}
afterEach(async () => {
  await act(async () => root.unmount());
  root = createRoot(host);
});

describe('Button', () => {
  it('renders the .gr-button contract and defaults to a primary type=button', async () => {
    await render(<Button className="extra">Save</Button>);
    const el = host.querySelector('button')!;
    expect(el.className).toBe('gr-button extra');
    expect(el.dataset['variant']).toBe('primary');
    expect(el.type).toBe('button');
    expect(el.textContent).toBe('Save');
  });

  it('keeps an authored type and maps variant and native disabled', async () => {
    await render(
      <Button type="submit" variant="danger" disabled>
        Go
      </Button>,
    );
    const el = host.querySelector('button')!;
    expect(el.type).toBe('submit');
    expect(el.dataset['variant']).toBe('danger');
    expect(el.disabled).toBe(true);
  });

  it('renders a link with as="a" and cancels clicks while disabled', async () => {
    const onClick = vi.fn();
    const ref = createRef<HTMLAnchorElement>();
    await render(
      <Button as="a" href="#x" disabled onClick={onClick} ref={ref}>
        Docs
      </Button>,
    );
    const el = ref.current!;
    expect(el.localName).toBe('a');
    expect(el.getAttribute('aria-disabled')).toBe('true');
    expect(el.hasAttribute('disabled')).toBe(false);
    expect(el.getAttribute('href')).toBe('#x');
    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    el.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('runs onClick when enabled and blocks an authored aria-disabled', async () => {
    const onClick = vi.fn();
    await render(
      <>
        <Button onClick={onClick}>On</Button>
        <Button onClick={onClick} aria-disabled="true">
          Aria
        </Button>
      </>,
    );
    const [on, aria] = host.querySelectorAll('button');
    on!.click();
    aria!.click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe('TextField', () => {
  it('renders .gr-text-field on input or textarea and maps invalid', async () => {
    await render(
      <>
        <TextField id="a" />
        <TextField id="b" invalid />
        <TextField id="c" aria-invalid="true" />
        <TextField id="d" as="textarea" />
        <TextField id="e" as="select" />
      </>,
    );
    const get = (id: string) => host.querySelector<HTMLElement>(`#${id}`)!;
    expect(get('a').className).toBe('gr-text-field');
    expect(get('a').hasAttribute('aria-invalid')).toBe(false);
    expect(get('b').getAttribute('aria-invalid')).toBe('true');
    expect(get('c').getAttribute('aria-invalid')).toBe('true');
    expect(get('d').localName).toBe('textarea');
    expect(get('e').localName).toBe('select');
  });
});

describe('Checkbox', () => {
  it('renders .gr-checkbox and drives the indeterminate property', async () => {
    const changes: boolean[] = [];
    function Mixed() {
      const [mixed, setMixed] = useState(true);
      return (
        <Checkbox
          indeterminate={mixed}
          onIndeterminateChange={(value) => {
            changes.push(value);
            setMixed(value);
          }}
        />
      );
    }
    await render(<Mixed />);
    const el = host.querySelector('input')!;
    expect(el.type).toBe('checkbox');
    expect(el.className).toBe('gr-checkbox');
    expect(el.indeterminate).toBe(true);
    await act(async () => el.click());
    expect(el.indeterminate).toBe(false);
    expect(changes).toEqual([false]);
  });

  it('maps invalid', async () => {
    await render(<Checkbox invalid />);
    expect(host.querySelector('input')!.getAttribute('aria-invalid')).toBe('true');
  });
});

describe('Breadcrumb', () => {
  it('renders the nav, list, items and links of the markup contract', async () => {
    await render(
      <Breadcrumb aria-label="Breadcrumb" className="extra">
        <Breadcrumb.List>
          <Breadcrumb.Item>
            <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            <Breadcrumb.Link as="span" aria-current="page">
              Here
            </Breadcrumb.Link>
          </Breadcrumb.Item>
        </Breadcrumb.List>
      </Breadcrumb>,
    );
    const nav = host.querySelector('nav')!;
    expect(nav.getAttribute('class')).toBe('gr-breadcrumb extra');
    expect(nav.getAttribute('aria-label')).toBe('Breadcrumb');
    expect(nav.querySelectorAll('ol.gr-breadcrumb__list > li.gr-breadcrumb__item')).toHaveLength(2);
    expect(nav.querySelector('a.gr-breadcrumb__link[href="/"]')).not.toBeNull();
    expect(nav.querySelector('span.gr-breadcrumb__link[aria-current="page"]')).not.toBeNull();
  });
});

describe('Pagination', () => {
  it('renders the nav, list, items, links and ellipsis of the markup contract', async () => {
    await render(
      <Pagination aria-label="Pagination" className="extra">
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Link href="?page=1" aria-current="page">
              1
            </Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Ellipsis aria-hidden="true">…</Pagination.Ellipsis>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link aria-disabled="true">Next</Pagination.Link>
          </Pagination.Item>
        </Pagination.List>
      </Pagination>,
    );
    const nav = host.querySelector('nav')!;
    expect(nav.getAttribute('class')).toBe('gr-pagination extra');
    expect(nav.querySelectorAll('ul.gr-pagination__list > li.gr-pagination__item')).toHaveLength(3);
    expect(nav.querySelector('a.gr-pagination__link[aria-current="page"]')).not.toBeNull();
    expect(nav.querySelector('a.gr-pagination__link[aria-disabled="true"]')).not.toBeNull();
    expect(nav.querySelector('span.gr-pagination__ellipsis')).not.toBeNull();
  });
});

describe('Tabs', () => {
  it('renders the markup contract and moves the selection by click and arrow keys', async () => {
    const onValueChange = vi.fn();
    await render(
      <Tabs defaultValue="a" onValueChange={onValueChange} className="extra">
        <Tabs.List aria-label="Project">
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a">Panel A</Tabs.Panel>
        <Tabs.Panel value="b">Panel B</Tabs.Panel>
      </Tabs>,
    );
    const tabs = host.querySelectorAll<HTMLElement>('button.gr-tabs__tab[role=tab]');
    const panels = host.querySelectorAll<HTMLElement>('.gr-tabs__panel[role=tabpanel]');
    expect(host.querySelector('div.gr-tabs')!.getAttribute('class')).toBe('gr-tabs extra');
    expect(host.querySelector('.gr-tabs__list')!.getAttribute('role')).toBe('tablist');
    expect(tabs[0]!.getAttribute('aria-selected')).toBe('true');
    expect(tabs[0]!.tabIndex).toBe(0);
    expect(tabs[1]!.tabIndex).toBe(-1);
    expect(tabs[0]!.getAttribute('aria-controls')).toBe(panels[0]!.id);
    expect(panels[0]!.getAttribute('aria-labelledby')).toBe(tabs[0]!.id);
    expect(panels[0]!.hidden).toBe(false);
    expect(panels[1]!.hidden).toBe(true);

    await act(async () =>
      tabs[0]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })),
    );
    expect(onValueChange).toHaveBeenCalledWith('b');
    expect(tabs[1]!.getAttribute('aria-selected')).toBe('true');
    expect(panels[0]!.hidden).toBe(true);
    expect(panels[1]!.hidden).toBe(false);

    await act(async () =>
      tabs[1]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })),
    );
    expect(tabs[0]!.getAttribute('aria-selected')).toBe('true');
  });
});

describe('Card', () => {
  it('renders <gr-card class="gr-card"> with the variant and the parts', async () => {
    await render(
      <Card variant="elevated" role="article" aria-labelledby="t">
        <Card.Header as="header">
          <Card.Title id="t">Title</Card.Title>
        </Card.Header>
        <Card.Body>Body</Card.Body>
        <Card.Footer as="footer">Foot</Card.Footer>
      </Card>,
    );
    const card = host.querySelector('gr-card')!;
    expect(card.getAttribute('class')).toBe('gr-card');
    expect(card.getAttribute('data-variant')).toBe('elevated');
    expect(card.getAttribute('role')).toBe('article');
    expect(card.querySelector('header.gr-card__header h3.gr-card__title#t')).not.toBeNull();
    expect(card.querySelector('div.gr-card__body')).not.toBeNull();
    expect(card.querySelector('footer.gr-card__footer')).not.toBeNull();
  });

  it('defaults to outlined', async () => {
    await render(<Card />);
    expect(host.querySelector('gr-card')!.getAttribute('data-variant')).toBe('outlined');
  });
});

describe('Dialog', () => {
  // jsdom has no <dialog> behaviour: stand in for the three methods it lacks.
  const proto = HTMLDialogElement.prototype as unknown as Record<string, unknown>;
  proto['showModal'] = function (this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };
  proto['close'] = function (this: HTMLDialogElement, value?: string) {
    if (value !== undefined) this.returnValue = value;
    this.removeAttribute('open');
    this.dispatchEvent(new Event('close'));
  };

  it('wraps a native dialog, names it by its title and follows open', async () => {
    const closed: string[] = [];
    function Page() {
      const [open, setOpen] = useState(true);
      return (
        <Dialog
          open={open}
          size="sm"
          closeOnBackdrop
          onClose={(value) => {
            closed.push(value);
            setOpen(false);
          }}
        >
          <Dialog.Header>
            <Dialog.Title>Delete?</Dialog.Title>
          </Dialog.Header>
          <Dialog.Body>Sure</Dialog.Body>
          <Dialog.Footer as="form" method="dialog">
            <Button type="submit" value="delete">
              Delete
            </Button>
          </Dialog.Footer>
        </Dialog>
      );
    }
    await render(<Page />);
    const el = host.querySelector<HTMLDialogElement>('gr-dialog > dialog.gr-dialog')!;
    expect(el.hasAttribute('open')).toBe(true);
    expect(el.dataset['size']).toBe('sm');
    expect(el.getAttribute('closedby')).toBe('any');
    const title = el.querySelector('h2.gr-dialog__title')!;
    expect(title.id).not.toBe('');
    expect(el.getAttribute('aria-labelledby')).toBe(title.id);
    await act(async () => el.close('delete'));
    expect(closed).toEqual(['delete']);
    expect(el.hasAttribute('open')).toBe(false);
  });

  it('uses label when there is no title', async () => {
    await render(
      <Dialog open={false} label="Quick look">
        x
      </Dialog>,
    );
    expect(host.querySelector('dialog')!.getAttribute('aria-label')).toBe('Quick look');
  });
});

describe('autoFocus', () => {
  it('writes the native autofocus attribute and keeps the consumer ref', async () => {
    const ref = createRef<HTMLButtonElement>();
    await render(
      <>
        <Button autoFocus ref={ref}>
          A
        </Button>
        <TextField autoFocus id="t" />
        <Checkbox autoFocus id="c" />
        <Button id="plain">B</Button>
      </>,
    );
    expect(ref.current?.hasAttribute('autofocus')).toBe(true);
    expect(host.querySelector('#t')!.hasAttribute('autofocus')).toBe(true);
    expect(host.querySelector('#c')!.hasAttribute('autofocus')).toBe(true);
    expect(host.querySelector('#plain')!.hasAttribute('autofocus')).toBe(false);
  });
});

describe('Spinner', () => {
  it('renders the .gr-spinner contract as a named status region', async () => {
    await render(<Spinner className="extra" aria-label="Saving" />);
    const el = host.querySelector('span')!;
    expect(el.className).toBe('gr-spinner extra');
    expect(el.getAttribute('role')).toBe('status');
    expect(el.getAttribute('aria-label')).toBe('Saving');
  });
});

describe('Toolbar', () => {
  it('toggles one secondary bar at a time and moves focus with the arrow keys', async () => {
    const onClick = vi.fn();
    await render(
      <Toolbar className="extra">
        <Toolbar.Bar aria-label="Format">
          <Toolbar.Button aria-label="Bold" onClick={onClick} />
          <Toolbar.Button panel="color" aria-label="Color" />
          <Toolbar.Button panel="size" aria-label="Size" />
        </Toolbar.Bar>
        <Toolbar.Bar panel="color" aria-label="Color" />
        <Toolbar.Bar panel="size" aria-label="Size" />
      </Toolbar>,
    );
    expect(host.querySelector('.gr-toolbar')!.className).toBe('gr-toolbar extra');
    const [main, color, size] = host.querySelectorAll<HTMLElement>('.gr-toolbar__bar');
    const [bold, colorButton, sizeButton] = main!.querySelectorAll<HTMLElement>('button');
    expect(main!.getAttribute('role')).toBe('toolbar');
    expect(main!.hidden).toBe(false);
    expect(color!.hidden && size!.hidden).toBe(true);
    expect(colorButton!.getAttribute('aria-expanded')).toBe('false');
    expect(colorButton!.getAttribute('aria-controls')).toBe(color!.id);
    expect(bold!.hasAttribute('aria-expanded')).toBe(false);

    await act(async () => bold!.click());
    expect(onClick).toHaveBeenCalledOnce();
    await act(async () => colorButton!.click());
    expect(color!.hidden).toBe(false);
    expect(colorButton!.getAttribute('aria-expanded')).toBe('true');
    await act(async () => sizeButton!.click());
    expect(color!.hidden).toBe(true);
    expect(size!.hidden).toBe(false);
    await act(async () => sizeButton!.click());
    expect(size!.hidden).toBe(true);

    bold!.focus();
    await act(async () => {
      bold!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    });
    expect(document.activeElement).toBe(colorButton);
  });
});

describe('Badge', () => {
  it('renders the .gr-badge contract with its variant', async () => {
    await render(
      <Badge variant="success" className="extra">
        Active
      </Badge>,
    );
    const el = host.querySelector('span')!;
    expect(el.className).toBe('gr-badge extra');
    expect(el.getAttribute('data-variant')).toBe('success');
  });
});

describe('Pill', () => {
  it('renders the .gr-pill contract, with a remove button only when onRemove is given', async () => {
    await render(<Pill className="extra">Plain</Pill>);
    expect(host.querySelector('.gr-pill')!.className).toBe('gr-pill extra');
    expect(host.querySelector('.gr-pill__label')!.textContent).toBe('Plain');
    expect(host.querySelector('button')).toBeNull();
  });

  it('calls onRemove from a named remove button', async () => {
    const onRemove = vi.fn();
    await render(
      <Pill onRemove={onRemove} removeLabel="Remove Design">
        Design
      </Pill>,
    );
    const button = host.querySelector('button')!;
    expect(button.getAttribute('aria-label')).toBe('Remove Design');
    await act(async () => button.click());
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});
