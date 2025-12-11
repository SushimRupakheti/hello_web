export default function Layout({children}: {children: React.ReactNode}) {
    return (
        <section>
            <div>my app</div>
            {children}
            <div>2025@ my app</div>
        </section>
    );
}