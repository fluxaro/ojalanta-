import { motion } from 'framer-motion';

const variants = {
  primary: 'bg-[#6c47ff] hover:bg-[#7c5aff] text-white shadow-lg shadow-[#6c47ff]/25',
  secondary: 'bg-white/5 hover:bg-white/10 text-white border border-white/10',
  accent: 'bg-[#ff6b35] hover:bg-[#ff7d4d] text-white shadow-lg shadow-[#ff6b35]/25',
  ghost: 'hover:bg-white/5 text-white/70 hover:text-white',
  outline: 'border border-[#6c47ff] text-[#6c47ff] hover:bg-[#6c47ff] hover:text-white',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
  xl: 'px-10 py-5 text-lg',
};

export default function Button({ children, variant = 'primary', size = 'md', className = '', icon, iconRight, loading, ...props }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center gap-2 rounded-xl font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : icon}
      {children}
      {iconRight}
    </motion.button>
  );
}
