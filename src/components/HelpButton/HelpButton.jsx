import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    HelpCircle,
    X,
    MousePointer,
    Move,
    History,
    Ghost,
    AlertTriangle,
    Skull,
    Info,
    Star,
    Flame,
    Shield
} from 'lucide-react';
import './HelpButton.css';

/**
 * HelpButton Component
 * Shows an info button that opens a legend/guide modal
 */
const HelpButton = () => {
    const [isOpen, setIsOpen] = useState(false);

    // Legend items - severity types with their icons and descriptions
    const legendItems = [
        {
            icon: <History size={18} />,
            severity: 'historical',
            label: 'Histórico',
            description: 'Hechos documentados o con base en archivos históricos'
        },
        {
            icon: <Ghost size={18} />,
            severity: 'urban-legend',
            label: 'Leyenda Urbana',
            description: 'Historias populares transmitidas de boca en boca'
        },
        {
            icon: <AlertTriangle size={18} />,
            severity: 'social',
            label: 'Social',
            description: 'Conflictos sociales, vecinales o comunitarios'
        },
        {
            icon: <Skull size={18} />,
            severity: 'conspiracy',
            label: 'Conspiración',
            description: 'Teorías alternativas o secretos ocultos'
        },
        {
            icon: <Ghost size={18} />,
            severity: 'paranormal',
            label: 'Paranormal',
            description: 'Avistamientos, apariciones y fenómenos inexplicables'
        },
        {
            icon: <Shield size={18} />,
            severity: 'crime',
            label: 'Crimen',
            description: 'Actividades delictivas o grupos de poder'
        },
        {
            icon: <Star size={18} />,
            severity: 'celebrity',
            label: 'Celebridad',
            description: 'Datos curiosos sobre personajes famosos'
        },
        {
            icon: <Flame size={18} />,
            severity: 'esoteric',
            label: 'Esotérico',
            description: 'Rituales, prácticas místicas o ceremonias'
        }
    ];

    // Instructions for interacting with the app
    const instructions = [
        {
            icon: <MousePointer size={18} />,
            text: 'Haz clic en cualquier punto brillante para ver su historia'
        },
        {
            icon: <Move size={18} />,
            text: 'Desplázate hacia abajo para explorar las profundidades'
        }
    ];

    const backdropVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1 }
    };

    const modalVariants = {
        hidden: { opacity: 0, scale: 0.9, y: 20 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { type: 'spring', damping: 25, stiffness: 300 }
        },
        exit: { opacity: 0, scale: 0.9, y: 20 }
    };

    return (
        <>
            {/* Help Button */}
            <motion.button
                className="help-button"
                onClick={() => setIsOpen(true)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Mostrar guía de símbolos"
                title="Guía de símbolos"
            >
                <HelpCircle size={24} />
            </motion.button>

            {/* Help Modal */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="help-modal__backdrop"
                        variants={backdropVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        onClick={() => setIsOpen(false)}
                    >
                        <motion.div
                            className="help-modal"
                            variants={modalVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            onClick={(e) => e.stopPropagation()}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="help-modal-title"
                        >
                            {/* Close button */}
                            <button
                                className="help-modal__close"
                                onClick={() => setIsOpen(false)}
                                aria-label="Cerrar guía"
                            >
                                <X size={20} />
                            </button>

                            {/* Title */}
                            <h2 id="help-modal-title" className="help-modal__title">
                                Guía del Iceberg
                            </h2>

                            {/* Instructions Section */}
                            <section className="help-modal__section">
                                <h3 className="help-modal__section-title">Cómo explorar</h3>
                                <ul className="help-modal__instructions">
                                    {instructions.map((instruction, index) => (
                                        <li key={index} className="help-modal__instruction">
                                            <span className="help-modal__instruction-icon">
                                                {instruction.icon}
                                            </span>
                                            <span>{instruction.text}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>

                            {/* Legend Section */}
                            <section className="help-modal__section">
                                <h3 className="help-modal__section-title">Tipos de contenido</h3>
                                <ul className="help-modal__legend">
                                    {legendItems.map((item) => (
                                        <li
                                            key={item.severity}
                                            className={`help-modal__legend-item help-modal__legend-item--${item.severity}`}
                                        >
                                            <span className="help-modal__legend-icon">
                                                {item.icon}
                                            </span>
                                            <div className="help-modal__legend-content">
                                                <span className="help-modal__legend-label">{item.label}</span>
                                                <span className="help-modal__legend-description">
                                                    {item.description}
                                                </span>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </section>

                            {/* Footer note */}
                            <p className="help-modal__note">
                                Entre más profundo, más oscuro el secreto...
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default HelpButton;
