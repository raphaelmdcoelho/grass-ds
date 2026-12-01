import type { ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent } from 'storybook/test';
import { Checkbox, type CheckboxProps } from '@grass-ds/react';

// Mirrors catalog/reference/src/checkbox.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/Checkbox',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj;

interface ItemOptions extends CheckboxProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
}

// The React side of the same contract: the component adds the class; `indeterminate` sets the
// DOM property and `invalid` adds aria-invalid.
const item = ({ id, label, hint, error, ...props }: ItemOptions) => {
  const describedby = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');
  return (
    <div className="gr-field" key={id}>
      <label className="gr-checkbox-label">
        <Checkbox id={id} aria-describedby={describedby || undefined} {...props} />
        <span>{label}</span>
      </label>
      {hint && (
        <p className="gr-field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="gr-field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
};

const page = (...content: ReactNode[]) => (
  <div className="catalog-page gr-stack" data-gap="loose" style={{ maxInlineSize: '28rem' }}>
    {content}
  </div>
);

export const Unchecked: Story = {
  render: () => page(item({ id: 'unchecked', label: 'Subscribe to the newsletter' })),
};

export const Checked: Story = {
  render: () =>
    page(item({ id: 'checked', label: 'Subscribe to the newsletter', defaultChecked: true })),
};

export const Indeterminate: Story = {
  render: () => page(item({ id: 'mixed', label: 'Select all', indeterminate: true })),
};

export const Disabled: Story = {
  render: () =>
    page(
      item({ id: 'disabled', label: 'Unchecked and disabled', disabled: true }),
      item({
        id: 'disabled-checked',
        label: 'Checked and disabled',
        defaultChecked: true,
        disabled: true,
      }),
      item({
        id: 'disabled-mixed',
        label: 'Mixed and disabled',
        indeterminate: true,
        disabled: true,
      }),
    ),
};

export const Invalid: Story = {
  name: 'Invalid with error',
  render: () =>
    page(
      item({
        id: 'invalid',
        label: 'I accept the terms',
        error: 'Accept the terms to continue.',
        invalid: true,
      }),
    ),
};

export const WithHint: Story = {
  name: 'With hint',
  render: () =>
    page(
      item({
        id: 'hint',
        label: 'Subscribe to the newsletter',
        hint: 'One email a month. You can unsubscribe at any time.',
        defaultChecked: true,
      }),
    ),
};

export const Group: Story = {
  name: 'Group with legend',
  render: () =>
    page(
      <fieldset className="gr-field-group" aria-describedby="topics-hint">
        <legend className="gr-field-group__legend">Topics</legend>
        <p className="gr-field__hint" id="topics-hint">
          Choose any that apply.
        </p>
        {item({ id: 'topic-tokens', label: 'Design tokens', defaultChecked: true })}
        {item({ id: 'topic-css', label: 'Style layer' })}
        {item({ id: 'topic-angular', label: 'Angular components' })}
      </fieldset>,
    ),
};

/** Tab onto the first checkbox so the keyboard focus ring is on show; Space toggles it. */
export const KeyboardFocus: Story = {
  name: 'Keyboard focus',
  render: () =>
    page(
      <p className="catalog-note">
        The first checkbox is focused with the Tab key. Press Space to toggle it and Tab to move on.
      </p>,
      item({ id: 'focus', label: 'Subscribe to the newsletter' }),
      item({ id: 'focus-checked', label: 'Subscribe to the newsletter', defaultChecked: true }),
    ),
  play: async () => {
    await userEvent.tab();
  },
};
