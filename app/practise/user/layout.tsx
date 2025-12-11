export default function Layout({children}: {children: React.ReactNode}) {
    return (
        <section>
            user layout header
            {children}
            user layout footer 
        </section>
    );
}