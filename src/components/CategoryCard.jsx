import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CategoryCard({ category, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <Link to={`/category/${category.id}`}>
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
          className="glass rounded-2xl p-5 hover:border-white/15 transition-all duration-300 hover:shadow-xl hover:shadow-black/30 group cursor-pointer"
          style={{ background: category.bg }}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl">{category.icon}</span>
            <motion.div
              initial={{ opacity: 0, x: -5 }}
              whileHover={{ opacity: 1, x: 0 }}
              className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center"
            >
              <ArrowRight size={13} className="text-white/60" />
            </motion.div>
          </div>
          <h3 className="text-white font-semibold text-sm mb-1">{category.name}</h3>
          <p className="text-white/40 text-xs">{category.count.toLocaleString()} products</p>
          <div className={`mt-3 h-0.5 rounded-full bg-gradient-to-r ${category.color} opacity-50 group-hover:opacity-100 transition-opacity`} />
        </motion.div>
      </Link>
    </motion.div>
  );
}
