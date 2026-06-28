type IconProps = {
  name: 'star' | 'star-filled' | 'exchange' | 'exchange-vertical' | 'delete' | 'delete-filled' | 'check' | 'search' | 'chevron-down' | 'arrow-right';
  className?: string;
};

export function Icon({ name, className }: IconProps) {
  return <img className={className} src={`/assets/images/icon-${name}.svg`} alt="" aria-hidden="true" />;
}
