import FAQItem from '../molecules/FAQItem'

const faqs = [
    {
        question: 'Bagaimana skema kolaborasi dan kemitraan di NOWA.IO?',
        answer: 'Kami menyediakan skema yang fleksibel sesuai skala kebutuhan Anda: Dedicated Agile Squad (tim insinyur dan desainer penuh waktu), Fixed-Scope Deliverables untuk proyek dengan spesifikasi terdefinisi, hingga Retained Technology Partnership strategis jangka panjang.',
    },
    {
        question: 'Apakah NOWA.IO menyediakan NDA dan jaminan keamanan data perusahaan?',
        answer: 'Pasti. Kami menandatangani Non-Disclosure Agreement (NDA) legal sebelum pembahasan teknis mendalam. Seluruh Intellectual Property (IP) serta kode sumber 100% menjadi aset milik klien dengan standar kepatuhan privasi data dan enkripsi enterprise.',
    },
    {
        question: 'Berapa lama estimasi kickoff proyek setelah kesepakatan kemitraan?',
        answer: 'Onboarding sprint kami berlangsung kilat dalam 3–7 hari kerja. Tahap ini mencakup penyusunan repositori bersama, arsitektur sistem, backlog manajemen di Jira/Linear, serta saluran koordinasi langsung via Slack Connect.',
    },
    {
        question: 'Apakah tim NOWA.IO dapat berintegrasi langsung dengan sistem & tim internal kami?',
        answer: 'Sangat bisa. Para engineer dan desainer kami terbiasa berkolaborasi secara hybrid dengan internal Product Manager, Tech Lead, dan auditor keamanan korporat untuk memastikan kesinambungan arsitektur serta transfer knowledge yang lancar.',
    },
]

export default function FAQSection() {
    return (
        <section
            className="w-full bg-surface dark:bg-[#0c0a14] py-20 lg:py-28 px-6 lg:px-12 flex flex-col items-center transition-colors duration-300"
            id="faq"
        >
            <div className="max-w-2xl w-full mx-auto flex flex-col items-center">
                <span className="font-label-md text-label-md text-primary-container uppercase tracking-widest font-extrabold mb-3">
                    FAQ
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface dark:text-white text-center font-extrabold mb-10 tracking-tight">
                    Masih ada pertanyaan?
                </h2>
                <div className="w-full space-y-4">
                    {faqs.map((faq, i) => (
                        <FAQItem key={i} {...faq} index={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}
