function Formulario({
    busca,
    setBusca,
    pesquisar,
    limpar,
    carregando
}) {

    function handleSubmit(event) {

        event.preventDefault();

        pesquisar();
    }

    return (
        <section className="bg-white p-6 rounded-xl shadow">

            <h2 className="text-xl font-bold mb-4">
                Buscar Pokémon
            </h2>

            <form onSubmit={handleSubmit}>

                <label
                    htmlFor="pokemon"
                    className="block font-medium mb-2"
                >
                    Nome ou ID
                </label>

                <input
                    id="pokemon"
                    type="text"
                    placeholder="Ex: Pikachu ou 25"
                    value={busca}
                    onChange={event => setBusca(event.target.value)}
                    className="w-full border border-gray-300
                               rounded-lg p-3 outline-none
                               focus:ring-2 focus:ring-red-500"
                />

                <div className="flex flex-wrap gap-3 mt-4">

                    <button
                        type="submit"
                        disabled={carregando || !busca.trim()}
                        className="bg-red-600 hover:bg-red-700
                                   text-white px-6 py-3 rounded-lg
                                   font-medium disabled:opacity-50
                                   disabled:cursor-not-allowed"
                    >
                        {carregando ? "Buscando..." : "Pesquisar"}
                    </button>

                    <button
                        type="button"
                        onClick={limpar}
                        className="bg-gray-200 hover:bg-gray-300
                                   text-gray-800 px-6 py-3 rounded-lg"
                    >
                        Limpar
                    </button>

                </div>

            </form>

        </section>
    );
}

export default Formulario;