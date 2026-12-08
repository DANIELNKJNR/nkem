import { Link } from 'react-router'

const base =
  'inline-flex items-center justify-center text-xs uppercase tracking-[0.25em] px-8 py-4 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold'

const variants = {
  solid: 'bg-obsidian text-ivory hover:bg-gold hover:text-obsidian',
  light: 'bg-ivory text-obsidian hover:bg-gold',
  outline: 'border border-current hover:bg-gold hover:border-gold hover:text-obsidian',
}

export default function Button({
  variant = 'solid',
  to,
  className = '',
  children,
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}