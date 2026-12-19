import { useState, type ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent } from 'storybook/test';
import { TextField } from '@grass-ds/react';

// Mirrors catalog/reference/src/text-field.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/TextField',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj;

interface FieldOptions {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  textarea?: boolean;
  select?: boolean;
  invalid?: boolean;
  [attr: string]: unknown;
}

// The React side of the same contract: the component adds the class, `invalid` adds aria-invalid.
const field = ({ id, label, hint, error, textarea, select, invalid, ...attrs }: FieldOptions) => {
  const describedby = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');
  const common = { id, 'aria-describedby': describedby || undefined, invalid, ...attrs };
  return (
    <div className="gr-field" key={id}>
      <label className="gr-field__label" htmlFor={id}>
        {label}
      </label>
      {hint && (
        <p className="gr-field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {select ? (
        <TextField as="select" {...common}>
          <option>Brazil</option>
          <option>Portugal</option>
          <option>Spain</option>
        </TextField>
      ) : textarea ? (
        <TextField as="textarea" rows={3} {...common} />
      ) : (
        <TextField {...common} />
      )}
      {error && (
        <p className="gr-field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
};

const page = (...fields: ReactNode[]) => (
  <div className="catalog-page gr-stack" data-gap="loose" style={{ maxInlineSize: '28rem' }}>
    {fields}
  </div>
);

export const Default: Story = {
  render: () =>
    page(field({ id: 'default', label: 'Full name', type: 'text', defaultValue: 'Ada Lovelace' })),
};

export const WithHint: Story = {
  name: 'With hint',
  render: () =>
    page(
      field({
        id: 'hint',
        label: 'Email',
        hint: 'We only use it to sign you in.',
        type: 'email',
        defaultValue: 'ada@example.com',
      }),
    ),
};

export const Invalid: Story = {
  name: 'Invalid with error',
  render: () =>
    page(
      field({
        id: 'invalid',
        label: 'Email',
        hint: 'We only use it to sign you in.',
        error: 'Enter an address like name@example.com.',
        type: 'email',
        defaultValue: 'ada@',
        spellCheck: false,
        invalid: true,
      }),
    ),
};

export const Disabled: Story = {
  render: () =>
    page(
      field({
        id: 'disabled',
        label: 'Full name',
        type: 'text',
        defaultValue: 'Ada Lovelace',
        disabled: true,
      }),
      field({
        id: 'disabled-empty',
        label: 'Nickname',
        type: 'text',
        placeholder: 'Optional',
        disabled: true,
      }),
    ),
};

export const ReadOnly: Story = {
  name: 'Read-only',
  render: () =>
    page(
      field({
        id: 'read-only',
        label: 'Account number',
        type: 'text',
        defaultValue: '0042-1337',
        readOnly: true,
      }),
    ),
};

export const Placeholder: Story = {
  render: () =>
    page(
      field({
        id: 'placeholder',
        label: 'Search',
        type: 'search',
        placeholder: 'Search the docs',
      }),
    ),
};

export const Types: Story = {
  name: 'Input types, textarea and select',
  render: () =>
    page(
      ...['text', 'email', 'password', 'search', 'url', 'tel', 'number'].map((type) =>
        field({ id: `type-${type}`, label: type, type }),
      ),
      field({
        id: 'type-textarea',
        label: 'textarea',
        textarea: true,
        placeholder: 'Tell us more',
      }),
      field({ id: 'type-select', label: 'select', select: true }),
    ),
};

function DynamicErrorField() {
  const [touched, setTouched] = useState(false);
  const [empty, setEmpty] = useState(true);
  const showError = touched && empty;
  return (
    <div className="catalog-page gr-stack" data-gap="loose" style={{ maxInlineSize: '28rem' }}>
      <p className="catalog-note">
        Focus the field and leave it empty: the error is added and announced.
      </p>
      <div className="gr-field">
        <label className="gr-field__label" htmlFor="dynamic">
          Full name
        </label>
        <TextField
          id="dynamic"
          type="text"
          invalid={showError}
          aria-describedby={showError ? 'dynamic-error' : undefined}
          onInput={(event) => setEmpty(!event.currentTarget.value)}
          onBlur={(event) => {
            setTouched(true);
            setEmpty(!event.currentTarget.value);
          }}
        />
        {showError && (
          <p className="gr-field__error" id="dynamic-error" role="alert">
            Enter your name.
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * An error that appears after the page loaded (here, on blur) is only announced if its element is
 * inserted with role="alert". A pre-rendered error (see "Invalid with error") must not have one.
 */
export const DynamicError: Story = {
  name: 'Error added on blur',
  render: () => <DynamicErrorField />,
};

/** Tab onto the field so the keyboard focus ring (outer ring plus inner band) is on show. */
export const KeyboardFocus: Story = {
  name: 'Keyboard focus',
  render: () =>
    page(
      <p className="catalog-note">
        The first field is focused with the Tab key. Press Tab to move through the others.
      </p>,
      field({ id: 'focus', label: 'Full name', type: 'text', defaultValue: 'Ada Lovelace' }),
      field({
        id: 'focus-invalid',
        label: 'Email',
        error: 'Enter an address like name@example.com.',
        type: 'email',
        defaultValue: 'ada@',
        spellCheck: false,
        invalid: true,
      }),
    ),
  play: async () => {
    await userEvent.tab();
  },
};
