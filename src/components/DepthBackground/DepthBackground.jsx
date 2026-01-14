import { motion } from 'framer-motion';
import './DepthBackground.css';

/**
 * DepthBackground Component
 * Handles the gradient background from sky to abyss
 * Creates atmospheric depth effect for the iceberg visualization
 */
const DepthBackground = ({ children }) => {
  return (
    <motion.div 
      className="depth-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
    >
      {/* Sky layer */}
      <div className="depth-layer depth-layer--sky" />
      
      {/* Water surface layer */}
      <div className="depth-layer depth-layer--surface" />
      
      {/* Deep water layer */}
      <div className="depth-layer depth-layer--deep" />
      
      {/* Abyss layer */}
      <div className="depth-layer depth-layer--abyss" />
      
      {/* Content overlay */}
      <div className="depth-content">
        {children}
      </div>
    </motion.div>
  );
};

export default DepthBackground;
