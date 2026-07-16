import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearNotification } from '../store/redux/uiSlice';

const Notification = () => {
    const dispatch = useDispatch();
    const notification = useSelector((state) => state.ui.notification);

    useEffect(() => {
        if (notification) {
            const timer = setTimeout(() => {
                dispatch(clearNotification());
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [notification, dispatch]);

    if (!notification) return null;

    const styles = {
        success: 'bg-green-500/90 border-green-400',
        error: 'bg-red-500/90 border-red-400',
        info: 'bg-[#2F80ED]/90 border-blue-400',
    };

    return (
        <div
            className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] px-6 py-3 rounded-lg border text-white text-sm font-semibold shadow-2xl backdrop-blur-md transition-all duration-300 ${styles[notification.type] || styles.info}`}
        >
            {notification.message}
        </div>
    );
};

export default Notification;
