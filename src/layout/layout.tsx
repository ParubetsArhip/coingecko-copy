import type { ReactNode } from 'react'

interface MainLayoutProps {
    children?: ReactNode,
}

const Layout: React.FC<MainLayoutProps> = ({children}) => {
    return (
        <div className='max-w-[1300px] mx-auto px-4 bg-white dark:bg-gray-900'>{children}</div>
    );
};

export default Layout;

