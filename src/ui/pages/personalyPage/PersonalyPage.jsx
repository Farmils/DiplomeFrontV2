import MainLayout from "../../components/mainLayout/MainLayout.jsx";
import MyNFTs from "../../components/profile/MyNFT.jsx"; // Проверьте название файла!

export const PersonalyPage = () => {
    return (
        <MainLayout>
            <div style={{
                minHeight: '80vh',
                background: '#f8fafc',
                paddingTop: '20px',
                paddingBottom: '40px'
            }}>
                <MyNFTs />
            </div>
        </MainLayout>
    )
}