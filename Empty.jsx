function Empty({ limpar }) {

    return (
        <section className="bg-white rounded-xl shadow
                            p-12 text-center">

            <span className="text-6xl">🔍</span>

            <h2 className="text-2xl font-bold mt-4">
                Pokémon não encontrado
            </h2>

            <p className="text-gray-500 my-4">
                Não encontramos um Pokémon com esse nome ou ID.
                Verifique as informações e tente novamente.
            </p>

            <button
                onClick={limpar}
                className="bg-red-600 hover:bg-red-700
                           text-white px-6 py-3 rounded-lg"
            >
                Limpar busca
            </button>

        </section>
    );
}

export default Empty;