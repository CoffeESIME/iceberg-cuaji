import { motion } from 'framer-motion';
import IcebergItem from '../IcebergItem';
import './IcebergCanvas.css';

/**
 * IcebergCanvas Component
 * Main container for the iceberg visualization
 * Handles the background image and positions IcebergItems absolutely
 * 
 * @param {string} backgroundImage - URL or path to the iceberg SVG/PNG
 * @param {Array} items - Array of iceberg items with x,y coordinates
 * @param {Function} onItemClick - Callback when an item is clicked
 */
const IcebergCanvas = ({
    backgroundImage,
    items = [],
    onItemClick
}) => {
    // Flatten all items from all tiers for rendering
    const allItems = items.flatMap(tier =>
        tier.items.map(item => ({
            ...item,
            tierName: tier.tierName,
            tier: tier.tier
        }))
    );

    return (
        <motion.div
            className="iceberg-canvas"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
        >
            {/* Background iceberg image */}
            {backgroundImage && (
                <img
                    src={backgroundImage}
                    alt="Iceberg visualization"
                    className="iceberg-canvas__image"
                />
            )}

            {/* Interactive items layer */}
            <div className="iceberg-canvas__items">
                {allItems.map((item) => (
                    <IcebergItem
                        key={item.id}
                        item={item}
                        onClick={() => onItemClick?.(item)}
                    />
                ))}
            </div>
        </motion.div>
    );
};

export default IcebergCanvas;
