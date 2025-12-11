export default function Layout({children}: {children: React.ReactNode}) {
    return (
        <section>
            <div>dashboard layout hai</div>
            {children}
            <div>dashboard footer hai</div>
        </section>
    );
}