import useMagnetic from '../hooks/useMagnetic';

export default function Button({ href, variant = 'r', children, className = '', ...rest }) {
  const ref = useMagnetic();
  const Tag = href ? 'a' : 'button';
  return (
    <Tag
      ref={ref}
      href={href}
      type={href ? undefined : 'button'}
      className={`btn btn-${variant} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}
