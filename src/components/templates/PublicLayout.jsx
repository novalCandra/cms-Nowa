import Navbar from '../Navbar.jsx'
import Footer from '../Footer.jsx'

export default function PublicLayout({ isDark, setIsDark, children }) {
    return (
        <div
            className={`min-h-screen transition-colors duration-400
                ${isDark
                    ? 'bg-[#0a0a0f] text-[#e8e8f0] dark'
                    : 'bg-surface-container-lowest text-on-surface light'
                }`}
        >
            <Navbar isDark={isDark} setIsDark={setIsDark} />
            {children}
            <Footer isDark={isDark} />
        </div>
    )
}
