function Footer() {

    return (
        <footer className="bg-slate-900 text-gray-300
                           text-center p-6">

            <p>Poké Explorer — 2026</p>

            <p className="text-sm mt-2">
                Desenvolvido com React e Tailwind CSS
            </p>

            <a
                href="https://pokeapi.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-400 hover:underline"
            >
                Dados fornecidos pela PokeAPI
            </a>

        </footer>
    );
}

export default Footer;