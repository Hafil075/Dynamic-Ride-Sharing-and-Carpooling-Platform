import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';

const OnboardingSuccess = () => {
    const { updateUser } = useAuth();

    React.useEffect(() => {
        updateUser();
    }, []);

    return (
        <div className="text-center py-10">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", duration: 0.8 }}
                className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600"
            >
                <CheckCircle className="w-12 h-12" />
            </motion.div>

            <h2 className="text-3xl font-display font-bold text-main mb-2">You're All Set!</h2>
            <p className="text-muted mb-8 max-w-md mx-auto">
                Your profile has been successfully created. You can now start using the platform.
            </p>

            <Link to="/dashboard">
                <Button className="bg-primary hover:bg-primary/90 px-10 py-3 rounded-xl shadow-lg shadow-primary/25" icon={ArrowRight}>
                    Go to Dashboard
                </Button>
            </Link>
        </div>
    );
};

export default OnboardingSuccess;
