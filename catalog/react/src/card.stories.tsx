import { Fragment, type ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Card, Checkbox, TextField, type GrCardVariant } from '@grass-ds/react';

// Mirrors catalog/reference/src/card.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/Card',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj;

const MEDIA =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 140'%3E%3Crect width='320' height='140' fill='%234b9a1f'/%3E%3Crect y='90' width='320' height='50' fill='%232f6b10'/%3E%3Ccircle cx='250' cy='42' r='20' fill='%23f5d54a'/%3E%3C/svg%3E";

interface CardOptions {
  id: string;
  variant?: GrCardVariant;
  title?: string;
  actions?: ReactNode;
  media?: boolean;
  body?: ReactNode;
  footer?: ReactNode;
}

// The React side of the same contract: <Card> with parts on elements the story picks.
const card = ({ id, variant, title, actions, media, body, footer }: CardOptions) => (
  <Card key={id} variant={variant} role="article" aria-labelledby={`${id}-title`}>
    {title && (
      <Card.Header as="header">
        <Card.Title id={`${id}-title`}>{title}</Card.Title>
        {actions && <Card.Actions>{actions}</Card.Actions>}
      </Card.Header>
    )}
    {media && (
      <Card.Media>
        <img src={MEDIA} alt="" />
      </Card.Media>
    )}
    {body && <Card.Body>{body}</Card.Body>}
    {footer && <Card.Footer as="footer">{footer}</Card.Footer>}
  </Card>
);

const page = (...content: ReactNode[]) => (
  <div className="catalog-page gr-stack" data-gap="loose" style={{ maxInlineSize: '28rem' }}>
    {content}
  </div>
);

const button = (label: string, variant: 'primary' | 'secondary' | 'danger' = 'primary') => (
  <Button key={label} variant={variant}>
    {label}
  </Button>
);

const TEXT = (
  <p style={{ margin: 0 }}>
    Cards group related content and actions. The text inside keeps the surface contrast of the
    theme.
  </p>
);

export const Basic: Story = {
  render: () => page(card({ id: 'basic', title: 'Team plan', body: TEXT })),
};

export const WithHeaderActions: Story = {
  name: 'With header actions',
  render: () =>
    page(
      card({
        id: 'actions',
        title: 'Team plan',
        actions: [button('Edit', 'secondary'), button('Delete', 'danger')],
        body: TEXT,
      }),
    ),
};

export const WithFooter: Story = {
  name: 'With footer',
  render: () =>
    page(
      card({
        id: 'footer',
        title: 'Team plan',
        body: TEXT,
        footer: [button('Choose plan'), button('Cancel', 'secondary')],
      }),
    ),
};

export const WithMedia: Story = {
  name: 'With media',
  render: () =>
    page(
      card({ id: 'media-top', media: true, title: 'Meadow', body: TEXT }),
      card({ id: 'media-only', media: true, body: TEXT }),
      card({ id: 'media-last', title: 'Meadow', media: true }),
    ),
};

/** Without role="article" the parts are divs: a header or footer element would become a landmark. */
export const PlainDivs: Story = {
  name: 'As plain divs',
  render: () =>
    page(
      <Card>
        <Card.Header>
          <Card.Title>Plain card</Card.Title>
        </Card.Header>
        <Card.Body>{TEXT}</Card.Body>
        <Card.Footer>{button('Choose plan')}</Card.Footer>
      </Card>,
    ),
};

export const Variants: Story = {
  name: 'Outlined and elevated',
  render: () =>
    page(
      card({ id: 'outlined', variant: 'outlined', title: 'Outlined', body: TEXT }),
      card({ id: 'elevated', variant: 'elevated', title: 'Elevated', body: TEXT }),
    ),
};

export const Form: Story = {
  name: 'With a form',
  render: () =>
    page(
      card({
        id: 'form',
        title: 'Sign up',
        body: (
          <form
            className="gr-stack"
            data-gap="default"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="gr-field">
              <label className="gr-field__label" htmlFor="form-email">
                Email
              </label>
              <TextField id="form-email" type="email" />
            </div>
            <div className="gr-field">
              <label className="gr-checkbox-label">
                <Checkbox defaultChecked />
                <span>Send me product news</span>
              </label>
            </div>
          </form>
        ),
        footer: button('Create account'),
      }),
    ),
};

export const InAGrid: Story = {
  name: 'In a grid',
  render: () => (
    <div className="catalog-page">
      <div className="gr-grid" style={{ '--gr-grid-min': '14rem' } as React.CSSProperties}>
        {card({ id: 'g1', title: 'Free', body: TEXT, footer: button('Choose') })}
        {card({
          id: 'g2',
          variant: 'elevated',
          title: 'Team',
          body: [TEXT, TEXT, TEXT].map((text, i) => <Fragment key={i}>{text}</Fragment>),
          footer: button('Choose'),
        })}
        {card({ id: 'g3', title: 'Business', media: true, body: TEXT, footer: button('Choose') })}
        {card({ id: 'g4', title: 'No body', footer: button('Choose') })}
      </div>
    </div>
  ),
};
