import Layout from "../layout/layout.tsx";
import HeaderTop from "../components/header/HeaderTop.tsx";
import ThemeProvider from "../providers/theme/ThemeProvider.tsx";

export default function App() {
	return (
        <ThemeProvider>
            <Layout>
                <HeaderTop />
            </Layout>
        </ThemeProvider>
	)
}

