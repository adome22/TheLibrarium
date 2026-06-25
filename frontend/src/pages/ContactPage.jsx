import Header from "../components/Header";
import Footer from "../components/Footer";
import { useTranslation } from "react-i18next";

const ContactPage = () => {
    const { t } = useTranslation();

    return (
        <main className="min-h-screen min-w-screen">
            <Header />
            <div className="min-h-screen flex justify-center items-center">
                <div className="border w-1/2 dark:border-white border-black p-10 rounded-md">
                    <div className="flex flex-col justify-center items-center p-5">
                        <img src="/files/avatar-placeholder.png" className="max-w-50 rounded-full" alt="Author image placeholder" />
                        <h1 className="font-bold text-3xl mt-5">{t('contactMe')}</h1>
                    </div>
                    
                    <h2>{t('email')}: example@example.com</h2>
                    <h2>{t('phoneNum')}: +0123456789</h2>
                </div>

            </div>

            <Footer />
        </main>
    )
}

export default ContactPage;