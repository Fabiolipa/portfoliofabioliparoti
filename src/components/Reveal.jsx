import useInView from '../hooks/useInView';

export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} data-reveal className={`${className} ${inView ? 'in' : ''}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
