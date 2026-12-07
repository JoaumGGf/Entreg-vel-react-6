function Loading() {

    return (
        <section
            role="status"
            className="bg-white rounded-xl shadow p-12
                       flex flex-col items-center gap-4"
        >

            <div className="w-12 h-12 border-4
                            border-gray-200 border-t-red-600
                            rounded-full animate-spin">
            </div>

            <h2 className="text-xl font-bold">
                Carregando...
            </h2>

            <p className="text-gray-500">
                Buscando informações na PokeAPI.
            </p>

        </section>
    );
}

export default Loading;