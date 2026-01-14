import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, ThumbsUp, ExternalLink } from 'lucide-react';
import './InfoModal.css';

/**
 * InfoModal Component
 * Modal that displays detailed information about an iceberg item
 * 
 * @param {boolean} isOpen - Whether the modal is open
 * @param {Function} onClose - Callback to close the modal
 * @param {Object} item - The selected iceberg item data
 */
const InfoModal = ({ isOpen, onClose, item }) => {
    if (!item) return null;

    const { title, content, stats, severity, tierName } = item;

    // Backdrop animation
    const backdropVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1 }
    };

    // Modal animation
    const modalVariants = {
        hidden: {
            opacity: 0,
            scale: 0.8,
            y: 50
        },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                type: 'spring',
                damping: 25,
                stiffness: 300
            }
        },
        exit: {
            opacity: 0,
            scale: 0.8,
            y: 50,
            transition: { duration: 0.2 }
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="info-modal__backdrop"
                    variants={backdropVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    onClick={onClose}
                >
                    <motion.div
                        className={`info-modal info-modal--${severity}`}
                        variants={modalVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        onClick={(e) => e.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="modal-title"
                    >
                        {/* Close button */}
                        <button
                            className="info-modal__close"
                            onClick={onClose}
                            aria-label="Cerrar modal"
                        >
                            <X size={24} />
                        </button>

                        {/* Header */}
                        <header className="info-modal__header">
                            <span className="info-modal__tier">{tierName}</span>
                            <h2 id="modal-title" className="info-modal__title">{title}</h2>
                        </header>

                        {/* Content image */}
                        {content?.imageUrl && (
                            <div className="info-modal__image-container">
                                <img
                                    src={content.imageUrl}
                                    alt={title}
                                    className="info-modal__image"
                                />
                            </div>
                        )}

                        {/* Description */}
                        <div className="info-modal__body">
                            <p className="info-modal__description">
                                {content?.description}
                            </p>

                            {/* Source */}
                            {content?.source && (
                                <p className="info-modal__source">
                                    <ExternalLink size={14} />
                                    <span>Fuente: {content.source}</span>
                                </p>
                            )}
                        </div>

                        {/* Stats footer */}
                        <footer className="info-modal__footer">
                            <div className="info-modal__stat">
                                <ThumbsUp size={16} />
                                <span>{stats?.votes || 0} votos</span>
                            </div>
                            <div className="info-modal__stat">
                                <Eye size={16} />
                                <span>{stats?.views || 0} vistas</span>
                            </div>
                        </footer>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default InfoModal;
