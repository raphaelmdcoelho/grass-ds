import { useState, type ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Checkbox, Dialog, TextField, type GrDialogSize } from '@grass-ds/react';

// Mirrors catalog/reference/src/dialog.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/Dialog',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj;

const TEXT = (
  <p style={{ margin: 0 }}>
    Dialogs interrupt the page to ask for a decision. The text inside keeps the surface contrast of
    the theme.
  </p>
);

const button = (
  label: string,
  variant: 'primary' | 'secondary' | 'danger',
  value: string,
  extra = {},
) => (
  <Button key={value} variant={variant} type="submit" value={value} {...extra}>
    {label}
  </Button>
);

interface DialogOptions {
  size?: GrDialogSize;
  closedby?: boolean;
  title: string;
  body: ReactNode;
  footer: ReactNode;
  form?: boolean;
  onClosed?: (value: string) => void;
}

// The React side of the same contract: <Dialog>, opened on load by `open` and reopened by the trigger.
function Page({ children, ...options }: DialogOptions & { children?: ReactNode }) {
  const [open, setOpen] = useState(true);
  const { size, closedby, title, body, footer, form = false, onClosed } = options;
  return (
    <div className="catalog-page gr-stack" data-gap="loose" style={{ maxInlineSize: '40rem' }}>
      <p style={{ margin: 0 }}>
        The page behind the dialog. Press Escape to close it, then use the button to open it again.
      </p>
      <div>
        <Button onClick={() => setOpen(true)}>Open dialog</Button>
      </div>
      <Dialog
        open={open}
        size={size}
        closeOnBackdrop={closedby}
        onClose={(value) => {
          setOpen(false);
          onClosed?.(value);
        }}
      >
        <Dialog.Header>
          <Dialog.Title>{title}</Dialog.Title>
        </Dialog.Header>
        {form ? (
          <form method="dialog">
            <Dialog.Body>{body}</Dialog.Body>
            <Dialog.Footer>{footer}</Dialog.Footer>
          </form>
        ) : (
          <>
            <Dialog.Body>{body}</Dialog.Body>
            <Dialog.Footer as="form" method="dialog">
              {footer}
            </Dialog.Footer>
          </>
        )}
      </Dialog>
      {children}
    </div>
  );
}

// storyRendered must not fire before the dialog is open: showModal runs after the first render.
const opened: Story['play'] = async ({ canvasElement }) => {
  for (let i = 0; i < 200 && !canvasElement.querySelector('dialog[open]'); i++)
    await new Promise((resolve) => setTimeout(resolve, 10));
};

const actionsOk = [button('Cancel', 'secondary', 'cancel'), button('Save', 'primary', 'save')];

export const Basic: Story = {
  render: () => <Page title="Edit profile" body={TEXT} footer={actionsOk} />,
  play: opened,
};

export const Small: Story = {
  render: () => <Page size="sm" title="Small dialog" body={TEXT} footer={actionsOk} />,
  play: opened,
};

export const Large: Story = {
  render: () => (
    <Page
      size="lg"
      title="Large dialog"
      body={
        <>
          {TEXT}
          {TEXT}
        </>
      }
      footer={actionsOk}
    />
  ),
  play: opened,
};

function InviteDialog() {
  const [result, setResult] = useState('nothing');
  return (
    <Page
      form
      onClosed={(value) => setResult(value || 'nothing')}
      title="Invite a teammate"
      body={
        <div className="gr-stack" data-gap="default">
          <div className="gr-field">
            <label className="gr-field__label" htmlFor="form-email">
              Email
            </label>
            <TextField id="form-email" type="email" autoComplete="off" />
          </div>
          <div className="gr-field">
            <label className="gr-checkbox-label">
              <Checkbox defaultChecked />
              <span>Send a welcome message</span>
            </label>
          </div>
        </div>
      }
      footer={[
        button('Cancel', 'secondary', 'cancel', { formNoValidate: true, autoFocus: true }),
        button('Invite', 'primary', 'invite'),
      ]}
    >
      <p style={{ margin: 0 }}>
        Closed with: <output>{result}</output>
      </p>
    </Page>
  );
}

export const FormWithReturnValue: Story = {
  name: 'Form with a return value',
  render: () => <InviteDialog />,
  play: opened,
};

export const LongContent: Story = {
  name: 'Long scrolling content',
  render: () => (
    <Page
      title="Terms of service"
      body={Array.from({ length: 14 }, (_, i) => (
        <p key={i} style={{ margin: '0 0 1rem' }}>
          {`Section ${i + 1}. Dialogs interrupt the page to ask for a decision. The text inside keeps the surface contrast of the theme.`}
        </p>
      ))}
      footer={[button('Decline', 'secondary', 'decline'), button('Accept', 'primary', 'accept')]}
    />
  ),
  play: opened,
};

export const DestructiveConfirm: Story = {
  name: 'Destructive confirmation',
  render: () => (
    <Page
      size="sm"
      title="Delete project?"
      body={
        <p style={{ margin: 0 }}>
          This permanently deletes “Meadow” and its 12 files. This cannot be undone.
        </p>
      }
      footer={[
        button('Cancel', 'secondary', 'cancel', { autoFocus: true }),
        button('Delete project', 'danger', 'delete'),
      ]}
    />
  ),
  play: opened,
};

export const CloseOnBackdropClick: Story = {
  name: 'Closes on backdrop click',
  render: () => (
    <Page
      closedby
      title="Quick look"
      body={<p style={{ margin: 0 }}>Click outside this dialog to close it.</p>}
      footer={button('Close', 'secondary', 'close')}
    />
  ),
  play: opened,
};
