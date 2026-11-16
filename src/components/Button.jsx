import React from 'react';
export default function Button({
  children,
  confirm,
  danger,
  clickable,
  disabled,
  type = 'button',
  className = '',
  ...props
}) {
  const classes = [
    'button',
    confirm && 'button--confirm',
    danger && 'button--danger',
    clickable && 'button--clickable',
    disabled && 'button--disabled',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <button {...props} type={type} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
