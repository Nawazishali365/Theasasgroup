import { useState } from 'react';
import { submitContactForm } from '../services/api';

const ContactModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        inquiryType: 'Group Level',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.id || e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const result = await submitContactForm(formData);
            alert(result.message || 'Message received. The Board will review your inquiry.');
            onClose();
            setFormData({ name: '', email: '', inquiryType: 'Group Level', message: '' });
        } catch (error) {
            alert(error.message || 'Connection Error. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[100] overflow-y-auto"
            aria-labelledby="modal-title"
            role="dialog"
            aria-modal="true"
        >
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                {/* Background overlay */}
                <div
                    className="fixed inset-0 bg-slate-900 bg-opacity-90 transition-opacity"
                    aria-hidden="true"
                    onClick={onClose}
                ></div>

                {/* Modal panel */}
                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                <div className="inline-block align-bottom bg-white border border-slate-200 rounded-xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-xl sm:w-full">
                    <div className="px-6 pt-6 pb-6">
                        <div className="sm:flex sm:items-start">
                            <div className="mt-3 text-center sm:mt-0 sm:text-left w-full">
                                <h3 className="text-3xl leading-8 font-serif font-bold text-slate-900 mb-2" id="modal-title">
                                    Contact The Board
                                </h3>
                                <p className="text-slate-500 mb-8">
                                    Direct line to The Asas Group governance council.
                                </p>
                                <form onSubmit={handleSubmit}>
                                    <div className="space-y-5">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-slate-600 mb-1">Name</label>
                                                <input
                                                    type="text"
                                                    id="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                    className="w-full bg-slate-50 border border-slate-300 rounded-lg text-slate-900 px-4 py-2 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-slate-600 mb-1">Email</label>
                                                <input
                                                    type="email"
                                                    id="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                    className="w-full bg-slate-50 border border-slate-300 rounded-lg text-slate-900 px-4 py-2 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-slate-600 mb-1">Target Unit</label>
                                            <select
                                                id="inquiryType"
                                                name="inquiryType"
                                                value={formData.inquiryType}
                                                onChange={handleChange}
                                                className="w-full bg-slate-50 border border-slate-300 rounded-lg text-slate-900 px-4 py-2 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none"
                                            >
                                                <option value="Group Level">Group Level / General</option>
                                                <option value="Apex">Apex (Strategy & Finance)</option>
                                                <option value="SocketLogic">SocketLogic (Technology)</option>
                                                <option value="Ascend">Ascend (Growth)</option>
                                                <option value="The Shield">The Shield (Legal)</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-slate-600 mb-1">Message</label>
                                            <textarea
                                                id="message"
                                                rows="3"
                                                value={formData.message}
                                                onChange={handleChange}
                                                className="w-full bg-slate-50 border border-slate-300 rounded-lg text-slate-900 px-4 py-2 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none"
                                            ></textarea>
                                        </div>
                                    </div>
                                    <div className="mt-8">
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full inline-flex justify-center rounded-full border border-transparent shadow-lg px-6 py-3 bg-slate-900 text-base font-bold text-white hover:bg-slate-800 focus:outline-none transition transform hover:scale-[1.02] disabled:opacity-50"
                                        >
                                            {isSubmitting ? 'Transmitting...' : 'Send Message'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div className="bg-slate-50 px-4 py-4 sm:flex sm:flex-row-reverse border-t border-slate-200">
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full inline-flex justify-center rounded-full border border-slate-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-slate-700 hover:bg-slate-100 focus:outline-none sm:w-auto sm:text-sm transition"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactModal;
