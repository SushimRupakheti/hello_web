export default function Layout({children}: {children: React.ReactNode}) {
    return (
        <section>
            Example header
            {children}
            Example footer
        </section>
    );
}