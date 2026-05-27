import { motion } from 'framer-motion';

export function StatCard({ icon: Icon, label, value, hint }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-lg p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-white/55">{label}</p>
          <p className="mt-2 text-3xl font-semibold text-white">{value}</p>
          {hint ? <p className="mt-1 text-xs text-neon/80">{hint}</p> : null}
        </div>
        <div className="rounded-lg border border-neon/20 bg-neon/10 p-3 text-neon">
          <Icon size={22} />
        </div>
      </div>
    </motion.div>
  );
}
