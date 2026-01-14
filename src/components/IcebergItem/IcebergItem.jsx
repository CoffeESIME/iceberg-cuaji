import { motion } from 'framer-motion';
import { Info, AlertTriangle, Ghost, Skull, History, Shield, Star, Flame, FileWarning } from 'lucide-react';
import './IcebergItem.css';

/**
 * IcebergItem Component
 * Interactive bubble/point positioned absolutely on the canvas
 * 
 * @param {Object} item - Item data with x, y, title, severity, etc.
 * @param {Function} onClick - Callback when item is clicked
 */
const IcebergItem = ({ item, onClick }) => {
    const { x, y, title, severity, tier } = item;

    // Get icon based on severity
    const getIcon = () => {
        switch (severity) {
            case 'historical':
            case 'historical-conspiracy':
                return <History size={16} />;
            case 'urban-legend':
                return <Ghost size={16} />;
            case 'social':
                return <AlertTriangle size={16} />;
            case 'conspiracy':
                return <Skull size={16} />;
            case 'conspiracy-red':
                return <FileWarning size={16} />;
            case 'paranormal':
                return <Ghost size={16} />;
            case 'crime':
                return <Shield size={16} />;
            case 'celebrity':
                return <Star size={16} />;
            case 'esoteric':
                return <Flame size={16} />;
            default:
                return <Info size={16} />;
        }
    };

    // Animation variants for the bubble
    const bubbleVariants = {
        initial: {
            scale: 0,
            opacity: 0
        },
        animate: {
            scale: 1,
            opacity: 1,
            transition: {
                type: 'spring',
                stiffness: 260,
                damping: 20,
                delay: tier * 0.1 // Stagger based on tier
            }
        },
        hover: {
            scale: 1.15,
            boxShadow: '0 0 20px rgba(255, 255, 255, 0.4)',
            transition: { duration: 0.2 }
        },
        tap: {
            scale: 0.95
        }
    };

    // Pulse animation for the glow effect
    const pulseVariants = {
        animate: {
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.2, 0.5],
            transition: {
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
            }
        }
    };

    return (
        <motion.button
            className={`iceberg-item iceberg-item--${severity}`}
            style={{
                position: 'absolute',
                top: `${y}%`,
                left: `${x}%`,
                transform: 'translate(-50%, -50%)'
            }}
            variants={bubbleVariants}
            initial="initial"
            animate="animate"
            whileHover="hover"
            whileTap="tap"
            onClick={onClick}
            aria-label={`Ver información sobre: ${title}`}
        >
            {/* Pulse glow effect */}
            <motion.span
                className="iceberg-item__pulse"
                variants={pulseVariants}
                animate="animate"
            />

            {/* Icon container */}
            <span className="iceberg-item__icon">
                {getIcon()}
            </span>

            {/* Tooltip on hover */}
            <span className="iceberg-item__tooltip">
                {title}
            </span>
        </motion.button>
    );
};

export default IcebergItem;
